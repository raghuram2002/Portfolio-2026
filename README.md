# Modern Developer Portfolio

A high-performance, modern portfolio website built with React.js, Tailwind CSS, and Framer Motion. Features a clean, professional design with dark/light mode support, smooth animations, and full responsiveness.

## Features

- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Powered by Framer Motion for elegant transitions
- **SEO Optimized**: Comprehensive meta tags for better search engine visibility
- **Modern Design**: Clean, professional UI with gradient accents
- **Performance**: Fast loading and optimized build

## Sections

1. **Hero** - Introduction with name, role, and call-to-action buttons
2. **About** - Professional introduction and key highlights
3. **Skills** - Technical skills with progress indicators
4. **Projects** - Featured projects with hover effects and links
5. **Experience** - Professional journey timeline
6. **Contact** - Contact form with social links
7. **Footer** - Copyright and social icons

## Tech Stack

- React.js 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React (icons)

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Navbar.jsx
│   └── Footer.jsx
├── sections/        # Page sections
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   └── Contact.jsx
├── context/         # React context
│   └── ThemeContext.jsx
├── App.jsx          # Main app component
└── index.css        # Global styles
```

## Customization

### Update Personal Information

1. **Name & Role**: Edit `src/sections/Hero.jsx`
2. **About Content**: Edit `src/sections/About.jsx`
3. **Skills**: Update skill categories in `src/sections/Skills.jsx`
4. **Projects**: Add/modify projects in `src/sections/Projects.jsx`
5. **Experience**: Update timeline in `src/sections/Experience.jsx`
6. **Contact Info**: Edit contact details in `src/sections/Contact.jsx`
7. **Social Links**: Update links in `src/sections/Hero.jsx` and `src/components/Footer.jsx`

### SEO Meta Tags

Update `index.html` to customize:
- Page title
- Meta description
- OpenGraph tags
- Twitter cards

## Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` directory, ready for deployment.

## License

MIT License - Feel free to use this template for your own portfolio!
