# meal-prep
Meal prep assistant to help me lose weight and plan meals

# Feature plan

- Users, user profile, authentication and authorization
- Ingredient list, details, search and tags (private and public)
    - An ingredient should have a name
    - If an ingredient is a modified version of a raw ingredient (chopping, thawed, smoked). These modifications should be highlighted as part of the tags.
    - An ingredient's model should clearly include how it could be measured (weight or volume or both).
    - The ingredient's density
    - Nutritional values
        - Protien
        - Carbs
        - Fats
        - Vitamins
        - Fibre
    - Tags should include details like
        - Modified version of an ingredient (raw, smoked, thawed, chopped, etc)
        - Type of ingredient (for grocery shopping and dietary restrictions). e.g. Dairy, Beef, Chicken, Vegetable, Vegan, Vegetarian, Seafood, Shellfish, ...etc
        - It should include if it's a liquid or dry ingredient
        - If any of the nutritional values are particularly high, maybe a tag should be added with that value
    - Shelf life:
        - On the counter
        - Refrigerated
        - Frozen (with / without Vaccuum-seal)
- Cooking instruments:
    - Tool's name
    - Types of cooking/preparation the tool does (one or more. Like a microwave oven, or a combi cooker, or a hand blender set)

- Recipe structure A recipe should include:
    - Name of recipe
    - ingredients with measurements
    - Cooking instruments as different sets since types of cooking overlap
    - Number of servings
    - cook time
    - prep time
    - difficultly
    - effort (difficulty could be just from execution, effort is manual labor so time, difficulty, ingredients, steps and so on count)
    - Nutritional values
    - Shelf life:
        - On the counter
        - Refrigerated
        - Frozen (with / without Vaccuum-seal)

- Meal schedule (user-specific)
    - Calendar model with meals attached
- LLM chat bot - TBD
- Connect LLM agent to the recipe and ingredient functionalities - TBD
- Connect LLM agent to scheduling functionality - TBD
- Create a RAG for chat to keep user preferences and create more varied and personalized recipes - TBD