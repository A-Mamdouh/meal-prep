import 'dotenv/config';
import 'reflect-metadata';
import { DataSource } from 'typeorm';

import {
  CookingInstrument,
  DietaryCategory,
  Ingredient,
  IngredientNutrition,
  IngredientShelfLife,
  IngredientTag,
  IngredientUnit,
  InstrumentTechnique,
  MealPlan,
  MealPlanEntry,
  MeasurementConversion,
  MeasurementUnit,
  PreparationState,
  Recipe,
  RecipeIngredient,
  RecipeInstrument,
  RecipeStep,
  Tag,
  User,
  UserProfile
} from './entities';

const url = process.env.DATABASE_URL;

if (!url) {
  console.warn('DATABASE_URL is not set; TypeORM DataSource will not initialize until provided.');
}

export const AppDataSource = new DataSource({
  type: 'postgres',
  url,
  entities: [
    User,
    DietaryCategory,
    PreparationState,
    InstrumentTechnique,
    MeasurementUnit,
    MeasurementConversion,
    Ingredient,
    IngredientNutrition,
    IngredientShelfLife,
    Tag,
    IngredientTag,
    IngredientUnit,
    CookingInstrument,
    Recipe,
    RecipeIngredient,
    RecipeStep,
    RecipeInstrument,
    MealPlan,
    MealPlanEntry,
    UserProfile
  ],
  migrations: ['db/migrations/*.ts'],
  synchronize: false,
  logging: false
});
