---
name: frontend-layout-components
description: Build responsive pages and reusable UI components with clean layout styling. Use for frontend application and website development.
---

# Frontend Layout & Component Building

## Instructions

### 1. Page structure
- Use semantic HTML5 (`header`, `main`, `section`, `footer`)
- Apply grid-based or flex-based layouts
- Maintain a clear visual hierarchy

### 2. Component design
- Build reusable and modular components
- Ensure consistent spacing and sizing
- Follow single-responsibility principles

### 3. Layout styling
- Use Flexbox and CSS Grid effectively
- Define responsive breakpoints
- Follow a mobile-first styling approach

### 4. Responsiveness
- Use fluid widths and flexible containers
- Apply adaptive typography
- Ensure touch-friendly interactions

## Best Practices
- Prefer semantic HTML for accessibility
- Keep components small and focused
- Avoid hard-coded dimensions
- Use a consistent spacing system
- Test layouts across mobile, tablet, and desktop

## Example Structure
```html
<main class="page-container">
  <header class="navbar">
    <h1 class="logo">AppName</h1>
  </header>

  <section class="content-grid">
    <article class="card">
      <h2>Card Title</h2>
      <p>Reusable component content</p>
    </article>
    <article class="card">
      <h2>Card Title</h2>
      <p>Reusable component content</p>
    </article>
  </section>

  <footer class="footer">
    <p>© 2026 AppName</p>
  </footer>
</main>
