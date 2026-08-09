# Premium Developer Portfolio

A stunning, cinematic developer portfolio built with cutting-edge technologies and premium animations. This is a production-ready, award-winning portfolio site featuring smooth scrolling, 3D elements, and interactive animations.

## ✨ Features

- **3D Hero Section** - Animated geometric background using Three.js with mouse-tracking
- **Smooth Scrolling** - Lenis for buttery-smooth scroll experience
- **Advanced Animations** - Framer Motion and GSAP for cinematic transitions
- **Dark Premium Theme** - Gradient accents and glassmorphism effects
- **Fully Responsive** - Mobile-first design for all devices
- **SEO Optimized** - Built-in metadata and OpenGraph tags
- **High Performance** - Optimized bundle size and lazy loading
- **Accessibility** - WCAG compliant with semantic HTML

## 🛠️ Tech Stack

### Core Framework

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS (with @tailwindcss/postcss)
- **Radix UI** - Accessible component primitives

### Animations & 3D

- **Framer Motion** - Declarative motion library
- **GSAP** - Professional animation library
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **Lenis** - Smooth scroll library

### UI & Icons

- **Lucide React** - Beautiful icon library
- **Google Fonts** - Premium typography (Playfair Display, Space Mono)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with SEO metadata
│   ├── page.tsx           # Main portfolio page with Lenis
│   └── globals.css        # Global styles, animations, theme
├── components/             # Reusable components
│   └── Navbar.tsx         # Responsive navigation bar
├── sections/               # Major page sections
│   ├── Hero.tsx           # 3D hero section with typing animation
│   ├── About.tsx          # About section with animated stats
│   ├── Skills.tsx         # Skills showcase with tech grid
│   ├── Projects.tsx       # Featured projects gallery
│   ├── Experience.tsx     # Animated timeline
│   ├── Contact.tsx        # Contact form with validation
│   └── Footer.tsx         # Footer with social links
├── hooks/                  # Custom React hooks
│   └── useScrollAnimations.ts # GSAP scroll triggers, reveal animations
├── lib/                    # Utility functions
│   └── utils.ts           # Class name utilities
├── styles/                 # Additional styles directory
└── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The dev server will start at [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

```bash
# Development
npm run dev              # Start development server

# Production
npm run build            # Build for production
npm run start            # Start production server

# Quality
npm run lint             # Run ESLint
```

## 🎨 Customization Guide

### Update Your Information

**Hero Section** - `src/sections/Hero.tsx`

```tsx
const roles = ["Your Role 1", "Your Role 2", "Your Role 3"];
```

**About Section** - `src/sections/About.tsx`

- Update bio text
- Modify statistics (years, projects, etc.)
- Change skills in competencies grid

**Skills Section** - `src/sections/Skills.tsx`

- Add/remove skill categories
- Update technology list

**Projects Section** - `src/sections/Projects.tsx`

- Add your portfolio projects
- Update project descriptions and links
- Replace emoji placeholders with real images

**Experience Section** - `src/sections/Experience.tsx`

- Add your work experience
- Update company names, positions, dates
- Update achievements and technologies

**Contact Section** - `src/sections/Contact.tsx`

- Update email address
- Configure form submission (currently simulated)

**Footer** - `src/sections/Footer.tsx`

- Update social media links
- Modify copyright year (auto-updates)

### Customize Colors & Theme

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --background: #000000;
  --foreground: #ffffff;
  --primary: #3b82f6;
  --primary-dark: #1e3a8a;
  --secondary: #8b5cf6;
  --accent: #06b6d4;
  --muted: #6b7280;
  --border: #1f2937;
}
```

### Add Images

1. Place images in `public/` folder
2. Import in components:

```tsx
import Image from "next/image";

<Image
  src="/projects/my-project.jpg"
  alt="Project description"
  width={500}
  height={300}
/>;
```

### Update SEO Metadata

Edit `src/app/layout.tsx`:

```ts
export const metadata: Metadata = {
  title: "Your Name | Full Stack Developer",
  description: "Your professional description",
  keywords: ["react", "next.js", "developer"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name | Portfolio",
    description: "Your description",
  },
};
```

## 🎬 Animation Features

### Hero Section

- **Typing Effect**: Automatic role cycling animation
- **3D Background**: Rotating geometric shapes with mouse tracking
- **Staggered Text**: Sequential reveal animations
- **Scroll Indicator**: Animated chevron animation
- **Scroll Reveal**: Text fade-in on scroll with GSAP

### About Section

- **Animated Stats**: Number counter animations up to values
- **Image Border**: Gradient animated border
- **List Reveals**: Staggered skill list animations

### Skills Section

- **Card Hover**: Lift effect with glow shadow
- **Icon Animation**: Scale on icon hover
- **Stagger Grid**: Cascading reveal animation

### Projects Section

- **Card Hover**: Elevation and glow effect
- **Image Zoom**: Smooth image scale on hover
- **Parallax**: Optional parallax scroll effect
- **Featured Projects**: Large featured card layout

### Experience Section

- **Timeline Line**: Animated growing line as you scroll
- **Timeline Dots**: Animated dot expansion on scroll
- **Card Reveal**: Slide-in animation from sides
- **Staggered Reveal**: Achievement items animate in sequence

### Contact Section

- **Form Animation**: Input focus glow effect
- **Submit Animation**: Button ripple and scale effect
- **Success State**: Animated success checkmark

## ⚙️ Configuration

### Next.js Configuration

- React Compiler enabled for optimizations
- Turbopack ready for fast builds
- App Router for modern routing

### Tailwind CSS

Uses new `@tailwindcss/postcss` plugin for CSS generation

### TypeScript

Strict mode enabled for type safety

## 📊 Performance Optimization

- **Code Splitting**: Automatic by Next.js
- **Image Optimization**: `next/image` component
- **CSS Optimization**: Tailwind CSS purging
- **Animation Performance**: GPU-accelerated with transform/opacity
- **Lazy Loading**: Sections load on scroll
- **Bundle Size**: Optimized with tree-shaking

## ♿ Accessibility Features

- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: Interactive elements labeled
- **Keyboard Navigation**: Full keyboard support
- **Color Contrast**: WCAG AA compliant
- **Focus Indicators**: Visible focus states
- **Screen Reader**: Friendly markup structure

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Vercel automatically optimizes Next.js projects.

### Deploy to Other Platforms

#### Netlify

```bash
npm run build
# Deploy the .next folder
```

#### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "run", "start"]
```

#### AWS Amplify

- Connect GitHub repository
- Select Next.js framework
- Configure build settings

## 🔧 Troubleshooting

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next node_modules
npm install
npm run build
```

### Animation Issues

- Check browser console for errors
- Ensure GPU acceleration is enabled
- Test in Chrome/Firefox for best performance

### 3D Not Rendering

- Check WebGL support: [WebGL Report](https://webglreport.com/)
- Ensure Three.js is installed correctly
- Try disabling hardware acceleration

### Styling Issues

- Ensure Tailwind CSS is building correctly
- Check postcss.config.mjs is proper
- Verify globals.css is imported

## 📚 Resources & Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP Docs](https://greensock.com/docs/)
- [Three.js Docs](https://threejs.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Lenis Documentation](https://lenis.darkroom.engineering/)

## 💡 Best Practices

1. **Performance Testing**: Use Lighthouse for audits
2. **Mobile Testing**: Test on real devices
3. **Animation Smoothness**: Aim for 60fps
4. **SEO**: Update metadata for each page
5. **Accessibility**: Test with screen readers
6. **Code Quality**: Use ESLint regularly
7. **Responsive Design**: Test at multiple breakpoints

## 🤝 Contributing

Feel free to fork and customize this portfolio for your own use!

## 📄 License

MIT License - feel free to use for personal or commercial projects.

---

### Next Steps

1. Update all personal information
2. Add your project images
3. Customize colors to match your brand
4. Deploy to your hosting platform
5. Update social media links
6. Add Google Analytics (optional)

Built with ❤️ for developers who want to make an impression.
