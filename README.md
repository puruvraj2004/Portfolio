# Portfolio - React Version

This is your portfolio website converted from HTML to a React application.

## Project Structure

```
portfolio/
├── App.jsx              # Main React component
├── App.css              # Component styles
├── main.jsx             # React entry point
├── index.css            # Global styles
├── index-new.html       # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies and scripts
└── index.html           # Original HTML (kept for reference)
```

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Build for production:**
   ```bash
   npm run build
   ```
   Output will be in the `dist` folder

## Key Changes from HTML

### 1. **React Hooks**
   - State management using `useState` for theme
   - Side effects using `useEffect` for Intersection Observer and localStorage

### 2. **JSX Syntax**
   - HTML classes become `className`
   - All event handlers use camelCase (e.g., `onClick`, `onChange`)
   - Inline styles use JavaScript objects

### 3. **Theme Toggle**
   - Theme state managed by React
   - Persists to localStorage
   - Updates `data-theme` attribute on HTML element

### 4. **Intersection Observer**
   - Used for scroll animations on project cards, skills, stats, and contact rows
   - Cleanup function added to prevent memory leaks

## Features Preserved

✅ Dark/Light theme toggle with localStorage persistence
✅ Smooth scroll behavior
✅ Intersection Observer for scroll animations
✅ Responsive design (mobile-first approach)
✅ All original styling and animations
✅ Semantic HTML structure
✅ Accessibility attributes (aria-label, aria-hidden)

## Customization

- **Colors**: Edit CSS variables in `App.css` `:root` selector
- **Content**: Update text and data directly in `App.jsx`
- **Fonts**: Already imported from Google Fonts in `App.css`
- **Projects**: Add/edit project cards in the projects section

## Performance Tips

- CSS is scoped to components
- Intersection Observer properly cleaned up
- Lazy evaluation of theme on mount
- No unnecessary re-renders with proper dependency arrays

## Browser Support

- All modern browsers (Chrome, Firefox, Safari, Edge)
- IE11 not supported (can be added with polyfills if needed)

## Next Steps

1. Replace placeholder contact information with actual links
2. Add more project cards as needed
3. Connect portfolio links to actual projects
4. Deploy to your hosting service (Vercel, Netlify, etc.)

---

Built with React + Vite + CSS3
