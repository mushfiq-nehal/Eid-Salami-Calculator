# Salami Calculator + Eid Card Generator

A mobile-first web app that calculates Eid salami from CGPA + year and generates a festive, shareable Eid card image.

## Features

- Strict salami logic based on CGPA and academic year
- Dynamic playful message tiers
- Form validation for name, CGPA, and year
- Mobile-first festive UI with Eid-themed card visuals
- High-resolution PNG export from the rendered card
- Native share support when available, with download fallback
- Copy message helper button

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS
- html2canvas (lazy-loaded for export/share)

## Component Breakdown

- `src/App.tsx`
  - Main page layout
  - Form state and validation flow
  - Salami calculation trigger
  - Result section and action buttons
  - Card download/share/copy actions
- `src/components/EidCard.tsx`
  - Reusable card UI component
  - Dynamic content: name, CGPA/year, salami, message
  - Decorative festive elements (moon, lantern, gradients)
- `src/utils/salami.ts`
  - `calculateSalami(...)` strict core logic
  - `getSalamiMessage(...)` message tier mapping
  - `validateInput(...)` user-friendly validation

## Salami Logic (Implemented Exactly)

```python
if (cgpa < 3):
    salami = cgpa / 3

elif (cgpa < 4):
    base = ((cgpa - 3) ** 1.5) * 15 + 3
    year_bonus = (5 - year) * 1.5
    salami = base + year_bonus

else:
    salami = 100 + (5 - year) * 5
```

Then:

- Rounded to nearest integer
- Clamped with minimum `0`

## Dynamic Messages

- `< 1`: `Bro… focus on studies first 📚`
- `1 to <10`: `Not bad, keep improving 😌`
- `10 to 20`: `Solid performance, respect 😎`
- `>= 100`: `LEGEND. CGPA 4 detected 👑`
- Additional fallback line for values between `21` and `99`

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Build production bundle:
   ```bash
   npm run build
   ```
4. Preview production build:
   ```bash
   npm run preview
   ```

## Deployment (Vercel)

1. Push this project to GitHub.
2. In Vercel, click **Add New Project** and import the repository.
3. Use the defaults:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

## Notes

- Native file sharing depends on browser support (`navigator.share` + file capability).
- If sharing is unavailable, users can download the card image and share manually.