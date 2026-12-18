# Code conventions

How files in this project are organised, so every file can be read the same way.

## Section titles

Every file is split into sections with a title. Use only the sections a file needs, but always in this order.

### Components (`.jsx`)

```jsx
// ===== IMPORTS =====
// ===== CONSTANTS =====      values that never change (outside the component)
// ===== HELPERS =====        plain functions used by the component (outside it)

function MyComponent() {

  // ===== HOOKS =====        useNavigate, useParams, useContext, custom hooks
  // ===== STATE =====        useState, useReducer
  // ===== REFS =====         useRef
  // ===== DATA =====         useFetch and other data loading
  // ===== DERIVED VALUES =====  values calculated from props or state
  // ===== EFFECTS =====      useEffect
  // ===== HELPERS =====      small functions used by the handlers
  // ===== HANDLERS =====     functions that react to the user (handleClick, handleSubmit …)
  // ===== RENDER =====
  return (...);
}
```

- A value calculated from state or props is a **derived value**. It does not get its own `useState`.
- A **handler** reacts to something the user does. A **helper** does a part of the job for other functions.
- Inside JSX, larger blocks get a title too: `{/* ===== HEADER ===== */}`. Smaller parts inside such a block use `{/* ----- PART ----- */}`.
- Small components (a few lines) do not need titles.

### Other JavaScript (`.js`)

Use the titles that fit, for example `IMPORTS`, `CONSTANTS`, `HELPERS`, `API`, `EXPORTS`.

### Stylesheets (`.css`)

```css
/* ===== PAGE ===== */
/* ===== HEADER ===== */
/* ===== … one section per part of the component ===== */
/* ===== MEDIA QUERIES ===== */   always last
```

- Sections follow the order the parts appear on the page or in the JSX.
- Media queries and `prefers-reduced-motion` go at the bottom, so they can override the rules above.

## Comments

- `// ===== X =====` in JavaScript, `{/* … */}` only inside JSX, `/* … */` in CSS.
- Section titles replace most small comments. Only keep a comment when it explains something that is not obvious from the code (a workaround, why something must stay as it is).

## CSS

- Class names start with the component's name (`dashboard-…`, `detail-box-…`), because plain CSS is global and short names like `.svg` hit the whole app.
- Modifiers use `--` (`create-form-button--primary`).
- One rule per selector: no duplicates.
- Remove rules for classes that are not used anywhere.
- Fonts are written with quotes and a fallback: `font-family: "Inter", sans-serif;`.

## Naming

- Booleans start with `is` or `has` (`isCompact`, `hasImage`).
- Handlers start with `handle` (`handleSubmit`).
- Avoid names that look like a `useState` setter (`setPreview`) for functions that are not one.
