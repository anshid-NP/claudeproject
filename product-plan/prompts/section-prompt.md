# ContentRadar — Section Implementation Prompt

## Define Section Variables

Before using this prompt, fill in the values below:

- **SECTION_NAME** = [Human-readable name, e.g., "Tracked Accounts" or "Content"]
- **SECTION_ID** = [Folder name in sections/, e.g., "tracked-accounts" or "content"]
- **NN** = [Milestone number, e.g., "04" — sections start at 02 since 01 is Shell]

---

I need you to implement the **SECTION_NAME** section of my application.

## Before You Start

Please read and analyze the following files, then ask me clarifying questions about:

1. **My tech stack** — What framework, language, and tools I'm using, and any existing codebase conventions
2. **Integration** — How this section connects to existing features and any APIs already built
3. **Product requirements** — Anything in the specs or user flows that needs clarification
4. **Anything else** — Whatever you need to know before implementing

Lastly, ask me if I have any additional notes for this implementation.

Once I answer your questions, proceed with implementation.

## Context I'm Providing

- **@product-plan/product-overview.md** — Full product context (always provide this)
- **@product-plan/instructions/incremental/NN-SECTION_ID.md** — Step-by-step guide for this milestone
- **@product-plan/sections/SECTION_ID/README.md** — Section overview with components and callbacks
- **@product-plan/sections/SECTION_ID/tests.md** — UI behavior specs (acceptance criteria)
- **@product-plan/sections/SECTION_ID/types.ts** — TypeScript interfaces
- **@product-plan/sections/SECTION_ID/components/** — Reference component implementations
- **@product-plan/sections/SECTION_ID/sample-data.json** — Sample data

## Design System

- **Colors:** Indigo primary, Amber secondary, Slate neutral
- **Fonts:** Manrope (headings), Inter (body), JetBrains Mono (mono)
- **CSS:** Tailwind CSS v4 (no tailwind.config.js)
- **Icons:** Lucide React
- **Modes:** Light + Dark mode throughout
- **Responsive:** Mobile-first with sm/md/lg/xl breakpoints

## Implementation Rules

1. All components accept data and callbacks via props — no direct data imports
2. Section components do NOT include navigation chrome
3. Use `dark:` variants for all colors
4. Use responsive prefixes for layout
5. Reference the `tests.md` file as your acceptance criteria
6. Follow existing patterns from previously built sections

## After Questions Are Answered

Once I've answered your questions, create an implementation plan, then proceed with coding. Use the reference components as a visual guide but adapt to fit the existing codebase architecture.
