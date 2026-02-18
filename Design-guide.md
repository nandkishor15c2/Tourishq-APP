# Tourishq Design System & Brand Guide

**Version:** 1.0.0  
**Theme:** Dark Cinematic Luxury  
**Keywords:** Premium, Glassmorphism, Neon, Deep, Exclusive

---

## 1. Brand Identity

Tourishq allows travel agencies to curate world-class experiences. The aesthetic is designed to feel like a high-end cockpit: dark, focused, and accented with materials that evoke luxury (gold) and efficiency (teal).

### Core Philosophy
1.  **Depth over Flatness:** We use layers, blurs, and glassmorphism to create depth.
2.  **Light in Darkness:** The UI is predominantly dark, illuminated by "light sources" (gradients, glows) to guide the user's focus.
3.  **Soft Geometry:** We avoid sharp corners. Everything is rounded (`rounded-2xl` or `rounded-3xl`) to feel organic and premium.

---

## 2. Color Palette

### Primary Colors
*   **Brand Teal**
    *   **Hex:** `#009E83`
    *   **Usage:** Primary buttons, active states, success indicators, focus rings.
    *   **Tailwind:** `bg-brand-teal`, `text-brand-teal`
*   **Brand Gold**
    *   **Hex:** `#FFBC00`
    *   **Usage:** Luxury accents, ratings (stars), gradients, decorative script text.
    *   **Tailwind:** `bg-brand-gold`, `text-brand-gold`

### Surface & Backgrounds
*   **Deep Black (Main BG)**
    *   **Hex:** `#0f0f0f`
    *   **Usage:** App background. Never use pure black (#000000).
    *   **Tailwind:** `bg-brand-black`
*   **Surface (Sidebar/Modals)**
    *   **Hex:** `#1a1a1a`
    *   **Usage:** Sidebars, heavy containers.
    *   **Tailwind:** `bg-brand-surface`
*   **Card (Panels)**
    *   **Hex:** `#1e1e1e` (Usually applied with opacity)
    *   **Usage:** Dashboard widgets, list items.
    *   **Tailwind:** `bg-brand-card`

### Typography Colors
*   **Headings:** `text-white`
*   **Body:** `text-slate-300`
*   **Muted/Labels:** `text-slate-500`
*   **Error:** `text-red-400`

---

## 3. Typography

### Primary Display Font: **Montserrat**
*   **Usage:** Headings, Numbers, Buttons.
*   **Weights:** 500 (Medium), 700 (Bold), 900 (Black).
*   **Class:** `font-mont`

### UI & Body Font: **Manrope**
*   **Usage:** Table data, form inputs, paragraphs, small labels.
*   **Weights:** 300 (Light), 400 (Regular), 600 (SemiBold).
*   **Class:** `font-manrope`

### Accent Font: **Nothing You Could Do**
*   **Usage:** Signatures, human touches, decorative sub-headings.
*   **Class:** `font-hand`

---

## 4. UI Patterns & Components

### A. The "Glass" Card
The foundational building block of the UI.
```css
.glass-card {
  @apply bg-brand-card/30 backdrop-blur-xl border border-white/5 shadow-2xl;
}
```

### B. Buttons
**Primary Button:**
*   Solid Teal or Teal Gradient.
*   Rounded Full.
*   Uppercase, Wide Tracking.
```jsx
<button className="px-8 py-2.5 bg-brand-teal text-white rounded-full font-bold uppercase tracking-wide hover:shadow-lg hover:shadow-brand-teal/20 transition-all">
  Action
</button>
```

**Secondary/Ghost Button:**
*   Transparent background, white/10 hover.
*   Slate text turning White on hover.
```jsx
<button className="px-6 py-2.5 rounded-xl font-bold text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
  Cancel
</button>
```

### C. Form Inputs
Inputs are designed to recede into the background until focused.
*   **Background:** `bg-black/20` or `bg-white/5`
*   **Border:** `border-white/10`
*   **Focus:** `focus:border-brand-teal`
*   **Radius:** `rounded-xl`

### D. Glow Effects
We use "Ambient Light" to create atmosphere.
*   **Implementation:** Absolute positioned `div` elements with high blur (`blur-[100px]`) and low opacity.
*   **Locations:** Behind charts, bottom corners of screen, behind active profile pictures.

---

## 5. Animation (Micro-interactions)

*   **Hover:** Elements should lift (`-translate-y-1`) and glow (`shadow-brand-teal/20`) on hover.
*   **Transitions:** All state changes use `transition-all duration-300 ease-in-out`.
*   **Entry:** Pages fade in using `animate-in fade-in duration-500`.
