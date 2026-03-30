# 🚀 HANDOFF: Ecommerce POD AI Prototype

This document provides complete context, goals, and architectural decisions made during the initial setup of this project. It is intended to be handed over to a new AI session to perfectly resume work.

## 📌 Context
- **Project**: "Ecommerce POD AI Prototype starting with GSD Style"
- **Goal**: Build an ultra-premium, highly-interactive, responsive UI component library directly matching precise Figma design system specifications.
- **Tech Stack**: React 18, Vite, Vanilla CSS.
- **Motto**: "Pixel-perfect Figma intelligence" — Do not rely on generic libraries (e.g. Tailwind, Bootstrap) unless explicitly told. We implement exact metrics natively.

## 🎯 Implementation Strategy & Architecture
1. **Figma-to-Code Pipeline**:
   - We utilize the `figma-console-mcp` (Figma Model Context Protocol) to fetch actual component specifications (Node IDs) to get exact `box-shadow`, `border-radius`, `font-family` (e.g., Inter), `padding`, and hex color codes.
2. **Component Structure**:
   - All designs are abstracted into standalone, reusable components located in `src/components/`.
   - Each component has its own folder containing `Component.jsx`, `Component.css`, and an `index.js` export barrel.
   - Namespaces are strictly enforced in CSS classes (e.g., `.card-container`, `.card-primary-btn`) instead of generic names to ensure isolating logic.
3. **Responsive & Interactive Design**:
   - Every component accounts for Figma Variants (e.g., `Default`, `Hover`, `Selected`, `Disabled`).
   - SVG icons are embedded directly inside components to ensure precision scaling without external dependencies.
   - Micro-animations (e.g., `transition: background-color 0.2s ease, box-shadow 0.2s`) are inherently hardcoded on pseudo-classes like `:hover` and `:focus-visible`.
4. **Demonstrator (`App.jsx`)**:
   - `src/App.jsx` serves as a showcase dashboard rendering all created components in a responsive CSS Grid.

## ✅ Accomplishments (What has been built)
We have successfully and flawlessly implemented **9 fully-functional UI components** in `src/components/`:
1. **`ChatBox`**: A multi-turn chat interface with floating header, chat history viewport, and a rich input block with attachment capabilities.
2. **`MenuBar`**: An expanding menu control layout that manages active popovers and interactive toggling states.
3. **`SlideBar`**: A custom range-slider with precision thumb and active blue track calculations.
4. **`UploadImage`**: A drag-and-drop file upload target with dotted dashed borders and icon prompting.
5. **`CharacterCard`**: An avatar card selector capable of handling "Filled" (selected) and "Empty" default states.
6. **`ProgressBar`**: A smooth linear progress loading bar overlayed with animated striped SVG lines and status label.
7. **`Option`**: A universal single-selection (radio-like) card format containing titles and descriptions perfectly nested.
8. **`Select`**: A multi-selection object supporting badges and dynamic inner-tags in an input-like box with a checkbox controller.
9. **`Card`**: A dense content card featuring a primary 16:9 banner image overlayed with a dark scrim, floating "Watch video" & "Learn more" buttons on hover, alongside bounding title contents.

## 🚀 Next Steps / Where to Pick Up
1. **Review**: Check `src/App.jsx` by running `npm run dev` to interact with what is currently mounted.
2. **Figma Continuation**: The user will provide new Figma Node IDs or links. Use the `figma-console-mcp` to pull specs and continue writing isolated `src/components/[ComponentName]` components exactly like the previous ones.
3. **Refinement**: Continue updating global styling in `src/index.css` if broader design tokens (e.g. typography aliases or root custom properties) are repeatedly fetched!

*AI Note: If you have just ingested this file - you now possess the complete context of this prototype. Do not rewrite existing components unless requested; just build on top of them.*
