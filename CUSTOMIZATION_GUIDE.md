# Portfolio Customization Guide

## Quick Start Customization

Follow this guide to personalize your portfolio in minutes.

## 1. Update Basic Info

### SEO & Metadata

**File**: `src/app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: "YOUR_NAME | Some Profession",
  description: "Brief description about yourself",
  keywords: ["your", "keywords", "here"],
  authors: [{ name: "YOUR_NAME" }],
};
```

### Social Links

**Files**: `src/sections/Contact.tsx` and `src/sections/Footer.tsx`

Update the social links array:

```typescript
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/YOUR_GITHUB",
  },
  // ... more links
];
```

## 2. Customize Hero Section

**File**: `src/sections/Hero.tsx`

### Change Roles

```typescript
<TypingAnimation roles={['Frontend Developer', 'React Expert', 'UI Designer']} />
```

### Update Hero Text

```typescript
<h1>Your Name</h1>
<p>Your professional tagline</p>
```

### Adjust 3D Background Colors

```typescript
// Change icosahedron color
color = "#YOUR_COLOR";
emissive = "#EMISSIVE_COLOR";
```

## 3. Update About Section

**File**: `src/sections/About.tsx`

### Change Stats

```typescript
const stats: Stat[] = [
  { label: "Years Experience", value: "10", suffix: "+" },
  { label: "Projects Completed", value: "100", suffix: "+" },
  // ... more stats
];
```

### Update Bio Text

Find and replace text in the section.

### Add Profile Image

Replace emoji with actual image:

```tsx
<Image src="/profile.jpg" alt="Profile" fill className="object-cover" />
```

## 4. Customize Skills Section

**File**: `src/sections/Skills.tsx`

### Modify Skill Categories

```typescript
const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    icon: <Code2 size={32} />,
    skills: ['Your', 'Skills', 'Here'],
    color: 'from-blue-500 to-blue-600',
  },
  // ... more categories
]
```

### Change Category Colors

Update the `color` property with tailwind gradients:

- `from-blue-500 to-blue-600`
- `from-purple-500 to-pink-600`
- `from-pink-500 to-rose-600`
- Custom colors in globals.css

## 5. Add Your Projects

**File**: `src/sections/Projects.tsx`

### Project Template

```typescript
{
  id: 1,
  title: 'Project Name',
  description: 'Brief description',
  image: '🎨', // Replace with actual image path
  technologies: ['React', 'Next.js'],
  githubUrl: 'https://github.com/your/repo',
  liveUrl: 'https://project-url.com',
  featured: true, // Shows in larger card
}
```

### Add Real Images

```tsx
import Image from "next/image";

<Image
  src="/projects/my-project.jpg"
  alt="Project Name"
  width={600}
  height={400}
  className="w-full h-full object-cover"
/>;
```

## 6. Update Experience Timeline

**File**: `src/sections/Experience.tsx`

### Add Experience Entry

```typescript
{
  id: 1,
  company: 'Company Name',
  position: 'Job Title',
  period: '2023 - Present',
  description: 'What you did',
  achievements: [
    'Achievement 1',
    'Achievement 2',
  ],
  technologies: ['Tech1', 'Tech2'],
}
```

## 7. Customize Contact Form

**File**: `src/sections/Contact.tsx`

### Update Contact Methods

```typescript
const contactMethods = [
  {
    icon: <Mail size={32} />,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  // ... more methods
]
```

### Add Form Submission

Replace the `handleSubmit` function:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // Add your form submission logic
  // Could use nodemailer, EmailJS, etc.
};
```

## 8. Customize Theme Colors

**File**: `src/app/globals.css`

### Update CSS Variables

```css
:root {
  --background: #000000;
  --foreground: #ffffff;
  --primary: #3b82f6;
  --secondary: #8b5cf6;
  --accent: #06b6d4;
}
```

### Use Custom Colors in Tailwind

```tsx
className = "bg-[--primary] text-[--foreground]";
```

## 9. Modify Navigation

**File**: `src/components/Navbar.tsx`

### Add/Remove Nav Links

```typescript
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  // Add or remove links
];
```

## 10. Update Footer

**File**: `src/sections/Footer.tsx`

### Change Footer Text

```typescript
const currentYear = new Date().getFullYear()
<p>© {currentYear} Your Name. All rights reserved.</p>
```

### Update Footer Links

```typescript
{['About', 'Projects', 'Contact'].map(link => (
  <a href={`#${link.toLowerCase()}`}>
    {link}
  </a>
))}
```

## 11. Add Images & Assets

### Folder Structure

```
public/
├── projects/
│   ├── project-1.jpg
│   ├── project-2.jpg
├── profile.jpg
└── favicon.ico
```

### Using Images

```tsx
import Image from "next/image";

<Image
  src="/projects/project-1.jpg"
  alt="Project 1"
  width={500}
  height={300}
  priority // For above-the-fold images
/>;
```

## 12. Customize Fonts

**File**: `src/app/layout.tsx`

### Add New Fonts

```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({
  variable: "--font-your-font",
  subsets: ["latin"],
  weight: ["400", "700"],
});
```

Then in HTML:

```typescript
<html className={`${yourFont.variable}`}>
```

## 13. Animation Customization

### Hero Animation Timing

**File**: `src/sections/Hero.tsx`

```typescript
transition={{ duration: 0.8 }} // Increase for slower animation
```

### Scroll Reveal Speed

**File**: `src/hooks/useScrollAnimations.ts`

```typescript
duration: 0.8, // Change animation duration
```

### GSAP Timeline

**File**: `src/sections/Experience.tsx`

```typescript
transition={{ duration: 1 }} // Timeline animation speed
```

## 14. Responsive Design

### Customizing Breakpoints

Use Tailwind's responsive prefixes:

```tsx
<div className="md:grid-cols-2 lg:grid-cols-3">{/* Responsive layout */}</div>
```

### Mobile Optimizations

Ensure all animations perform well on mobile:

- Reduce animation duration on `prefers-reduced-motion`
- Test touch interactions

## 15. SEO Optimization

### Add Meta Tags

**File**: `src/app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: "Your Title | Profession",
  description: "Unique description with keywords",
  openGraph: {
    title: "Title for Social Sharing",
    description: "Description for social sharing",
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

### Add Structured Data (Optional)

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Your Name",
      jobTitle: "Developer",
      url: "https://yoursite.com",
    }),
  }}
/>
```

## 16. Add Google Analytics (Optional)

### Install Package

```bash
npm install @react-google-analytics/nextjs
```

### Add to Layout

```tsx
import GoogleAnalytics from "@react-google-analytics/nextjs";

export default function RootLayout({ children }) {
  return (
    <html>
      <GoogleAnalytics measurementId="G-XXXXXXX" />
      <body>{children}</body>
    </html>
  );
}
```

## 17. Performance Checklist

- ✅ Images are optimized and use `next/image`
- ✅ Fonts are imported from Google Fonts
- ✅ Animations use GPU-accelerated properties (transform, opacity)
- ✅ Heavy 3D scenes are lazy loaded
- ✅ Bundle size is checked with `npm run build`

## 18. Accessibility Checklist

- ✅ All images have alt text
- ✅ Links have visible focus states
- ✅ Color contrast is WCAG AA compliant
- ✅ Interactive elements are keyboard accessible
- ✅ Form inputs have labels

## Quick Color Palette Ideas

### Modern Blue

```css
--primary: #0099ff;
--secondary: #00d9ff;
--accent: #ff0080;
```

### Purple & Pink

```css
--primary: #7c3aed;
--secondary: #ec4899;
--accent: #06b6d4;
```

### Gradient Themes

```tsx
from-slate-900 via-purple-900 to-black
from-zinc-900 via-red-800 to-black
```

## Deployment Checklist

Before deploying:

1. Update all personal information
2. Add real project images
3. Customize colors to your brand
4. Test on mobile devices
5. Update social media links
6. Configure analytics
7. Test form submission
8. Update favicon in `public/`
9. Build and test locally: `npm run build && npm run start`
10. Deploy to Vercel/your hosting

---

For more help, check PORTFOLIO_README.md or the component files directly!
