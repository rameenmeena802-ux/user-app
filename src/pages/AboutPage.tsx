import { motion } from 'framer-motion';
import { Code, Route, Database, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const topics = [
  {
    icon: Code,
    label: 'TOPIC 01',
    title: 'React Application Structure',
    description:
      'The project is organized with a professional folder structure featuring separate directories for pages, components, hooks, effects, and utilities. Each page is a self-contained module demonstrating scalable React architecture patterns with TypeScript for type safety.',
    features: [
      'Modular page components',
      'Reusable UI sections',
      'Custom hooks for logic',
      'TypeScript interfaces',
      'Clean code organization',
    ],
  },
  {
    icon: Route,
    label: 'TOPIC 02',
    title: 'React Router Navigation',
    description:
      'Client-side routing is implemented using React Router v7 with BrowserRouter. The app features seamless navigation between Home, Users, User Details, and About pages with animated page transitions powered by Framer Motion.',
    features: [
      'BrowserRouter setup',
      'Route definitions',
      'Navigation with Link',
      'Dynamic route params',
      'Page transition animations',
    ],
  },
  {
    icon: Database,
    label: 'TOPIC 03',
    title: 'JSONPlaceholder API Integration',
    description:
      'Real user data is fetched asynchronously from the JSONPlaceholder REST API using native fetch. The application demonstrates proper async/await patterns, loading states, error handling, and responsive UI updates.',
    features: [
      'Async data fetching',
      'Loading state handling',
      'Error state management',
      'Search & filtering',
      'Responsive data display',
    ],
  },
  {
    icon: Users,
    label: 'TOPIC 04',
    title: 'User List & Detail Pages',
    description:
      'A complete user management interface featuring a searchable grid of all users and a detailed profile page for each user. The list view shows key information while the detail page displays comprehensive user data.',
    features: [
      'User grid with search',
      'Detailed profile view',
      'Navigation between views',
      'Animated card interactions',
      'Comprehensive user info',
    ],
  },
];

export default function AboutPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{ paddingTop: '120px', minHeight: '100vh', background: '#fcfaee' }}
    >
      {/* Hero Section */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px 60px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}
        >
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              color: '#938977',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            Group 2 - React Project
          </p>
          <h1
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 400,
              color: '#180c04',
              lineHeight: 1.15,
              marginBottom: '20px',
            }}
          >
            Project Overview
          </h1>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '14px',
              color: '#696969',
              lineHeight: 1.7,
              marginBottom: '32px',
            }}
          >
            A complete multi-page React application demonstrating modern web development patterns 
            including routing, API integration, and professional UI design with animations.
          </p>
          <Link
            to="/users"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '12px',
              fontWeight: 600,
              color: '#fcfaee',
              background: '#180c04',
              borderRadius: '2px',
              textDecoration: 'none',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              transition: 'background 0.3s ease, transform 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLAnchorElement).style.background = '#c9a96e';
              (e.target as HTMLAnchorElement).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLAnchorElement).style.background = '#180c04';
              (e.target as HTMLAnchorElement).style.transform = 'translateY(0)';
            }}
          >
            View Live Demo
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </section>

      {/* Topics Section */}
      <section
        id="topics"
        style={{
          background: '#180c04',
          padding: '80px 0',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                color: '#938977',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Four Key Topics
            </p>
            <h2
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: 400,
                color: '#fcfaee',
                lineHeight: 1.2,
              }}
            >
              What This Project Covers
            </h2>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {topics.map((topic, index) => (
              <motion.div
                key={topic.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                style={{
                  padding: '32px',
                  background: 'rgba(252, 250, 238, 0.04)',
                  borderRadius: '2px',
                  border: '1px solid rgba(252, 250, 238, 0.08)',
                  transition: 'transform 0.3s ease, border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201, 169, 110, 0.3)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(252, 250, 238, 0.08)';
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(201, 169, 110, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                  }}
                >
                  <topic.icon size={22} style={{ color: '#c9a96e' }} />
                </div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    fontWeight: 600,
                    color: '#c9a96e',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  {topic.label}
                </p>
                <h3
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: '22px',
                    fontWeight: 500,
                    color: '#fcfaee',
                    marginBottom: '12px',
                    lineHeight: 1.3,
                  }}
                >
                  {topic.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '12px',
                    color: 'rgba(252, 250, 238, 0.6)',
                    lineHeight: 1.7,
                    marginBottom: '20px',
                  }}
                >
                  {topic.description}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {topic.features.map((feature) => (
                    <div
                      key={feature}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <CheckCircle size={12} style={{ color: '#c9a96e', flexShrink: 0 }} />
                      <span
                        style={{
                          fontFamily: 'Inter, system-ui, sans-serif',
                          fontSize: '11px',
                          color: 'rgba(252, 250, 238, 0.5)',
                        }}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 40px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              color: '#938977',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            Built With
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 400,
              color: '#180c04',
              lineHeight: 1.2,
            }}
          >
            Technology Stack
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          {[
            'React 19',
            'TypeScript',
            'Vite',
            'Tailwind CSS',
            'React Router',
            'Framer Motion',
            'GSAP',
            'shadcn/ui',
            'Lucide Icons',
            'JSONPlaceholder API',
          ].map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              style={{
                padding: '12px 24px',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '12px',
                fontWeight: 500,
                color: '#180c04',
                background: '#f0ece0',
                borderRadius: '2px',
                border: '1px solid rgba(24, 12, 4, 0.08)',
              }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </section>

      {/* Deployment Section */}
      <section
        style={{
          background: '#f0ece0',
          padding: '80px 0',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                color: '#938977',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Ready to Deploy
            </p>
            <h2
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: 400,
                color: '#180c04',
                lineHeight: 1.2,
                marginBottom: '16px',
              }}
            >
              Deploy to Vercel or Netlify
            </h2>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '14px',
                color: '#696969',
                lineHeight: 1.7,
                maxWidth: '600px',
                margin: '0 auto 32px',
              }}
            >
              This project is configured for easy deployment. Build the project and upload the 
              dist folder to Vercel, Netlify, or GitHub Pages to go live.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                to="/users"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#fcfaee',
                  background: '#180c04',
                  borderRadius: '2px',
                  textDecoration: 'none',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  transition: 'background 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLAnchorElement).style.background = '#c9a96e';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLAnchorElement).style.background = '#180c04';
                }}
              >
                Try the App
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.main>
  );
}
