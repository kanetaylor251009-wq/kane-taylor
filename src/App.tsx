import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Layers, 
  Database, 
  Zap, 
  Accessibility, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'strengths', 'approach'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tighter text-white capitalize">
            Website <span className="text-indigo-400">Development</span>
          </span>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['Home', 'Projects', 'Strengths', 'Approach'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition-colors duration-300 ${
                  activeSection === item.toLowerCase() ? 'text-indigo-400' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-16 space-y-32">
        {/* Hero Section */}
        <motion.section 
          id="home"
          className="min-h-[70vh] flex flex-col justify-center"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm mb-8 w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-300">Available for new opportunities</span>
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight text-white max-w-4xl leading-tight mb-6">
            Crafting digital experiences with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">precision & purpose.</span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mb-10">
            I am a full-stack web developer dedicated to building polished, high-performance web applications. I bridge the gap between pixel-perfect design and robust, scalable backend architecture.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex items-center space-x-6">
            <a href="#projects" className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors duration-200">
              View Work
            </a>
            <div className="flex space-x-4">
              <SocialLink icon={<Github size={22} />} href="#" />
              <SocialLink icon={<Linkedin size={22} />} href="#" />
              <SocialLink icon={<Mail size={22} />} href="#" />
            </div>
          </motion.div>
        </motion.section>

        {/* Best Projects Section */}
        <section id="projects" className="scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured Work</h2>
            <p className="text-gray-400 mb-12 max-w-2xl">A curated selection of my most recent and impactful projects, highlighting my ability to deliver end-to-end solutions.</p>
            
            <div className="space-y-16">
              <ProjectCard 
                title="E-Commerce AI Platform"
                description="A scalable e-commerce frontend integrated with an AI recommendation engine. Features a custom carts system, real-time inventory tracking, and seamless checkout flow."
                tech={['React', 'Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'Node.js']}
                impact="Increased average order value by 24% and improved page load times by 40%."
                image="https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              />
              <ProjectCard 
                title="FinTech Dashboard"
                description="A comprehensive analytics dashboard for financial advisors. Presents complex data through interactive, accessible charts and real-time data streams."
                tech={['Vue.js', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL']}
                impact="Adopted by 50+ financial firms, processing over 1M data points daily with <100ms latency."
                image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                reverse
              />
              <ProjectCard 
                title="Collaborative Workspace App"
                description="A real-time whiteboard and task management tool for remote teams. Implements conflict-free replicated data types (CRDTs) for seamless offline-first collaboration."
                tech={['React', 'WebSockets', 'Go', 'Redis', 'Docker']}
                impact="Reduces team meeting times by 15% through asynchronous planning features."
                image="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              />
            </div>
          </motion.div>
        </section>

        {/* Key Strengths */}
        <section id="strengths" className="scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Technical Strengths</h2>
            <p className="text-gray-400 mb-12 max-w-2xl">My core competencies across the modern web development stack.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StrengthCard 
                icon={<Layers className="text-indigo-400" size={32} />}
                title="Front-End Development"
                description="Crafting intuitive, responsive, and accessible user interfaces. I focus on component reusability, complex state management, and fluid animations."
                skills="React, Vue, TypeScript, Tailwind CSS, Framer Motion"
              />
              <StrengthCard 
                icon={<Database className="text-cyan-400" size={32} />}
                title="Back-End Logic"
                description="Building robust, secure API layers and business logic. I design relational and NoSQL databases optimized for specific query patterns."
                skills="Node.js, Python, PostgreSQL, MongoDB, GraphQL"
              />
              <StrengthCard 
                icon={<Code2 className="text-emerald-400" size={32} />}
                title="Full-Stack Capability"
                description="Connecting the dots from database schema to browser pixels. I handle deployment pipelines, CI/CD, and cloud infrastructure mapping."
                skills="Docker, AWS, Vercel, GitHub Actions, System Architecture"
              />
            </div>
          </motion.div>
        </section>

        {/* Approach */}
        <section id="approach" className="scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#111] border border-white/5 rounded-3xl p-8 md:p-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">My Approach</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <ApproachItem 
                    icon={<Zap />}
                    title="Performance First"
                    description="Fast load times are critical. I optimize assets, leverage edge caching, and minimize bundle sizes to ensure snappy interactions."
                  />
                  <ApproachItem 
                    icon={<Accessibility />}
                    title="Inclusive Accessibility"
                    description="The web is for everyone. I build with semantic HTML, manage ARIA states, and test thoroughly for keyboard and screen-reader navigation."
                  />
                </div>
                <div className="space-y-8">
                  <ApproachItem 
                    icon={<ShieldCheck />}
                    title="Scalability & Security"
                    description="Writing code that anticipates growth. I implement strict validation, follow OWASP guidelines, and build modular systems that are easy to extend."
                  />
                  <ApproachItem 
                    icon={<Code2 />}
                    title="Clean, Maintainable Code"
                    description="I believe in self-documenting code. Clear naming conventions, consistent formatting, and strategic comments make my bases easy for teams to adopt."
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0a0a0a] py-8 mt-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Web Developer Portfolio. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function SocialLink({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a 
      href={href} 
      className="p-3 bg-white/5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
      target="_blank" rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
}

function ProjectCard({ title, description, tech, impact, image, reverse = false }: {
  title: string, description: string, tech: string[], impact: string, image: string, reverse?: boolean
}) {
  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center`}>
      <div className="w-full md:w-1/2 overflow-hidden rounded-2xl border border-white/10 group">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-[300px] object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="w-full md:w-1/2 space-y-6">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-gray-400 text-base leading-relaxed">{description}</p>
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wider">The Impact</h4>
          <p className="text-gray-400 border-l-2 border-indigo-500 pl-4">{impact}</p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {tech.map((t) => (
            <span key={t} className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-xs font-medium text-gray-300">
              {t}
            </span>
          ))}
        </div>
        <div className="pt-4">
           <a href="#" className="inline-flex items-center text-sm font-medium text-white hover:text-indigo-400 transition-colors group">
             View Case Study <ChevronRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
           </a>
        </div>
      </div>
    </div>
  );
}

function StrengthCard({ icon, title, description, skills }: { icon: React.ReactNode, title: string, description: string, skills: string }) {
  return (
    <div className="bg-[#111] border border-white/5 p-8 rounded-2xl hover:border-white/10 transition-colors duration-300">
      <div className="mb-6 bg-white/5 w-16 h-16 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>
      <div className="pt-4 border-t border-white/5">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Tech Stack</p>
        <p className="text-sm text-gray-300">{skills}</p>
      </div>
    </div>
  );
}

function ApproachItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex items-start space-x-4">
      <div className="mt-1 flex-shrink-0 text-indigo-400 bg-indigo-500/10 p-2 rounded-lg">
        {React.cloneElement(icon as React.ReactElement, { size: 24 })}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

