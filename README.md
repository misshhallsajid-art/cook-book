# Cook Book - Recipe Book Website

A modern, responsive recipe book website where users can explore recipes, search for dishes, browse by category, view cooking instructions, and save favorites.

This is a frontend-only project. It uses static sample data and LocalStorage. No backend or database is required.

## Features

**Cookbook pages**
- Cover page, introduction, recently added recipes, table of contents (chapters), world chefs section, kitchen guide and A to Z index
- "Join for new recipes" form that opens the visitor's email app with a ready message
- 20 sample recipes in 5 chapters: Breakfast, Lunch, Dinner, Desserts, Snacks
- Light and dark mode, responsive layout for mobile and desktop

**Every recipe**
- Photo, recipe number, time, difficulty, vegetarian / non-vegetarian mark, spice level
- Portion chooser: ingredients, serving size and time change with the portion
- Backup ingredient for items you may not have, plus tips for making bigger batches
- Easy step-by-step method, chef's tip and approximate nutrition per serving
- Cooking mode: one step at a time, with a timer for steps that mention a time
- Tick off ingredients and steps, write your own notes, print the recipe

**Tools**
- Search by dish or ingredient, filter by difficulty and diet, sort, "Surprise me"
- Favorites, shopping list and weekly meal planner (saved in the browser with LocalStorage)
- Measurement chart, quick unit converter, glossary and pantry basics

## Technologies

- HTML5
- CSS3
- JavaScript (vanilla)
- Tailwind CSS (via CDN)
- Google Fonts (Cormorant Garamond, Lora, Mrs Saint Delafield)

## Project Structure

All files sit in one folder (no sub-folders), so the project works as it is on GitHub and Vercel.

```
cook-book/
├── index.html        Page layout: cover, introduction, recipes, chefs, kitchen guide, index
├── style.css         Colors, cover page, cards, modal, dark mode, photo color grading
├── data.js           Recipes, portions, ingredients, substitutes, nutrition, chefs, glossary, PHOTOS map
├── app.js            Search, filters, favorites, recipe view, cooking mode, shopping list, meal planner, index
├── hero.jpg          Extra photo
├── alu-paratha.jpg   Recipe photos (20 .jpg files, see "Adding Photos")
├── ...
└── README.md
```

## How to Run

1. Open the `cook-book` folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**
   (or simply open `index.html` in a browser).
3. An internet connection is needed because Tailwind CSS and the fonts load from a CDN.

## Adding Photos

Put `.jpg` photos in the same folder as `index.html`. Each recipe looks for the file name set in the `PHOTOS` object in `data.js`. A recipe that is not listed there uses its name in lowercase with hyphens (Kheer becomes `kheer.jpg`).

These are the file names the page looks for today:

```
alu-paratha.jpg
masala-omelette.jpg
fluffy-pancake.jpg
chicken-biryani.jpg
alfredo-pasta.jpg
daal-chawal.jpg
chicken-karahi.jpg
beef-nihari.jpg
veggie-wraps.jpg
gulab-jamun.jpg
kheer.jpg
channa-chaat.jpg
vegatable-samosa.jpg
onion-pakora.jpg
soup.jpg
chicken-tenders.jpg
grilled-burger.jpg
noodles.jpg
french-fries.jpg
momo.jpg
```

To use a different file name or format, change or add the recipe in the `PHOTOS` object in `data.js`. A list tries each name in order until one is found:

```js
const PHOTOS = {
  "Kheer": "kheer.png",
  "Chicken Momos": ["momo.jpg", "momos.jpg"]
};
```

If a photo is missing, that recipe shows a plain colored tile instead. The cover page uses drawn artwork, so it needs no photo.

## Adding a New Recipe

A recipe lives in four places in `data.js`. Use the exact same recipe name, with the same spelling and capital letters, in all four. If the name is missing from `PORTIONS`, `ING` or `NUT`, the page stops working.

**1. `R` (the list of recipes)** - add a block at the end:

```js
{id:21, n:"Recipe Name", c:"Dinner", e:"", h:15, t:30, d:"Easy", s:4,
 p:["Step one.", "Step two."], tip:"One helpful tip."}
```

| Key | Meaning |
|-----|---------|
| `id` | Unique number: one more than the highest `id` in the list (the next one is 21) |
| `n` | Recipe name (also decides the photo file name) |
| `c` | Chapter: Breakfast, Lunch, Dinner, Desserts or Snacks |
| `e` | Emoji (kept in the data, not shown on the page) |
| `h` | Prep time in minutes (keep it lower than `t`) |
| `t` | Total time in minutes for the first portion |
| `d` | Difficulty: Easy, Medium or Hard |
| `s` | Servings (not shown; the page uses `sv` from `ING`) |
| `p` | List of steps |
| `tip` | Chef's tip |

Write cooking times in the steps like "5 minutes" or "15 to 20 minutes". Cooking mode uses them to offer a timer.

**2. `PORTIONS`** - portion names and a multiplier compared with the first portion:

```js
"Recipe Name": [["2 plates", 1], ["4 plates", 2], ["8 plates", 4]],
```

**3. `ING`** - ingredients for the first portion:

```js
"Recipe Name": {sv:2, tx:5, b:"Tip for making a bigger batch.",
  i:[[1,"cup","rice"], [2,"tbsp","oil"], [0.5,"tsp","salt"]]},
```

`sv` is how many people the first portion serves, `tx` is the extra minutes for each extra portion, `b` is the big-batch tip and `i` is the list of `[amount, unit, name]`.

**4. `NUT`** - diet, spice level and nutrition per serving (approximate):

```js
"Recipe Name": {v:1, sp:1, k:300, p:8, c:40, f:10},
```

`v` is 1 for vegetarian and 0 for non-vegetarian. `sp` is the spice level from 0 (not spicy) to 3 (hot). `k`, `p`, `c` and `f` are calories, protein, carbs and fat in grams.

**Optional:** add a photo name in `PHOTOS`, and backup ingredients in `SUBS` (the key is the ingredient name in lowercase).

To add a new chapter, add it to `CATS`, `HUE` and `INTRO` in `data.js`. The chapter numerals in `render()` in `app.js` stop at V, so add another one there as well.

## Cover Page and Chefs

- The publisher name on the cover comes from `BOOK` in `data.js`.
- The `CHEFS` list in `data.js` fills the world chefs section. The cover shows the first six names.
- The recipes are simple home versions written for this project. The chefs are shown as inspiration, not as the authors of these recipes.

## Recently Added and Join

- `NEW_COUNT` in `data.js` sets how many of the newest recipes (the highest `id` numbers) appear in "Recently added" and get a "New" badge. Add a new recipe with the next `id` and it shows up there by itself.
- `BOOK.email` in `data.js` is the address that receives the Join messages. Replace the placeholder with your own email.
- The Join form opens the visitor's email app with a ready message. They press send, and you add each email to your list yourself. Nothing is stored on the website.

## Customizing Colors

Colors are CSS variables in `style.css` (`--pri` for the main color, `--acc` for the accent). The file sets them several times and the last one wins, so edit the last `:root` block, under the comment "Theme: kraft paper + dark ink". Its dark mode colors are the two lines right after it: the `prefers-color-scheme` rule and `:root[data-theme="dark"]`.

The cover page colors are written directly in the `.hero.cover-page` and `.art` rules, so change them there.

Photo color grading is set in the `.tile img` rule with `filter: saturate() contrast() brightness()`.

## Deploying

- **GitHub:** push all files in the folder to one repository.
- **Vercel:** import the repository, set Framework Preset to **Other**, leave the build command empty and keep the root directory as `./`.
- Make sure photo file names match exactly (lowercase, one `.jpg` extension). On Windows, turn on **View > Show > File name extensions** to avoid names like `momo.jpg.jpg`.

## Notes

- Favorites are stored in the browser under the key `rb-favs`. The shopping list (`rb-shop`), meal planner (`rb-plan`) and recipe notes (`rb-notes`) are saved there too. Clearing browser data removes all of them.
- Ticks on ingredients and steps inside a recipe are not saved. They reset when the recipe is closed. Ticks in the shopping list are saved.
- Tailwind through the CDN is meant for development. For a live website, build the CSS first.
- Recipes are sample data for learning and demonstration. Nutrition values are approximate.
