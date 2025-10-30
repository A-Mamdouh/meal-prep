import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn
} from 'typeorm';

export enum MeasurementKind {
  WEIGHT = 'WEIGHT',
  VOLUME = 'VOLUME',
  EACH = 'EACH'
}

export enum MealSlot {
  BREAKFAST = 'BREAKFAST',
  LUNCH = 'LUNCH',
  DINNER = 'DINNER',
  SNACK = 'SNACK',
  PREP = 'PREP'
}

export enum DifficultyLevel {
  VERY_EASY = 'VERY_EASY',
  EASY = 'EASY',
  MODERATE = 'MODERATE',
  CHALLENGING = 'CHALLENGING',
  ADVANCED = 'ADVANCED'
}

export enum EffortLevel {
  LIGHT = 'LIGHT',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  EXTREME = 'EXTREME'
}

@Entity()
@Unique('dietary_category_slug_unique', ['slug'])
export class DietaryCategory {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  slug!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => Tag, (tag) => tag.category)
  tags!: Tag[];
}

@Entity()
@Unique('preparation_state_slug_unique', ['slug'])
export class PreparationState {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  slug!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => RecipeIngredient, (recipeIngredient) => recipeIngredient.preparationState)
  recipeIngredients!: RecipeIngredient[];
}

@Entity()
@Unique('instrument_technique_slug_unique', ['slug'])
export class InstrumentTechnique {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  slug!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @ManyToMany(() => CookingInstrument, (instrument) => instrument.techniques)
  instruments!: CookingInstrument[];
}

@Entity()
@Unique('measurement_unit_code_unique', ['code'])
export class MeasurementUnit {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  code!: string;

  @Column({ nullable: true })
  symbol?: string;

  @Column({
    type: 'enum',
    enum: MeasurementKind
  })
  kind!: MeasurementKind;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ default: false })
  isBase!: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => MeasurementConversion, (conversion) => conversion.fromUnit)
  conversionsFrom!: MeasurementConversion[];

  @OneToMany(() => MeasurementConversion, (conversion) => conversion.toUnit)
  conversionsTo!: MeasurementConversion[];

  @OneToMany(() => IngredientUnit, (ingredientUnit) => ingredientUnit.unit)
  ingredientUnits!: IngredientUnit[];

  @OneToMany(() => RecipeIngredient, (recipeIngredient) => recipeIngredient.unit)
  recipeIngredients!: RecipeIngredient[];
}

@Entity()
@Unique('measurement_conversion_unique', ['fromUnitId', 'toUnitId'])
export class MeasurementConversion {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => MeasurementUnit, (unit) => unit.conversionsFrom, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'fromUnitId' })
  fromUnit!: MeasurementUnit;

  @Column()
  fromUnitId!: number;

  @ManyToOne(() => MeasurementUnit, (unit) => unit.conversionsTo, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'toUnitId' })
  toUnit!: MeasurementUnit;

  @Column()
  toUnitId!: number;

  @Column({ type: 'double precision' })
  multiplier!: number;

  @Column({ type: 'double precision', default: 0 })
  offset!: number;

  @Column({ type: 'integer', nullable: true })
  precision?: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}

@Entity()
@Unique('ingredient_unit_unique', ['ingredientId', 'unitId'])
export class IngredientUnit {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Ingredient, (ingredient) => ingredient.units, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'ingredientId' })
  ingredient!: Ingredient;

  @Column()
  ingredientId!: number;

  @ManyToOne(() => MeasurementUnit, (unit) => unit.ingredientUnits, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'unitId' })
  unit!: MeasurementUnit;

  @Column()
  unitId!: number;

  @Column({ default: false })
  isPrimary!: boolean;
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToOne(() => UserProfile, (profile) => profile.user, {
    cascade: true
  })
  profile?: UserProfile;

  @OneToMany(() => Recipe, (recipe) => recipe.author)
  recipes!: Recipe[];

  @OneToMany(() => MealPlan, (mealPlan) => mealPlan.owner)
  mealPlans!: MealPlan[];
}

@Entity()
export class UserProfile {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => User, (user) => user.profile, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'userId' })
  user!: User;

  @Column()
  userId!: number;

  @Column({ unique: true })
  email!: string;

  @Column({ nullable: true })
  displayName?: string;

  @Column({ type: 'text', nullable: true })
  goal?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}

@Entity()
export class Ingredient {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'double precision', nullable: true })
  density?: number;

  @Column({ default: false })
  liquid!: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToOne(() => IngredientNutrition, (nutrition) => nutrition.ingredient, {
    cascade: true
  })
  nutrition?: IngredientNutrition;

  @OneToOne(() => IngredientShelfLife, (shelfLife) => shelfLife.ingredient, {
    cascade: true
  })
  shelfLife?: IngredientShelfLife;

  @OneToMany(() => IngredientTag, (tag) => tag.ingredient, {
    cascade: true
  })
  tags!: IngredientTag[];

  @OneToMany(() => IngredientUnit, (ingredientUnit) => ingredientUnit.ingredient, {
    cascade: true
  })
  units!: IngredientUnit[];

  @OneToMany(() => RecipeIngredient, (recipeIngredient) => recipeIngredient.ingredient)
  recipeIngredients!: RecipeIngredient[];
}

@Entity()
export class IngredientNutrition {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Ingredient, (ingredient) => ingredient.nutrition, {
    onDelete: 'CASCADE'
  })
  @JoinColumn()
  ingredient!: Ingredient;

  @Column({ nullable: true })
  source?: string;

  @Column({ type: 'double precision', nullable: true })
  per100gCalories?: number;

  @Column({ type: 'double precision', nullable: true })
  per100gProtein?: number;

  @Column({ type: 'double precision', nullable: true })
  per100gCarbs?: number;

  @Column({ type: 'double precision', nullable: true })
  per100gFats?: number;

  @Column({ type: 'double precision', nullable: true })
  per100gFibre?: number;

  @Column({ type: 'double precision', nullable: true })
  perServingCalories?: number;

  @Column({ type: 'double precision', nullable: true })
  perServingProtein?: number;

  @Column({ type: 'double precision', nullable: true })
  perServingCarbs?: number;

  @Column({ type: 'double precision', nullable: true })
  perServingFats?: number;

  @Column({ type: 'double precision', nullable: true })
  perServingFibre?: number;
}

@Entity()
export class IngredientShelfLife {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => Ingredient, (ingredient) => ingredient.shelfLife, {
    onDelete: 'CASCADE'
  })
  @JoinColumn()
  ingredient!: Ingredient;

  @Column({ nullable: true })
  counterDays?: number;

  @Column({ nullable: true })
  refrigeratedDays?: number;

  @Column({ type: 'text', nullable: true })
  refrigeratedNotes?: string;

  @Column({ nullable: true })
  frozenDays?: number;

  @Column({ nullable: true })
  frozenVacuumDays?: number;
}

@Entity()
export class Tag {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  label!: string;

  @ManyToOne(() => DietaryCategory, (category) => category.tags, {
    nullable: true,
    onDelete: 'SET NULL'
  })
  @JoinColumn({ name: 'categoryId' })
  category?: DietaryCategory | null;

  @Column({ nullable: true })
  categoryId?: number | null;

  @Column({ default: false })
  isSystem!: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => IngredientTag, (ingredientTag) => ingredientTag.tag)
  ingredients!: IngredientTag[];
}

@Entity()
@Unique('ingredient_tag_pk', ['ingredientId', 'tagId'])
export class IngredientTag {
  @PrimaryColumn()
  ingredientId!: number;

  @PrimaryColumn()
  tagId!: number;

  @ManyToOne(() => Ingredient, (ingredient) => ingredient.tags, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'ingredientId' })
  ingredient!: Ingredient;

  @ManyToOne(() => Tag, (tag) => tag.ingredients, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'tagId' })
  tag!: Tag;
}

@Entity()
export class CookingInstrument {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @ManyToMany(() => InstrumentTechnique, (technique) => technique.instruments, {
    cascade: true
  })
  @JoinTable({
    name: 'cooking_instrument_technique',
    joinColumn: { name: 'instrumentId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'techniqueId', referencedColumnName: 'id' }
  })
  techniques!: InstrumentTechnique[];

  @Column({ type: 'text', nullable: true })
  maintenance?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => RecipeInstrument, (recipeInstrument) => recipeInstrument.instrument)
  recipes!: RecipeInstrument[];
}

@Entity()
export class Recipe {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ type: 'text', nullable: true })
  summary?: string;

  @ManyToOne(() => User, (user) => user.recipes, {
    nullable: true,
    onDelete: 'SET NULL'
  })
  @JoinColumn({ name: 'authorId' })
  author?: User | null;

  @Column({ nullable: true })
  authorId?: number | null;

  @Column({ default: 1 })
  servings!: number;

  @Column({ nullable: true })
  prepMinutes?: number;

  @Column({ nullable: true })
  cookMinutes?: number;

  @Column({
    type: 'enum',
    enum: DifficultyLevel,
    default: DifficultyLevel.VERY_EASY,
    nullable: true
  })
  difficulty?: DifficultyLevel;

  @Column({
    type: 'enum',
    enum: EffortLevel,
    default: EffortLevel.LIGHT,
    nullable: true
  })
  effort?: EffortLevel;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => RecipeIngredient, (ingredient) => ingredient.recipe, {
    cascade: true
  })
  ingredients!: RecipeIngredient[];

  @OneToMany(() => RecipeStep, (step) => step.recipe, {
    cascade: true
  })
  steps!: RecipeStep[];

  @OneToMany(() => RecipeInstrument, (instrument) => instrument.recipe, {
    cascade: true
  })
  instruments!: RecipeInstrument[];

  @OneToMany(() => MealPlanEntry, (entry) => entry.recipe)
  mealPlanEntries!: MealPlanEntry[];
}

@Entity()
@Unique('recipe_ingredient_unique', ['recipeId', 'ingredientId', 'preparationStateId'])
export class RecipeIngredient {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.ingredients, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'recipeId' })
  recipe!: Recipe;

  @Column()
  recipeId!: number;

  @ManyToOne(() => Ingredient, (ingredient) => ingredient.recipeIngredients, {
    onDelete: 'RESTRICT'
  })
  @JoinColumn({ name: 'ingredientId' })
  ingredient!: Ingredient;

  @Column()
  ingredientId!: number;

  @ManyToOne(() => MeasurementUnit, (unit) => unit.recipeIngredients, {
    onDelete: 'RESTRICT'
  })
  @JoinColumn({ name: 'unitId' })
  unit!: MeasurementUnit;

  @Column()
  unitId!: number;

  @Column({ type: 'double precision' })
  quantity!: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @ManyToOne(() => PreparationState, (state) => state.recipeIngredients, {
    nullable: true,
    onDelete: 'SET NULL'
  })
  @JoinColumn({ name: 'preparationStateId' })
  preparationState?: PreparationState | null;

  @Column({ nullable: true })
  preparationStateId?: number | null;
}

@Entity()
@Index('recipe_step_recipe_order_unique', ['recipeId', 'order'], { unique: true })
export class RecipeStep {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.steps, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'recipeId' })
  recipe!: Recipe;

  @Column()
  recipeId!: number;

  @Column()
  order!: number;

  @Column({ type: 'text' })
  instruction!: string;

  @ManyToOne(() => RecipeInstrument, (instrument) => instrument.steps, {
    nullable: true,
    onDelete: 'SET NULL'
  })
  @JoinColumn({ name: 'instrumentLinkId' })
  instrumentLink?: RecipeInstrument | null;

  @Column({ nullable: true })
  instrumentLinkId?: number | null;
}

@Entity()
@Unique('recipe_instrument_unique', ['recipeId', 'instrumentId'])
export class RecipeInstrument {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.instruments, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'recipeId' })
  recipe!: Recipe;

  @Column()
  recipeId!: number;

  @ManyToOne(() => CookingInstrument, (instrument) => instrument.recipes, {
    onDelete: 'RESTRICT'
  })
  @JoinColumn({ name: 'instrumentId' })
  instrument!: CookingInstrument;

  @Column()
  instrumentId!: number;

  @Column({ nullable: true })
  stepGroupLabel?: string;

  @OneToMany(() => RecipeStep, (step) => step.instrumentLink)
  steps!: RecipeStep[];
}

@Entity()
@Unique('meal_plan_owner_title_unique', ['ownerId', 'title'])
export class MealPlan {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @ManyToOne(() => User, (user) => user.mealPlans, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'ownerId' })
  owner!: User;

  @Column()
  ownerId!: number;

  @Column({ type: 'timestamptz' })
  startsOn!: Date;

  @Column({ type: 'timestamptz', nullable: true })
  endsOn?: Date;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => MealPlanEntry, (entry) => entry.mealPlan, { cascade: true })
  entries!: MealPlanEntry[];
}

@Entity()
@Index('meal_plan_entry_mealPlan_scheduledOn_idx', ['mealPlanId', 'scheduledOn'])
export class MealPlanEntry {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => MealPlan, (mealPlan) => mealPlan.entries, {
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'mealPlanId' })
  mealPlan!: MealPlan;

  @Column()
  mealPlanId!: number;

  @ManyToOne(() => Recipe, (recipe) => recipe.mealPlanEntries, {
    onDelete: 'RESTRICT'
  })
  @JoinColumn({ name: 'recipeId' })
  recipe!: Recipe;

  @Column()
  recipeId!: number;

  @Column({ type: 'timestamptz' })
  scheduledOn!: Date;

  @Column({
    type: 'enum',
    enum: MealSlot
  })
  slot!: MealSlot;

  @Column({ default: 1 })
  portions!: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;
}
