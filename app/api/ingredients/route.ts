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

const nutritionSchema = z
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
  .strict();

const baseIngredientSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  liquid: z.boolean().optional(),
  density: z.number().nonnegative().optional(),
  unitIds: z.array(z.number().int().positive()).optional(),
  nutrition: nutritionSchema.optional()
});

const createIngredientSchema = baseIngredientSchema;

const updateIngredientSchema = baseIngredientSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field must be provided for update'
  });

class HttpError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

type IngredientWithRelations = Ingredient & {
  units?: (IngredientUnit & { unit?: MeasurementUnit })[];
  nutrition?: IngredientNutrition | null;
};

export function serializeIngredient(ingredient: IngredientWithRelations) {
  return {
    id: ingredient.id,
    name: ingredient.name,
    description: ingredient.description ?? null,
    density: ingredient.density ?? null,
    liquid: ingredient.liquid,
    createdAt: ingredient.createdAt?.toISOString() ?? null,
    updatedAt: ingredient.updatedAt?.toISOString() ?? null,
    units:
      ingredient.units?.map((link) => ({
        id: link.id,
        unitId: link.unitId,
        isPrimary: link.isPrimary,
        unit: link.unit
          ? {
              id: link.unit.id,
              name: link.unit.name,
              code: link.unit.code,
              kind: link.unit.kind,
              symbol: link.unit.symbol ?? null
            }
          : null
      })) ?? [],
    nutrition: ingredient.nutrition
      ? {
          id: ingredient.nutrition.id,
          source: ingredient.nutrition.source ?? null,
          per100gCalories: ingredient.nutrition.per100gCalories ?? null,
          per100gProtein: ingredient.nutrition.per100gProtein ?? null,
          per100gCarbs: ingredient.nutrition.per100gCarbs ?? null,
          per100gFats: ingredient.nutrition.per100gFats ?? null,
          per100gFibre: ingredient.nutrition.per100gFibre ?? null,
          perServingCalories: ingredient.nutrition.perServingCalories ?? null,
          perServingProtein: ingredient.nutrition.perServingProtein ?? null,
          perServingCarbs: ingredient.nutrition.perServingCarbs ?? null,
          perServingFats: ingredient.nutrition.perServingFats ?? null,
          perServingFibre: ingredient.nutrition.perServingFibre ?? null
        }
      : null
  };
}

export async function GET() {
  const dataSource = await getDataSource();
  const ingredientRepo = dataSource.getRepository(Ingredient);

  const ingredients = await ingredientRepo.find({
    relations: {
      units: {
        unit: true
      },
      nutrition: true
    },
    order: { name: 'ASC' }
  });

  return NextResponse.json({
    data: ingredients.map((ingredient) => serializeIngredient(ingredient))
  });
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const payload = createIngredientSchema.parse(raw);
    const unitIds = Array.from(new Set(payload.unitIds ?? []));

    const dataSource = await getDataSource();

    const created = await dataSource.transaction(async (manager) => {
      const ingredientRepo = manager.getRepository(Ingredient);
      const measurementRepo = manager.getRepository(MeasurementUnit);
      const ingredientUnitRepo = manager.getRepository(IngredientUnit);
      const nutritionRepo = manager.getRepository(IngredientNutrition);

      if (unitIds.length > 0) {
        const units = await measurementRepo.findBy({ id: In(unitIds) });
        if (units.length !== unitIds.length) {
          const foundIds = new Set(units.map((unit) => unit.id));
          const missing = unitIds.filter((id) => !foundIds.has(id));
          throw new HttpError(
            `Measurement units not found: ${missing.join(', ')}`,
            400
          );
        }
      }

      const ingredient = await ingredientRepo.save(
        ingredientRepo.create({
          name: payload.name,
          description: payload.description,
          liquid: payload.liquid ?? false,
          density: payload.density
        })
      );

      if (payload.nutrition) {
        await nutritionRepo.save(
          nutritionRepo.create({
            ingredient: { id: ingredient.id } as Ingredient,
            ...payload.nutrition
          })
        );
      }

      if (unitIds.length > 0) {
        const links = unitIds.map((unitId, index) =>
          ingredientUnitRepo.create({
            ingredientId: ingredient.id,
            unitId,
            isPrimary: index === 0
          })
        );
        await ingredientUnitRepo.save(links);
      }

      return ingredient.id;
    });

    const ingredientRepo = dataSource.getRepository(Ingredient);
    const ingredient = await ingredientRepo.findOneOrFail({
      where: { id: created },
      relations: {
        units: {
          unit: true
        },
        nutrition: true
      }
    });

    return NextResponse.json(
      { data: serializeIngredient(ingredient) },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 422 });
    }

    if (error instanceof HttpError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof QueryFailedError && error.driverError?.code === '23505') {
      return NextResponse.json(
        { error: 'An ingredient with that name already exists.' },
        { status: 409 }
      );
    }

    console.error(error);
    return NextResponse.json(
      { error: 'Failed to create ingredient.' },
      { status: 500 }
    );
  }
}
