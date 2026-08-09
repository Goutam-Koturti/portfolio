# Advanced Features & Tips

This guide covers advanced customizations and optimization techniques for your portfolio.

## 🎬 Advanced Animation Patterns

### 1. Custom GSAP Timelines

Create reusable animation sequences:

```typescript
// hooks/useGsapTimeline.ts
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useGsapTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline();

    tl.to(".element-1", { opacity: 1, y: 0 }, 0)
      .to(".element-2", { opacity: 1, y: 0 }, "-=0.3")
      .to(".element-3", { opacity: 1, y: 0 }, "-=0.3");

    return () => tl.kill();
  }, []);

  return containerRef;
}
```

### 2. Parallax Scroll Effects

```typescript
// In project cards
useEffect(() => {
  const handleScroll = () => {
    const offset = window.scrollY;
    if (imageRef.current) {
      imageRef.current.style.transform = `translateY(${offset * 0.5}px)`;
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);
```

### 3. Text Reveal Animations

```typescript
// components/TextReveal.tsx
const words = text.split(' ')

{words.map((word, i) => (
  <motion.span
    key={i}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.1 }}
  >
    {word}{' '}
  </motion.span>
))}
```

### 4. Stagger Container

```typescript
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
}

<motion.div variants={container} initial="hidden" animate="show">
  {items.map((item) => (
    <motion.div key={item.id} variants={item} />
  ))}
</motion.div>
```

## 🎨 Advanced Styling

### 1. Gradient Text with Animation

```css
.animated-gradient {
  background: linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6);
  background-size: 200% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: slide 8s linear infinite;
}

@keyframes slide {
  0% {
    background-position: 0%;
  }
  100% {
    background-position: 200%;
  }
}
```

### 2. Glassmorphism Cards

```tsx
className = "backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl";
```

### 3. Dynamic Shadow

```tsx
<motion.div
  className="shadow-lg"
  initial={{ boxShadow: "0 0 0px rgba(59, 130, 246, 0)" }}
  whileHover={{ boxShadow: "0 0 40px rgba(59, 130, 246, 0.5)" }}
/>
```

## 🔧 Performance Optimization

### 1. Code Splitting with Dynamic Import

```typescript
import dynamic from 'next/dynamic'

const HeroSection = dynamic(() => import('@/sections/Hero'), {
  loading: () => <LoadingSpinner />,
})
```

### 2. Lazy Loading Images

```tsx
import Image from "next/image";

<Image
  src="/project.jpg"
  alt="Project"
  loading="lazy"
  placeholder="blur"
  blurDataURL="data:image/..."
/>;
```

### 3. Optimize Three.js Scene

```typescript
// Reduce geometry complexity
const geometry = new THREE.IcosahedronGeometry(2, 2); // Reduce segments

// Use BufferGeometry for better performance
// Dispose of unused geometries
useEffect(() => {
  return () => {
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}, []);
```

### 4. CSS Animation vs JavaScript

Use CSS for simple animations:

```css
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.floating {
  animation: float 3s ease-in-out infinite;
}
```

## 📱 Mobile Optimization

### 1. Touch Gesture Support

```typescript
import { useSwipeable } from 'react-swipeable'

const handlers = useSwipeable({
  onSwipedLeft: () => nextSlide(),
  onSwipedRight: () => prevSlide(),
})

<div {...handlers}>{content}</div>
```

### 2. Reduce Motion on Mobile

```typescript
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

// Disable complex animations on mobile
useMemo(
  () => ({
    duration: isMobile ? 0 : 0.8,
  }),
  [isMobile],
);
```

### 3. Optimized Mobile Navigation

```tsx
// Hide nav links on mobile, show hamburger
className = "hidden md:flex";
```

## 🔐 Security Best Practices

### 1. Protect Sensitive Info

```typescript
// Don't commit sensitive data
// Use environment variables
const apiKey = process.env.NEXT_PUBLIC_API_KEY;
```

### 2. Input Validation

```typescript
const validateEmail = (email: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Use in form validation
if (!validateEmail(formData.email)) {
  setError("Invalid email");
}
```

### 3. Sanitize User Input

```typescript
import DOMPurify from "dompurify";

const safeHTML = DOMPurify.sanitize(userInput);
```

## 🚀 Advanced Deployment

### 1. Environment-Based Configuration

```typescript
// lib/config.ts
export const config = {
  isDev: process.env.NODE_ENV === "development",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  analyticsId: process.env.NEXT_PUBLIC_ANALYTICS_ID,
};
```

### 2. Custom Headers in next.config.ts

```typescript
const nextConfig = {
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
      ],
    },
  ],
};
```

### 3. Optimize Build Output

```bash
# Analyze bundle size
npm install --save-dev @next/bundle-analyzer

# In next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

# Run analysis
ANALYZE=true npm run build
```

## 📊 Analytics Integration

### 1. Google Analytics

```typescript
// lib/gtag.ts
export const pageview = (url: string) => {
  window.gtag?.("config", "G-XXXXXXX", {
    page_path: url,
  });
};
```

### 2. Track Events

```typescript
const trackEvent = (action: string, category: string) => {
  window.gtag?.('event', action, {
    event_category: category,
  })
}

// Usage
<button onClick={() => trackEvent('click', 'cta-button')}>
  Click Me
</button>
```

### 3. Hotjar Integration

```typescript
// Add to layout
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.hj=window.hj||function(){...};
    `,
  }}
/>
```

## 🎯 SEO Advanced Tips

### 1. Dynamic Open Graph Images

```typescript
export function generateOpenGraphImage() {
  // Generate dynamic OG images for social sharing
}
```

### 2. Sitemap Generation

```typescript
// public/sitemap.xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yoursite.com</loc>
    <lastmod>2024-01-01</lastmod>
  </url>
</urlset>
```

### 3. Schema Markup

```typescript
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Your Name",
  url: "https://yoursite.com",
  sameAs: [
    "https://linkedin.com/in/yourprofile",
    "https://github.com/yourprofile",
  ],
};
```

## 🧪 Testing

### 1. Unit Testing with Vitest

```typescript
// components/__tests__/Navbar.test.tsx
import { render, screen } from '@testing-library/react'
import { Navbar } from '@/components/Navbar'

describe('Navbar', () => {
  it('renders navigation links', () => {
    render(<Navbar />)
    expect(screen.getByText('Home')).toBeInTheDocument()
  })
})
```

### 2. E2E Testing with Playwright

```typescript
// e2e/hero.spec.ts
import { test, expect } from "@playwright/test";

test("hero section displays correctly", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
});
```

## 🎪 Advanced 3D Techniques

### 1. Multiple Objects

```typescript
export function Scene() {
  return (
    <>
      <RotatingCube />
      <FloatingParticles />
      <AnimatedSphere />
    </>
  )
}
```

### 2. Interactive 3D

```typescript
const handleClick = (event) => {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(scene.children);

  if (intersects.length > 0) {
    intersects[0].object.rotation.z += 0.1;
  }
};

canvas.addEventListener("click", handleClick);
```

### 3. Post-Processing Effects

```typescript
import { EffectComposer, Bloom } from '@react-three/postprocessing'

<EffectComposer>
  <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} />
</EffectComposer>
```

## 🌙 Dark Mode Implementation

### 1. Next.js 14 Built-in

```typescript
// Already dark-only in globals.css
// To add toggle in future:

const [isDark, setIsDark] = useState(true)

<button onClick={() => setIsDark(!isDark)}>
  Toggle Theme
</button>
```

## 📦 Useful Dependencies

### Add to Package

```bash
# Email validation
npm install react-hook-form

# Form handling
npm install zod

# Smooth scroll
npm install smooth-scroll-into-view-if-needed

# Dark mode (future)
npm install next-themes

# Animations (advanced)
npm install react-spring

# Code highlighting
npm install react-syntax-highlighter
```

## 🛠️ Debugging Tips

### 1. React DevTools

Install extension for Chrome/Firefox to inspect components in real-time.

### 2. GSAP Timeline Inspector

```typescript
gsap.globalTimeline.timeScale(0.1); // Slow down animations
gsap.globalTimeline.timeScale(1); // Reset speed
```

### 3. Three.js Inspector

```typescript
// In browser console with three.js script
THREE.inspect([object]); // Inspect Three.js objects
```

### 4. Console Logging for Animation

```typescript
useEffect(() => {
  console.log("Animation triggered at:", new Date().toLocaleTimeString());
}, []);
```

## 📝 Best Practices Summary

- ✅ Use `transform` and `opacity` for animations (GPU accelerated)
- ✅ Lazy load heavy components with `dynamic` import
- ✅ Use `Image` component for all images
- ✅ Implement error boundaries for 3D scenes
- ✅ Test on actual devices, not just desktop
- ✅ Monitor Core Web Vitals with Lighthouse
- ✅ Use environment variables for sensitive data
- ✅ Implement proper error handling
- ✅ Add logging for debugging
- ✅ Keep animations under 600ms for UI feedback

## 🔗 Advanced Resources

- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Three.js Performance](https://threejs.org/docs/#manual/en/introduction/How-to-dispose-of-objects)
- [Next.js Optimization](https://nextjs.org/docs/app/building-your-application/optimizing)
- [Framer Motion Advanced](https://www.framer.com/motion/)
- [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)

---

Ready to explore more? Check the source code directly for implementation details!
