import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { getDataSource } from '@/lib/db/connection';
import {
  Ingredient,
  IngredientNutrition,
  IngredientUnit,
  MeasurementUnit
} from '@/lib/db/entities';

import { In, QueryFailedError } from 'typeorm';

import { serializeIngredient } from '../route';

const idSchema = z
  .string()
  .trim()
  .regex(/^\d+$/)
  .transform((value) => Number.parseInt(value, 10));

const updateSchema = z
  .object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    liquid: z.boolean().optional(),
    density: z.number().nonnegative().nullable().optional(),
    unitIds: z.array(z.number().int().positive()).optional(),
    nutrition: z
      .object({
        per100gCalories: z.number().nonnegative().optional(),
        per100gProtein: z.number().nonnegative().optional(),
        per100gCarbs: z.number().nonnegative().optional(),
        per100gFats: z.number().nonnegative().optional(),
        per100gFibre: z.number().nonnegative().optional(),
        perServingCalories: z.number().nonnegative().optional(),
        perServingProtein: z.number().nonnegative().optional(),
        perServingCarbs: z.number().nonnegative().optional(),
        perServingFats: z.number().nonnegative().optional(),
        perServingFibre: z.number().nonnegative().optional(),
        source: z.string().optional()
      })
      .strict()
      .optional()
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field must be provided for update'
  });

export async function GET(
  _request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const id = idSchema.parse(context.params.id);
    const dataSource = await getDataSource();
    const ingredientRepo = dataSource.getRepository(Ingredient);

    const ingredient = await ingredientRepo.findOne({
      where: { id },
      relations: {
        units: {
          unit: true
        },
        nutrition: true
      }
    });

    if (!ingredient) {
      return NextResponse.json({ error: 'Ingredient not found.' }, { status: 404 });
    }

    return NextResponse.json({ data: serializeIngredient(ingredient) });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid identifier supplied.' }, { status: 400 });
    }

    console.error(error);
    return NextResponse.json({ error: 'Failed to load ingredient.' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const id = idSchema.parse(context.params.id);
    const payload = updateSchema.parse(await request.json());
    const unitIds = payload.unitIds ? Array.from(new Set(payload.unitIds)) : undefined;

    const dataSource = await getDataSource();

    await dataSource.transaction(async (manager) => {
      const ingredientRepo = manager.getRepository(Ingredient);
      const ingredientUnitRepo = manager.getRepository(IngredientUnit);
      const measurementRepo = manager.getRepository(MeasurementUnit);
      const nutritionRepo = manager.getRepository(IngredientNutrition);

      const ingredient = await ingredientRepo.findOne({
        where: { id }
      });

      if (!ingredient) {
        throw new Error('NOT_FOUND');
      }

      if (payload.name !== undefined) {
        ingredient.name = payload.name;
      }
      if (payload.description !== undefined) {
        ingredient.description = payload.description;
      }
      if (payload.liquid !== undefined) {
        ingredient.liquid = payload.liquid;
      }
      if (payload.density !== undefined) {
        ingredient.density = payload.density ?? undefined;
      }

      await ingredientRepo.save(ingredient);

      if (payload.nutrition) {
        const existingNutrition = await nutritionRepo.findOne({
          where: { ingredient: { id } }
        });

        if (existingNutrition) {
          nutritionRepo.merge(existingNutrition, payload.nutrition);
          await nutritionRepo.save(existingNutrition);
        } else {
          await nutritionRepo.save(
            nutritionRepo.create({
              ingredient: { id } as Ingredient,
              ...payload.nutrition
            })
          );
        }
      }

      if (unitIds) {
        const units = await measurementRepo.findBy({ id: In(unitIds) });
        if (units.length !== unitIds.length) {
          const foundIds = new Set(units.map((unit) => unit.id));
          const missing = unitIds.filter((unitId) => !foundIds.has(unitId));
          throw new Error(`MISSING_UNITS:${missing.join(',')}`);
        }

        await ingredientUnitRepo.delete({ ingredientId: id });
        const links = unitIds.map((unitId, index) =>
          ingredientUnitRepo.create({
            ingredientId: id,
            unitId,
            isPrimary: index === 0
          })
        );
        await ingredientUnitRepo.save(links);
      }
    });

    const dataSourceAfter = await getDataSource();
    const ingredientRepo = dataSourceAfter.getRepository(Ingredient);
    const ingredient = await ingredientRepo.findOne({
      where: { id },
      relations: {
        units: {
          unit: true
        },
        nutrition: true
      }
    });

    if (!ingredient) {
      return NextResponse.json({ error: 'Ingredient not found.' }, { status: 404 });
    }

    return NextResponse.json({ data: serializeIngredient(ingredient) });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 422 });
    }

    if (error instanceof QueryFailedError && error.driverError?.code === '23505') {
      return NextResponse.json(
        { error: 'An ingredient with that name already exists.' },
        { status: 409 }
      );
    }

    if (error instanceof Error) {
      if (error.message === 'NOT_FOUND') {
        return NextResponse.json({ error: 'Ingredient not found.' }, { status: 404 });
      }

      if (error.message.startsWith('MISSING_UNITS:')) {
        const [, missing] = error.message.split(':');
        return NextResponse.json(
          { error: `Measurement units not found: ${missing}` },
          { status: 400 }
        );
      }
    }

    console.error(error);
    return NextResponse.json({ error: 'Failed to update ingredient.' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const id = idSchema.parse(context.params.id);
    const dataSource = await getDataSource();
    const ingredientRepo = dataSource.getRepository(Ingredient);

    const result = await ingredientRepo.delete(id);

    if (!result.affected) {
      return NextResponse.json({ error: 'Ingredient not found.' }, { status: 404 });
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid identifier supplied.' }, { status: 400 });
    }

    console.error(error);
    return NextResponse.json({ error: 'Failed to delete ingredient.' }, { status: 500 });
  }
}
