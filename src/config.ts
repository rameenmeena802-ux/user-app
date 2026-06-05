export interface SiteConfig {
  language: string
  siteTitle: string
  siteDescription: string
}

export interface NavigationLink {
  label: string
  target: string
}

export interface NavigationConfig {
  brandName: string
  links: NavigationLink[]
}

export interface HeroConfig {
  videoPath: string
  eyebrow: string
  titleLine: string
  titleEmphasis: string
  subtitleLine1: string
  subtitleLine2: string
  ctaText: string
  ctaTargetId: string
}

export interface ManifestoConfig {
  sectionLabel: string
  text: string
}

export interface AnatomyPillar {
  label: string
  title: string
  body: string
}

export interface AnatomyConfig {
  sectionLabel: string
  title: string
  pillars: AnatomyPillar[]
}

export interface TierConfig {
  name: string
  price: string
  frequency: string
  journeys: string
  image: string
  description: string
  amenities: string[]
  ctaText: string
  ctaHref: string
}

export interface TiersConfig {
  sectionLabel: string
  title: string
  tiers: TierConfig[]
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterColumn {
  heading: string
  links: FooterLink[]
}

export interface FooterConfig {
  ageGateText: string
  brandName: string
  brandTaglineLines: string[]
  columns: FooterColumn[]
  copyright: string
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "UserHub | React Multi-Page App",
  siteDescription: "A professional React multi-page application featuring React Router, JSONPlaceholder API integration, user management, and modern animations.",
}

export const navigationConfig: NavigationConfig = {
  brandName: "UserHub",
  links: [
    { label: "Home", target: "/" },
    { label: "Users", target: "/users" },
    { label: "About", target: "/about" },
  ],
}

export const heroConfig: HeroConfig = {
  videoPath: "videos/hero.mp4",
  eyebrow: "React Project - Group 2",
  titleLine: "Multi-Page React",
  titleEmphasis: "Application",
  subtitleLine1: "Built with React Router, JSONPlaceholder API,",
  subtitleLine2: "Framer Motion animations & modern UI.",
  ctaText: "Explore Users",
  ctaTargetId: "/users",
}

export const manifestoConfig: ManifestoConfig = {
  sectionLabel: "Project Overview",
  text: "This project demonstrates a complete multi-page React application with four core topics: building a structured React app, implementing React Router for seamless navigation, fetching and displaying real user data from JSONPlaceholder API, and creating dynamic User List and User Detail pages with loading states and error handling.",
}

export const anatomyConfig: AnatomyConfig = {
  sectionLabel: "Core Features",
  title: "Four Key Topics Covered",
  pillars: [
    {
      label: "TOPIC 01",
      title: "Multi-Page Structure",
      body: "The application is organized with a clear folder structure featuring separate pages, components, hooks, and utilities. Each page is a self-contained module with its own logic and styling, demonstrating best practices for scalable React architecture.",
    },
    {
      label: "TOPIC 02",
      title: "React Router Navigation",
      body: "Seamless client-side routing enables navigation between Home, Users List, User Details, and About pages without page refreshes. The navigation bar adapts to the current route and provides smooth transitions using Framer Motion animations.",
    },
    {
      label: "TOPIC 03",
      title: "JSONPlaceholder API",
      body: "Real user data is fetched asynchronously from the JSONPlaceholder REST API. The application handles loading states, error boundaries, and displays comprehensive user information including names, emails, addresses, phone numbers, and company details.",
    },
    {
      label: "TOPIC 04",
      title: "User List & Detail Pages",
      body: "The Users page displays a searchable grid of all users with avatars and key information. Clicking any user navigates to a detailed profile page showing complete information with animated entrance effects and responsive design.",
    },
  ],
}

export const tiersConfig: TiersConfig = {
  sectionLabel: "Technology Stack",
  title: "Built With Modern Tools",
  tiers: [
    {
      name: "React 19",
      price: "UI",
      frequency: "Library",
      journeys: "Component-based architecture",
      image: "images/tier-01.jpg",
      description: "The foundation of the application built with React 19, featuring functional components, custom hooks, and modern patterns for state management and side effects.",
      amenities: [
        "Functional Components",
        "Custom Hooks",
        "useEffect & useState",
        "Component Composition",
        "Props & Context",
      ],
      ctaText: "Learn More",
      ctaHref: "#",
    },
    {
      name: "TypeScript",
      price: "TS",
      frequency: "Language",
      journeys: "Type-safe development",
      image: "images/tier-02.jpg",
      description: "Full TypeScript integration provides static type checking, intelligent autocomplete, and robust error catching during development for a professional codebase.",
      amenities: [
        "Static Type Checking",
        "Interface Definitions",
        "Type Inference",
        "IDE Autocomplete",
        "Compile-time Errors",
      ],
      ctaText: "Learn More",
      ctaHref: "#",
    },
    {
      name: "Tailwind + Motion",
      price: "UX",
      frequency: "Styling",
      journeys: "Beautiful animations",
      image: "images/tier-03.jpg",
      description: "Styled with Tailwind CSS utility classes and brought to life with Framer Motion animations including page transitions, scroll reveals, and interactive hover effects.",
      amenities: [
        "Utility-first CSS",
        "Responsive Design",
        "Framer Motion",
        "Scroll Animations",
        "Page Transitions",
      ],
      ctaText: "Learn More",
      ctaHref: "#",
    },
  ],
}

export const footerConfig: FooterConfig = {
  ageGateText: "A React learning project demonstrating modern web development patterns.",
  brandName: "UserHub",
  brandTaglineLines: [
    "React Multi-Page App",
    "Group 2 Project",
  ],
  columns: [
    {
      heading: "Navigation",
      links: [
        { label: "Home", href: "/" },
        { label: "Users", href: "/users" },
        { label: "About", href: "/about" },
      ],
    },
    {
      heading: "Topics",
      links: [
        { label: "App Structure", href: "#anatomy" },
        { label: "React Router", href: "#anatomy" },
        { label: "JSONPlaceholder API", href: "#anatomy" },
        { label: "User Pages", href: "#anatomy" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "React Docs", href: "https://react.dev" },
        { label: "React Router", href: "https://reactrouter.com" },
        { label: "JSONPlaceholder", href: "https://jsonplaceholder.typicode.com" },
      ],
    },
  ],
  copyright: "2026 UserHub Project. Built for educational purposes.",
}
