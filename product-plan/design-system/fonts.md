# Google Fonts Setup

ContentRadar uses three font families from Google Fonts.

## Fonts

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Heading | Manrope | 600, 700, 800 | Page titles, card headings, nav labels, stat values |
| Body | Inter | 400, 500, 600, 700 | Form labels, body text, buttons, links, secondary text |
| Mono | JetBrains Mono | 400, 700 | OTP code inputs, video durations, tabular numbers |

## HTML Link Tag

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
```

## CSS Usage

Fonts are applied via inline `style` attributes in the reference components:

```tsx
// Headings
style={{ fontFamily: 'Manrope, sans-serif' }}

// Body text, labels, buttons
style={{ fontFamily: 'Inter, sans-serif' }}

// Code, OTP inputs, durations
style={{ fontFamily: 'JetBrains Mono, monospace' }}
```

## Alternative: CSS Variables

You can also define font families as CSS custom properties and use them in Tailwind:

```css
:root {
  --font-heading: 'Manrope', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```
