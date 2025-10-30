import { MigrationInterface, QueryRunner } from "typeorm";

export class UserSplit1761839381697 implements MigrationInterface {
    name = 'UserSplit1761839381697'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "dietary_category" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "slug" character varying NOT NULL, "description" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "dietary_category_slug_unique" UNIQUE ("slug"), CONSTRAINT "PK_15728409d002f21af0235f8e715" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "preparation_state" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "slug" character varying NOT NULL, "description" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "preparation_state_slug_unique" UNIQUE ("slug"), CONSTRAINT "PK_15eb89cb6f086c04c7a3891c313" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "instrument_technique" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "slug" character varying NOT NULL, "description" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "instrument_technique_slug_unique" UNIQUE ("slug"), CONSTRAINT "PK_aec43cd27fd5ad83a07ba38d5ef" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."measurement_unit_kind_enum" AS ENUM('WEIGHT', 'VOLUME', 'EACH')`);
        await queryRunner.query(`CREATE TABLE "measurement_unit" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "code" character varying NOT NULL, "symbol" character varying, "kind" "public"."measurement_unit_kind_enum" NOT NULL, "description" text, "isBase" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "measurement_unit_code_unique" UNIQUE ("code"), CONSTRAINT "PK_fc57e5fd5adea5a7009f99e140a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "measurement_conversion" ("id" SERIAL NOT NULL, "fromUnitId" integer NOT NULL, "toUnitId" integer NOT NULL, "multiplier" double precision NOT NULL, "offset" double precision NOT NULL DEFAULT '0', "precision" integer, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "measurement_conversion_unique" UNIQUE ("fromUnitId", "toUnitId"), CONSTRAINT "PK_5fec519ccfa83f5152f9157239b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "ingredient_unit" ("id" SERIAL NOT NULL, "ingredientId" integer NOT NULL, "unitId" integer NOT NULL, "isPrimary" boolean NOT NULL DEFAULT false, CONSTRAINT "ingredient_unit_unique" UNIQUE ("ingredientId", "unitId"), CONSTRAINT "PK_c502a4e767fcd08c4f1ed5b7d68" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user_profile" ("id" SERIAL NOT NULL, "userId" integer NOT NULL, "email" character varying NOT NULL, "displayName" character varying, "goal" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_e336cc51b61c40b1b1731308aa5" UNIQUE ("email"), CONSTRAINT "REL_51cb79b5555effaf7d69ba1cff" UNIQUE ("userId"), CONSTRAINT "PK_f44d0cd18cfd80b0fed7806c3b7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "ingredient" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "description" text, "density" double precision, "liquid" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_b6802ac7fbd37aa71d856a95d8f" UNIQUE ("name"), CONSTRAINT "PK_6f1e945604a0b59f56a57570e98" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "ingredient_nutrition" ("id" SERIAL NOT NULL, "source" character varying, "per100gCalories" double precision, "per100gProtein" double precision, "per100gCarbs" double precision, "per100gFats" double precision, "per100gFibre" double precision, "perServingCalories" double precision, "perServingProtein" double precision, "perServingCarbs" double precision, "perServingFats" double precision, "perServingFibre" double precision, "ingredientId" integer, CONSTRAINT "REL_c0cfb3d8e4ea52e42a6e07b1e0" UNIQUE ("ingredientId"), CONSTRAINT "PK_0be0e0ea988d42aa8ee23cbb1e9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "ingredient_shelf_life" ("id" SERIAL NOT NULL, "counterDays" integer, "refrigeratedDays" integer, "refrigeratedNotes" text, "frozenDays" integer, "frozenVacuumDays" integer, "ingredientId" integer, CONSTRAINT "REL_7f669292c199963e39866856f3" UNIQUE ("ingredientId"), CONSTRAINT "PK_48f23b1cce08322cd0352fecf0b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "tag" ("id" SERIAL NOT NULL, "label" character varying NOT NULL, "categoryId" integer, "isSystem" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_8e4052373c579afc1471f526760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "ingredient_tag" ("ingredientId" integer NOT NULL, "tagId" integer NOT NULL, CONSTRAINT "ingredient_tag_pk" UNIQUE ("ingredientId", "tagId"), CONSTRAINT "PK_ccc1df2de00cf3aff5fc314547a" PRIMARY KEY ("ingredientId", "tagId"))`);
        await queryRunner.query(`CREATE TABLE "cooking_instrument" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "description" text, "maintenance" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_65c8600ee6f011ea86ce6350c5c" UNIQUE ("name"), CONSTRAINT "PK_f43f391fc231d8a3d4187e706de" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."recipe_difficulty_enum" AS ENUM('VERY_EASY', 'EASY', 'MODERATE', 'CHALLENGING', 'ADVANCED')`);
        await queryRunner.query(`CREATE TYPE "public"."recipe_effort_enum" AS ENUM('LIGHT', 'LOW', 'MEDIUM', 'HIGH', 'EXTREME')`);
        await queryRunner.query(`CREATE TABLE "recipe" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "summary" text, "authorId" integer, "servings" integer NOT NULL DEFAULT '1', "prepMinutes" integer, "cookMinutes" integer, "difficulty" "public"."recipe_difficulty_enum" DEFAULT 'VERY_EASY', "effort" "public"."recipe_effort_enum" DEFAULT 'LIGHT', "notes" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_e365a2fedf57238d970e07825ca" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "recipe_ingredient" ("id" SERIAL NOT NULL, "recipeId" integer NOT NULL, "ingredientId" integer NOT NULL, "unitId" integer NOT NULL, "quantity" double precision NOT NULL, "notes" text, "preparationStateId" integer, CONSTRAINT "recipe_ingredient_unique" UNIQUE ("recipeId", "ingredientId", "preparationStateId"), CONSTRAINT "PK_a13ac3f2cebdd703ac557c5377c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "recipe_step" ("id" SERIAL NOT NULL, "recipeId" integer NOT NULL, "order" integer NOT NULL, "instruction" text NOT NULL, "instrumentLinkId" integer, CONSTRAINT "PK_654c0969ac0899d321c00ea0eaf" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "recipe_step_recipe_order_unique" ON "recipe_step" ("recipeId", "order") `);
        await queryRunner.query(`CREATE TABLE "recipe_instrument" ("id" SERIAL NOT NULL, "recipeId" integer NOT NULL, "instrumentId" integer NOT NULL, "stepGroupLabel" character varying, CONSTRAINT "recipe_instrument_unique" UNIQUE ("recipeId", "instrumentId"), CONSTRAINT "PK_d1b831e88b30689adff2f2f272b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "meal_plan" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "ownerId" integer NOT NULL, "startsOn" TIMESTAMP WITH TIME ZONE NOT NULL, "endsOn" TIMESTAMP WITH TIME ZONE, "notes" text, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "meal_plan_owner_title_unique" UNIQUE ("ownerId", "title"), CONSTRAINT "PK_b526e5597b340a2c47380a5033d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."meal_plan_entry_slot_enum" AS ENUM('BREAKFAST', 'LUNCH', 'DINNER', 'SNACK', 'PREP')`);
        await queryRunner.query(`CREATE TABLE "meal_plan_entry" ("id" SERIAL NOT NULL, "mealPlanId" integer NOT NULL, "recipeId" integer NOT NULL, "scheduledOn" TIMESTAMP WITH TIME ZONE NOT NULL, "slot" "public"."meal_plan_entry_slot_enum" NOT NULL, "portions" integer NOT NULL DEFAULT '1', "notes" text, CONSTRAINT "PK_4d5038a2ec81ec29f72389d6bdd" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "meal_plan_entry_mealPlan_scheduledOn_idx" ON "meal_plan_entry" ("mealPlanId", "scheduledOn") `);
        await queryRunner.query(`CREATE TABLE "cooking_instrument_technique" ("instrumentId" integer NOT NULL, "techniqueId" integer NOT NULL, CONSTRAINT "PK_1fc9ce95b42065b8e8f93ab5075" PRIMARY KEY ("instrumentId", "techniqueId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_2f27fde05f754cef54fc7598dd" ON "cooking_instrument_technique" ("instrumentId") `);
        await queryRunner.query(`CREATE INDEX "IDX_cc4f8b2cf43720350b9a772f44" ON "cooking_instrument_technique" ("techniqueId") `);
        await queryRunner.query(`ALTER TABLE "measurement_conversion" ADD CONSTRAINT "FK_12400e987fb636ab5252fbcea67" FOREIGN KEY ("fromUnitId") REFERENCES "measurement_unit"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "measurement_conversion" ADD CONSTRAINT "FK_0697e7104d587b617e802acbc91" FOREIGN KEY ("toUnitId") REFERENCES "measurement_unit"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ingredient_unit" ADD CONSTRAINT "FK_cd157bade4dd47b99f9515adf8d" FOREIGN KEY ("ingredientId") REFERENCES "ingredient"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ingredient_unit" ADD CONSTRAINT "FK_7db25d54cbc363f149a96cdbac9" FOREIGN KEY ("unitId") REFERENCES "measurement_unit"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_profile" ADD CONSTRAINT "FK_51cb79b5555effaf7d69ba1cff9" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ingredient_nutrition" ADD CONSTRAINT "FK_c0cfb3d8e4ea52e42a6e07b1e00" FOREIGN KEY ("ingredientId") REFERENCES "ingredient"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ingredient_shelf_life" ADD CONSTRAINT "FK_7f669292c199963e39866856f33" FOREIGN KEY ("ingredientId") REFERENCES "ingredient"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "tag" ADD CONSTRAINT "FK_60fbdce32f9ca3b5afce15a9c32" FOREIGN KEY ("categoryId") REFERENCES "dietary_category"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ingredient_tag" ADD CONSTRAINT "FK_7caf7bc36adab23099564751923" FOREIGN KEY ("ingredientId") REFERENCES "ingredient"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "ingredient_tag" ADD CONSTRAINT "FK_392974ff72cf80ff853672a6439" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe" ADD CONSTRAINT "FK_1370c876f9d4a525a45a9b50d81" FOREIGN KEY ("authorId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" ADD CONSTRAINT "FK_1ad3257a7350c39854071fba211" FOREIGN KEY ("recipeId") REFERENCES "recipe"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" ADD CONSTRAINT "FK_2879f9317daa26218b5915147e7" FOREIGN KEY ("ingredientId") REFERENCES "ingredient"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" ADD CONSTRAINT "FK_61b0c4afd7f6262fcc2f3829d83" FOREIGN KEY ("unitId") REFERENCES "measurement_unit"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" ADD CONSTRAINT "FK_dfb16e4c02af0169b593e4a10bb" FOREIGN KEY ("preparationStateId") REFERENCES "preparation_state"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_step" ADD CONSTRAINT "FK_1c52f396004dadfb9357f762268" FOREIGN KEY ("recipeId") REFERENCES "recipe"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_step" ADD CONSTRAINT "FK_8f4d3598119795d4ce43bf7f353" FOREIGN KEY ("instrumentLinkId") REFERENCES "recipe_instrument"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_instrument" ADD CONSTRAINT "FK_be35f270686da49f2583d33aeba" FOREIGN KEY ("recipeId") REFERENCES "recipe"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "recipe_instrument" ADD CONSTRAINT "FK_f446a41539ff435e7d78f2e141b" FOREIGN KEY ("instrumentId") REFERENCES "cooking_instrument"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "meal_plan" ADD CONSTRAINT "FK_da2adf3ee4e3e489893562ee7db" FOREIGN KEY ("ownerId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "meal_plan_entry" ADD CONSTRAINT "FK_32c266857047c8781735d94d1bb" FOREIGN KEY ("mealPlanId") REFERENCES "meal_plan"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "meal_plan_entry" ADD CONSTRAINT "FK_b9ff9369be065c3d4738a6a30b2" FOREIGN KEY ("recipeId") REFERENCES "recipe"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "cooking_instrument_technique" ADD CONSTRAINT "FK_2f27fde05f754cef54fc7598ddc" FOREIGN KEY ("instrumentId") REFERENCES "cooking_instrument"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "cooking_instrument_technique" ADD CONSTRAINT "FK_cc4f8b2cf43720350b9a772f448" FOREIGN KEY ("techniqueId") REFERENCES "instrument_technique"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cooking_instrument_technique" DROP CONSTRAINT "FK_cc4f8b2cf43720350b9a772f448"`);
        await queryRunner.query(`ALTER TABLE "cooking_instrument_technique" DROP CONSTRAINT "FK_2f27fde05f754cef54fc7598ddc"`);
        await queryRunner.query(`ALTER TABLE "meal_plan_entry" DROP CONSTRAINT "FK_b9ff9369be065c3d4738a6a30b2"`);
        await queryRunner.query(`ALTER TABLE "meal_plan_entry" DROP CONSTRAINT "FK_32c266857047c8781735d94d1bb"`);
        await queryRunner.query(`ALTER TABLE "meal_plan" DROP CONSTRAINT "FK_da2adf3ee4e3e489893562ee7db"`);
        await queryRunner.query(`ALTER TABLE "recipe_instrument" DROP CONSTRAINT "FK_f446a41539ff435e7d78f2e141b"`);
        await queryRunner.query(`ALTER TABLE "recipe_instrument" DROP CONSTRAINT "FK_be35f270686da49f2583d33aeba"`);
        await queryRunner.query(`ALTER TABLE "recipe_step" DROP CONSTRAINT "FK_8f4d3598119795d4ce43bf7f353"`);
        await queryRunner.query(`ALTER TABLE "recipe_step" DROP CONSTRAINT "FK_1c52f396004dadfb9357f762268"`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" DROP CONSTRAINT "FK_dfb16e4c02af0169b593e4a10bb"`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" DROP CONSTRAINT "FK_61b0c4afd7f6262fcc2f3829d83"`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" DROP CONSTRAINT "FK_2879f9317daa26218b5915147e7"`);
        await queryRunner.query(`ALTER TABLE "recipe_ingredient" DROP CONSTRAINT "FK_1ad3257a7350c39854071fba211"`);
        await queryRunner.query(`ALTER TABLE "recipe" DROP CONSTRAINT "FK_1370c876f9d4a525a45a9b50d81"`);
        await queryRunner.query(`ALTER TABLE "ingredient_tag" DROP CONSTRAINT "FK_392974ff72cf80ff853672a6439"`);
        await queryRunner.query(`ALTER TABLE "ingredient_tag" DROP CONSTRAINT "FK_7caf7bc36adab23099564751923"`);
        await queryRunner.query(`ALTER TABLE "tag" DROP CONSTRAINT "FK_60fbdce32f9ca3b5afce15a9c32"`);
        await queryRunner.query(`ALTER TABLE "ingredient_shelf_life" DROP CONSTRAINT "FK_7f669292c199963e39866856f33"`);
        await queryRunner.query(`ALTER TABLE "ingredient_nutrition" DROP CONSTRAINT "FK_c0cfb3d8e4ea52e42a6e07b1e00"`);
        await queryRunner.query(`ALTER TABLE "user_profile" DROP CONSTRAINT "FK_51cb79b5555effaf7d69ba1cff9"`);
        await queryRunner.query(`ALTER TABLE "ingredient_unit" DROP CONSTRAINT "FK_7db25d54cbc363f149a96cdbac9"`);
        await queryRunner.query(`ALTER TABLE "ingredient_unit" DROP CONSTRAINT "FK_cd157bade4dd47b99f9515adf8d"`);
        await queryRunner.query(`ALTER TABLE "measurement_conversion" DROP CONSTRAINT "FK_0697e7104d587b617e802acbc91"`);
        await queryRunner.query(`ALTER TABLE "measurement_conversion" DROP CONSTRAINT "FK_12400e987fb636ab5252fbcea67"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_cc4f8b2cf43720350b9a772f44"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2f27fde05f754cef54fc7598dd"`);
        await queryRunner.query(`DROP TABLE "cooking_instrument_technique"`);
        await queryRunner.query(`DROP INDEX "public"."meal_plan_entry_mealPlan_scheduledOn_idx"`);
        await queryRunner.query(`DROP TABLE "meal_plan_entry"`);
        await queryRunner.query(`DROP TYPE "public"."meal_plan_entry_slot_enum"`);
        await queryRunner.query(`DROP TABLE "meal_plan"`);
        await queryRunner.query(`DROP TABLE "recipe_instrument"`);
        await queryRunner.query(`DROP INDEX "public"."recipe_step_recipe_order_unique"`);
        await queryRunner.query(`DROP TABLE "recipe_step"`);
        await queryRunner.query(`DROP TABLE "recipe_ingredient"`);
        await queryRunner.query(`DROP TABLE "recipe"`);
        await queryRunner.query(`DROP TYPE "public"."recipe_effort_enum"`);
        await queryRunner.query(`DROP TYPE "public"."recipe_difficulty_enum"`);
        await queryRunner.query(`DROP TABLE "cooking_instrument"`);
        await queryRunner.query(`DROP TABLE "ingredient_tag"`);
        await queryRunner.query(`DROP TABLE "tag"`);
        await queryRunner.query(`DROP TABLE "ingredient_shelf_life"`);
        await queryRunner.query(`DROP TABLE "ingredient_nutrition"`);
        await queryRunner.query(`DROP TABLE "ingredient"`);
        await queryRunner.query(`DROP TABLE "user_profile"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "ingredient_unit"`);
        await queryRunner.query(`DROP TABLE "measurement_conversion"`);
        await queryRunner.query(`DROP TABLE "measurement_unit"`);
        await queryRunner.query(`DROP TYPE "public"."measurement_unit_kind_enum"`);
        await queryRunner.query(`DROP TABLE "instrument_technique"`);
        await queryRunner.query(`DROP TABLE "preparation_state"`);
        await queryRunner.query(`DROP TABLE "dietary_category"`);
    }

}
