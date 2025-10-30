# meal-prep
Meal prep assistant to help me lose weight and plan meals

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Copy environment variables**

   ```bash
   cp .env.example .env
   # Update credentials if you override the docker defaults.
   ```

3. **Run database migrations (requires PostgreSQL)**

   ```bash
   npm run db:migrate
   ```

4. **Start the Next.js dev server**

   ```bash
   npm run dev
   ```

### Using Docker Compose

The compose stack defines both the PostgreSQL database (`db`) and the Next.js application (`app`). By default you can bring up the database only:

```bash
docker compose up db
```

When you are ready to run the containerised app as well, enable the `app` profile (includes a migration step on boot):

```bash
docker compose --profile app up --build
```

# Feature plan

## MVP (LLM optional)

- **Accounts & profiles**: Authentication, basic profile data, dietary goals, and household context.
- **Ingredient catalog** (private, sharable later):
  - Required fields: name, supported measurement units (weight, volume, each), density (for conversions), shelf-life metadata (counter / fridge / freezer with and without vacuum seal).
  - Nutrition captured with explicit units: store macros and key micros both per 100 g and per default serving, plus a “data source” field.
  - Derived tags: preparation state (raw, chopped, thawed, smoked, etc.), dietary category (dairy, beef, vegan, vegetarian, seafood, shellfish, etc.), liquid vs. dry, and auto-flags for standout nutrients (e.g. high-protein).
- **Cooking instruments**:
  - Tool name, supported techniques (bake, sous-vide, air fry, blend, etc.), and optional maintenance notes.
  - Many-to-many link between tools and recipes so planners can surface required equipment.
- **Recipes**:
  - Fields: title, structured ingredient list (quantity, unit, preparation notes), grouped steps referencing instruments, servings, prep time, cook time.
  - Difficulty vs. effort scales:
    - Difficulty (1–5) measures technical skill/precision needed.
    - Effort (1–5) reflects manual labour and active time (prep complexity, cleanup).
    - Document the rubric so contributors log consistent values.
  - Nutrition summary per serving (calories, macros, key micros) derived from linked ingredients where possible.
- **Meal scheduling**:
  - Calendar model with user-owned meal plans and configurable slots (breakfast, lunch, dinner, snack, prep).
  - Schedule the same recipe multiple times with portion overrides and warn about prep conflicts.
  - Generate weekly prep checklists and aggregate grocery needs from scheduled meals.

These features must function without any LLM involvement.

## Phase 2 (post-MVP refinements)

- Advanced nutrition (micronutrients with % daily values, custom diet targets per user).
- Ingredient sourcing (preferred vendors, package sizes, pricing history).
- Shared recipe library with moderation/workspace sharing.
- Calendar extras: recurring meals, reminders, calendar export, richer grocery exports.

## Agent & automation (deferred)

- Add an LLM chat assistant and MCP adapters only after the manual flows are solid.
- Define automation scripts (e.g. “batch cook Sunday”) that reuse the same APIs.
- Introduce retrieval memory for preferences, pantry state, and feedback to personalise suggestions.
