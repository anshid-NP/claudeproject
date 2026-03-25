# Tailwind Color Configuration

ContentRadar uses Tailwind CSS v4 built-in color utilities. No custom color configuration is needed.

## Color Palette

### Primary — Indigo
Used for buttons, active nav states, links, focus rings, and accent elements.

```
bg-indigo-600          → Primary buttons
bg-indigo-700          → Button hover
bg-indigo-50           → Active filter backgrounds (light)
bg-indigo-900/30       → Active filter backgrounds (dark)
text-indigo-600        → Links, active text (light)
text-indigo-400        → Links, active text (dark)
border-indigo-500      → Focus borders
ring-indigo-500/20     → Focus rings
```

### Secondary — Amber
Used for warnings, secondary highlights, and decorative accents.

```
text-amber-500         → Warning icons, share stats
bg-amber-50            → Paused status backgrounds (light)
bg-amber-900/20        → Paused status backgrounds (dark)
text-amber-400         → Branding accents (logo radar icon)
```

### Neutral — Slate
Used for backgrounds, text, borders, and structural elements.

```
bg-slate-50            → Page backgrounds (light)
bg-slate-950           → Page backgrounds (dark)
bg-slate-900           → Card backgrounds (dark)
border-slate-200       → Card borders (light)
border-slate-800       → Card borders (dark)
text-slate-900         → Headings (light)
text-white             → Headings (dark)
text-slate-500         → Secondary text (light)
text-slate-400         → Secondary text (dark)
```

## Usage Pattern

All Tailwind classes use `dark:` variants for dark mode support:

```tsx
<div className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
  <h1 className="text-slate-900 dark:text-white">Title</h1>
  <p className="text-slate-500 dark:text-slate-400">Body</p>
</div>
```

## Additional Colors Used

- **Rose** — Like counts, heart icons (`text-rose-500`)
- **Emerald** — Active status, success states (`text-emerald-500`)
- **Sky** — Comment counts, Twitter platform (`text-sky-500`, `bg-sky-500`)
- **Violet** — Impression stats (`text-violet-500`)
- **Purple** — Instagram gradient, view count filters (`from-purple-500 to-pink-500`)
- **Red** — Error states, danger zone, remove actions (`text-red-600`, `bg-red-600`)
