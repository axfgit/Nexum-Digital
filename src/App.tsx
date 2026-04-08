import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Hexagon, 
  Layout, 
  BarChart3, 
  PenTool, 
  ArrowUpRight, 
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-violet-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#050505]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold tracking-widest text-lg">
            <Hexagon className="w-6 h-6 text-violet-500 fill-violet-500/20" />
            NEXUM
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#contact" className="px-5 py-2.5 bg-white text-black hover:bg-gray-200 transition-colors rounded-sm font-semibold">
              Book a Call
            </a>
          </div>

          <button 
            className="md:hidden text-gray-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050505] pt-24 px-6 flex flex-col gap-6 md:hidden">
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-medium text-white border-b border-white/10 pb-4">Services</a>
          <a href="#work" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-medium text-white border-b border-white/10 pb-4">Work</a>
          <a href="#process" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-medium text-white border-b border-white/10 pb-4">Process</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="mt-4 px-6 py-4 bg-violet-600 text-white text-center font-semibold rounded-sm">
            Book a Discovery Call
          </a>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 md:pt-56 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />
        
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-mono font-medium tracking-wide mb-8">
            <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
            ACCEPTING NEW PROJECTS
          </div>
        </FadeIn>
        
        <FadeIn delay={0.1}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] max-w-5xl mb-8">
            Websites that work as <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">hard as you do.</span>
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mb-12">
            We are a premium digital agency engineering high-converting websites and brand experiences for ambitious businesses ready to scale.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors rounded-sm font-semibold flex items-center justify-center gap-2">
            Book a Discovery Call <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#work" className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border border-white/20 hover:bg-white/5 transition-colors rounded-sm font-semibold flex items-center justify-center gap-2">
            View Our Work
          </a>
        </FadeIn>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-white/5 bg-[#0a0a0a] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm font-mono text-gray-500 tracking-widest uppercase mb-8">Trusted by ambitious brands</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale">
            {/* Placeholder Logos */}
            {['LUMINA', 'VERTEX', 'NEXUS', 'AETHER', 'QUANTUM'].map((brand, i) => (
              <div key={i} className="text-xl md:text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
                <Hexagon className="w-6 h-6" /> {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Agitation */}
      <section className="py-24 md:py-40 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-8">
            Your brand deserves better than a generic template.
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
            In today's digital landscape, your website is your most important asset. If it looks outdated, loads slowly, or fails to clearly communicate your value, you are leaving money on the table. <strong className="text-white font-medium">We fix that.</strong>
          </p>
        </FadeIn>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-24 md:py-32 px-6 md:px-12 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="mb-16 md:mb-24">
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                Strategic design that <br className="hidden md:block" />
                <span className="text-violet-400">drives revenue.</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl">
                We don't just make things look pretty. Every pixel we place is designed to guide your user toward a specific action.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: <Layout className="w-8 h-8 text-violet-400" />,
                title: "Custom Web Design",
                desc: "Premium, scalable digital homes built from the ground up to reflect your brand's true value and authority."
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-violet-400" />,
                title: "High-Converting Landing Pages",
                desc: "Laser-focused campaign pages engineered with conversion psychology to lower acquisition costs and boost ROAS."
              },
              {
                icon: <PenTool className="w-8 h-8 text-violet-400" />,
                title: "Brand Identity & Polish",
                desc: "Cohesive, premium visual identities that command higher prices and build instant trust with your ideal clients."
              }
            ].map((service, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-[#111] border border-white/5 p-8 md:p-10 rounded-sm hover:bg-[#151515] hover:border-white/10 transition-all group h-full">
                  <div className="mb-6 p-4 bg-white/5 inline-block rounded-sm group-hover:bg-violet-500/10 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-8">{service.desc}</p>
                  <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-violet-400 transition-colors">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section id="work" className="py-24 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                Don't just take <br className="hidden md:block" />our word for it.
              </h2>
              <p className="text-xl text-gray-400 max-w-xl">
                Explore our recent digital transformations.
              </p>
            </div>
            <a href="#work" className="hidden md:inline-flex items-center gap-2 px-6 py-3 bg-white/5 text-white hover:bg-white/10 transition-colors rounded-sm font-semibold border border-white/10">
              View Full Portfolio
            </a>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { img: "https://picsum.photos/seed/workspace1/800/600", title: "Fintech Dashboard", metric: "+140% Conversion Rate" },
            { img: "https://picsum.photos/seed/minimal2/800/600", title: "Luxury E-Commerce", metric: "3x Average Order Value" },
            { img: "https://picsum.photos/seed/tech3/800/600", title: "SaaS Marketing Site", metric: "-45% Bounce Rate" },
            { img: "https://picsum.photos/seed/agency4/800/600", title: "Architecture Firm", metric: "2.5x Lead Volume" }
          ].map((project, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-sm mb-6 bg-[#111] aspect-[4/3]">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-sm font-medium text-white">
                    {project.metric}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                  <ArrowUpRight className="w-6 h-6 text-gray-500 group-hover:text-white transition-colors" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-24 md:py-32 px-6 md:px-12 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
                No fluff. Just a proven <br className="hidden md:block" />framework for success.
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                We respect your time. Our streamlined process ensures we move from strategy to launch efficiently, without compromising on premium quality.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-8 left-12 right-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            {[
              { step: "01", title: "Discover & Strategize", desc: "We dive deep into your business goals, target audience, and current bottlenecks to map out a high-converting digital strategy." },
              { step: "02", title: "Design & Build", desc: "Our team crafts premium, bespoke interfaces and develops them with modern, lightning-fast technology stacks." },
              { step: "03", title: "Launch & Scale", desc: "We deploy your new digital asset, monitor user behavior, and optimize for maximum conversion and ROI." }
            ].map((phase, i) => (
              <FadeIn key={i} delay={i * 0.1} className="relative z-10">
                <div className="w-16 h-16 bg-[#111] border border-white/10 rounded-full flex items-center justify-center text-xl font-bold text-white mb-8 mx-auto md:mx-0">
                  {phase.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 text-center md:text-left">{phase.title}</h3>
                <p className="text-gray-400 leading-relaxed text-center md:text-left">{phase.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-40 px-6 md:px-12 max-w-5xl mx-auto text-center">
        <FadeIn>
          <Hexagon className="w-12 h-12 text-violet-500/50 mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-medium text-white leading-tight mb-12">
            "Nexum Digital didn't just build us a beautiful website. They completely re-engineered our online presence. <span className="text-violet-400">Our lead volume doubled within the first month</span> of launch."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <img 
              src="https://picsum.photos/seed/portrait1/100/100" 
              alt="Client" 
              className="w-14 h-14 rounded-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <div className="font-bold text-white">Sarah Jenkins</div>
              <div className="text-sm text-gray-500">Founder, Vertex Solutions</div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-violet-900/20 border-t border-violet-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8">
              Let's build something <span className="italic font-light">extraordinary.</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Stop settling for a website that doesn't reflect the quality of your business. Partner with Nexum Digital and transform your online presence into a powerful growth engine.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-black hover:bg-gray-200 transition-colors rounded-sm font-semibold text-lg">
                Start Your Project
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border border-white/20 hover:bg-white/5 transition-colors rounded-sm font-semibold text-lg">
                Request a Free Audit
              </button>
            </div>
            <p className="mt-6 text-sm text-gray-500 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-violet-400" /> No commitment required.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/5 py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-white font-bold tracking-widest">
            <Hexagon className="w-5 h-5 text-violet-500" />
            NEXUM DIGITAL
          </div>
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Nexum Digital. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
