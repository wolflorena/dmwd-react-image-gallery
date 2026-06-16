# Interactive Image Gallery

A responsive image gallery built with **React 18**, **Vite**, and **CSS3** animations.

## Features

- Responsive CSS Grid layout (auto-adjusts columns by screen size)
- Category-based image filtering (All, Nature, Architecture, People)
- CSS3 transitions and keyframe animations (hover effects, fade-in on load)
- Lightbox modal rendered via React Portal with keyboard navigation (Arrow keys, Escape)
- Lazy loading images via the Intersection Observer API
- Accessible controls with ARIA attributes (aria-label, aria-pressed, role)

## Tech Stack

| Technology | Version |
| ---------- | ------- |
| Node.js    | ≥ 18.0  |
| React      | 18.x    |
| Vite       | 5.x     |
| CSS3       | —       |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── Gallery.jsx / Gallery.css
│   ├── ImageCard.jsx / ImageCard.css
│   ├── FilterBar.jsx / FilterBar.css
│   └── Lightbox.jsx / Lightbox.css
├── data/
│   └── images.js
├── App.jsx / App.css
├── index.css
└── main.jsx
```

## License

This project was created as a laboratory tutorial for the Digital Media and Web Development Technologies (DMWDT) course.
