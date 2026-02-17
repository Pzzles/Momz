
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ChevronDown, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Heart,
  Quote,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  HandHeart,
  Globe
} from 'lucide-react';
import { SERVICES, LEGACY_TEXT, IMPACT_STORIES, SPONSORS } from './constants';

// Defining FadeInView as a proper function to ensure consistent JSX parsing
interface FadeInViewProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

function FadeInView({ children, delay = 0, direction = 'up' }: FadeInViewProps) {
  // Correctly typing the ref to avoid generic ambiguity in TSX
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      transition: { duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }
    }
  };

  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={variants}>
      {children}
    </motion.div>
  );
}

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Navigation */}
      <nav className={`fixed w-full z-[100] transition-all duration-700 ${scrolled ? 'glass-nav py-3 shadow-sm border-b border-stone-200' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <motion.a 
            href="#" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-serif text-xl z-10 relative">M</div>
              <div className="absolute inset-0 bg-amber-600/20 rounded-full blur-lg scale-0 group-hover:scale-150 transition-transform duration-500"></div>
            </div>
            <div className="flex flex-col">
              <span className={`text-2xl font-serif tracking-tight font-bold transition-colors duration-500 ${scrolled ? 'text-stone-900' : 'text-white'}`}>Mamatshela</span>
              <span className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-500 ${scrolled ? 'text-amber-600' : 'text-amber-400'}`}>Legacy Charity</span>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {['Legacy', 'About', 'Services', 'Impact', 'Contact'].map((item, idx) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className={`text-xs font-bold uppercase tracking-widest hover:text-amber-600 transition-colors relative group ${scrolled ? 'text-stone-600' : 'text-stone-200'}`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
            <motion.a 
              href="#donate" 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-amber-600 text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-stone-900 transition-all shadow-lg hover:shadow-amber-600/20 active:scale-95"
            >
              Support Now
            </motion.a>
          </div>

          <button className="lg:hidden text-stone-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} className={scrolled ? 'text-stone-900' : 'text-white'} /> : <Menu size={28} className={scrolled ? 'text-stone-900' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-stone-200 overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col p-8 gap-6">
                {['Legacy', 'About', 'Services', 'Impact', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-serif text-stone-800 border-b border-stone-100 pb-2 flex justify-between items-center group"
                  >
                    {item}
                    <ArrowRight size={20} className="text-amber-600 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                  </a>
                ))}
                <a href="#donate" onClick={() => setIsMenuOpen(false)} className="bg-amber-600 text-white py-5 rounded-2xl text-center font-bold text-lg">
                  Give Support
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-900">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-stone-50 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000" 
            alt="Humanity and compassion" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 container mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="inline-block py-1 px-4 border border-amber-500/50 rounded-full text-amber-400 text-xs font-bold uppercase tracking-[0.4em] mb-8 bg-black/20 backdrop-blur-sm">
              Established 2024 • Limpopo
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-6xl md:text-9xl font-serif text-white mb-8 leading-tight tracking-tight text-balance"
          >
            Dignity for All,<br /><span className="italic font-light">In Honor of One.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="max-w-2xl mx-auto text-lg md:text-2xl text-stone-300 font-light mb-12 leading-relaxed"
          >
            Upholding the quiet strength and compassion of Mamatshela by serving those the world often overlooks.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <a href="#donate" className="group relative bg-amber-600 text-white px-12 py-5 rounded-full font-bold text-lg overflow-hidden transition-all shadow-2xl shadow-amber-900/40">
              <span className="relative z-10">Give Support</span>
              <div className="absolute inset-0 bg-stone-900 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </a>
            <a href="#legacy" className="group px-12 py-5 rounded-full font-bold text-lg text-white border border-white/30 backdrop-blur-md hover:bg-white hover:text-stone-900 transition-all flex items-center justify-center gap-2">
              Our Legacy <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 cursor-pointer hidden md:block"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <ChevronDown size={40} className="text-white/40 hover:text-white transition-colors" />
        </motion.div>
      </header>

      {/* Legacy Section */}
      <section id="legacy" className="py-24 md:py-40 bg-stone-50 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2 relative">
              <FadeInView direction="right">
                <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] aspect-[4/5] md:aspect-[3/4]">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200" 
                    alt="Portrait representing the legacy" 
                    className="w-full h-full object-cover grayscale sepia-[0.2] transition-all duration-1000 hover:grayscale-0 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-12 left-12 right-12 text-white">
                    <Quote size={40} className="text-amber-500 mb-6 opacity-60" />
                    <p className="text-2xl md:text-3xl font-serif italic mb-4 leading-relaxed">
                      "He believed every person deserved to be seen, supported, and valued."
                    </p>
                    <div className="h-px w-20 bg-amber-500/50 mb-4"></div>
                    <p className="uppercase tracking-[0.3em] text-xs font-bold text-amber-500">The Founder's Brother</p>
                  </div>
                </div>
              </FadeInView>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-stone-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            </div>

            <div className="w-full lg:w-1/2">
              <FadeInView delay={0.2}>
                <span className="text-amber-600 font-bold tracking-[0.4em] uppercase text-xs mb-6 block">In Memoriam</span>
                <h2 className="text-5xl md:text-7xl font-serif mb-12 text-stone-900 leading-[1.1]">{LEGACY_TEXT.title}</h2>
                
                <div className="space-y-8 text-lg text-stone-600 leading-relaxed font-light">
                  {LEGACY_TEXT.content.slice(0, 3).map((text, i) => (
                    <p key={i} className={i === 0 ? "text-2xl text-stone-800 font-serif italic" : ""}>
                      {text}
                    </p>
                  ))}
                  <div className="py-12 px-10 bg-white rounded-3xl border border-stone-200 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-600"></div>
                    <p className="text-xl text-stone-800 leading-relaxed font-serif">
                      "This organisation was born from that truth. Mamatshela lives on through every meal provided to an elderly person and every child who is given hope."
                    </p>
                    <HandHeart className="absolute bottom-6 right-6 text-amber-100 w-16 h-16 transition-transform group-hover:scale-110" />
                  </div>
                  {LEGACY_TEXT.content.slice(3, 7).map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
                
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="mt-16 flex items-center gap-4 cursor-pointer text-stone-900 group"
                >
                  <div className="w-16 h-px bg-amber-600"></div>
                  <span className="text-xs uppercase tracking-[0.5em] font-black group-hover:text-amber-600 transition-colors">Continue the story</span>
                  <ArrowRight size={18} className="text-amber-600" />
                </motion.div>
              </FadeInView>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-stone-900 text-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <FadeInView direction="right">
                <h2 className="text-4xl md:text-6xl font-serif mb-8 text-balance">Uplifting the Limpopo Heartlands</h2>
                <p className="text-stone-400 text-lg leading-relaxed mb-10">
                  Limpopo is a land of resilience, but many are left behind by progress. We stand as a beacon of hope in rural communities, ensuring that our elders retire in dignity and our children learn with curiosity.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <p className="text-4xl font-serif text-amber-500">2024</p>
                    <p className="text-xs uppercase tracking-widest text-stone-500 font-bold">Founded</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-4xl font-serif text-amber-500">Limpopo</p>
                    <p className="text-xs uppercase tracking-widest text-stone-500 font-bold">Base of Ops</p>
                  </div>
                </div>
              </FadeInView>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <FadeInView delay={0.2} direction="left">
                <img src="https://images.unsplash.com/photo-1473644837515-383835a75a7c?auto=format&fit=crop&q=80&w=800" alt="Limpopo landscapes" className="rounded-2xl w-full h-80 object-cover mt-12 hover:scale-[1.02] transition-transform" />
              </FadeInView>
              <FadeInView delay={0.4} direction="left">
                <img src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800" alt="Community support" className="rounded-2xl w-full h-80 object-cover hover:scale-[1.02] transition-transform" />
              </FadeInView>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-40 bg-stone-100 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <FadeInView>
              <span className="text-amber-600 font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Our Impact Circles</span>
              <h2 className="text-5xl md:text-7xl font-serif mb-8 text-stone-900 leading-tight">Channels of Compassion</h2>
              <p className="text-xl text-stone-600 font-light leading-relaxed">We deliver support through four primary pillars, each designed to address a critical need in our community.</p>
            </FadeInView>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, idx) => (
              <FadeInView key={idx} delay={idx * 0.1}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="h-full bg-white p-12 rounded-[2.5rem] border border-stone-200 shadow-sm transition-all hover:shadow-2xl hover:shadow-amber-900/5 group"
                >
                  <div className="mb-10 p-6 bg-amber-50 rounded-2xl inline-block text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-serif mb-6 text-stone-900">{service.title}</h3>
                  <p className="text-stone-500 leading-relaxed mb-8">{service.description}</p>
                  <div className="h-px w-0 bg-amber-600 group-hover:w-full transition-all duration-700"></div>
                </motion.div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-24 md:py-40 bg-stone-50 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="relative z-10 bg-white rounded-[4rem] p-12 md:p-24 shadow-[0_100px_100px_-50px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1">
              <FadeInView direction="right">
                <div className="flex items-center gap-4 mb-8">
                  <ShieldCheck size={32} className="text-amber-600" />
                  <span className="font-black uppercase tracking-[0.2em] text-stone-400 text-sm">Urgent Mission</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif mb-10 text-stone-900 leading-tight">The Reality We Face</h2>
                <div className="space-y-6 text-xl text-stone-600 leading-relaxed font-light mb-12">
                  <p>Rural Limpopo faces an invisible crisis. Thousands of elderly residents are living in isolation, and children are losing their chance at education simply because of a lack of basic food security.</p>
                  <p className="text-stone-900 font-medium">This is where the Mamatshela legacy intervenes. We aren't just giving hand-outs; we are restoring the dignity that life's circumstances attempted to steal.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-6">
                  <button className="bg-stone-900 text-white px-10 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-amber-600 transition-all shadow-lg active:scale-95">
                    View Impact Report <ExternalLink size={18} />
                  </button>
                </div>
              </FadeInView>
            </div>
            <div className="flex-1 relative group">
              <FadeInView direction="left">
                <div className="relative rounded-[3rem] overflow-hidden rotate-2 group-hover:rotate-0 transition-transform duration-700">
                  <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=1200" alt="Faces of the community" className="w-full h-[500px] object-cover" />
                  <div className="absolute inset-0 bg-amber-900/10 mix-blend-overlay"></div>
                </div>
                <div className="absolute -bottom-10 -right-6 bg-amber-600 p-10 rounded-3xl shadow-2xl text-white transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                  <p className="text-5xl font-serif mb-2">80%</p>
                  <p className="text-xs uppercase tracking-widest font-black opacity-80">Increased Demand In 2024</p>
                </div>
              </FadeInView>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section id="impact" className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <FadeInView direction="right">
              <span className="text-amber-600 font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Evidence of Love</span>
              <h2 className="text-5xl md:text-7xl font-serif text-stone-900">Stories Written in Acts</h2>
            </FadeInView>
            <FadeInView direction="left">
              <p className="text-stone-500 max-w-sm text-lg italic">
                "Each photo represents a life touched, a burden shared, and a smile restored in honor of Mamatshela's spirit."
              </p>
            </FadeInView>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {IMPACT_STORIES.map((story, i) => (
              <FadeInView key={i} delay={i * 0.1}>
                <div className="group cursor-pointer">
                  <div className="relative h-[450px] overflow-hidden rounded-3xl mb-8 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                    <img 
                      src={story.imageUrl} 
                      alt={story.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                      <p className="text-white text-xl font-serif italic mb-4 leading-relaxed">"{story.quote}"</p>
                      <button className="text-amber-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                        Read Full Story <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-2xl font-serif text-stone-900 group-hover:text-amber-600 transition-colors">{story.title}</h4>
                  <div className="h-px w-10 bg-amber-600 mt-4 group-hover:w-full transition-all duration-500"></div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-20 bg-stone-100 border-y border-stone-200 overflow-hidden">
        <div className="container mx-auto px-6 text-center mb-12">
          <p className="text-xs uppercase tracking-[0.4em] font-black text-stone-400">Trusted By Global Partners</p>
        </div>
        <div className="flex items-center overflow-hidden">
          <div className="flex animate-marquee gap-24 items-center">
            {[...SPONSORS, ...SPONSORS].map((sponsor, i) => (
              <div key={i} className="flex-shrink-0 grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-500 cursor-pointer flex items-center gap-4">
                <div className="w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center font-bold text-stone-400">
                  {sponsor.name[0]}
                </div>
                <span className="text-2xl font-serif text-stone-500 tracking-tight">{sponsor.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donate Section */}
      <section id="donate" className="py-24 md:py-48 bg-stone-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 z-0">
          <img 
            src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=2000" 
            alt="Donate background" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="absolute inset-0 bg-stone-900/80 z-10"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-20 text-center">
          <FadeInView>
            <div className="relative inline-block mb-12">
              <div className="absolute inset-0 bg-amber-600 blur-3xl opacity-30 scale-150 animate-pulse"></div>
              <Heart size={80} className="text-amber-500 mx-auto fill-amber-500/20 relative z-10" />
            </div>
            <h2 className="text-5xl md:text-8xl font-serif text-white mb-10 leading-tight">
              A Legacy is Only <br /><span className="italic font-light">As Long As We Build It.</span>
            </h2>
            <p className="text-xl md:text-2xl text-stone-400 max-w-3xl mx-auto mb-16 leading-relaxed font-light">
              Your support directly translates to hot meals for the elderly and education for children. Stand with us in Limpopo.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <button id="donate-button" className="group relative bg-amber-600 text-white px-16 py-6 rounded-full font-black text-2xl shadow-2xl hover:bg-white hover:text-stone-900 transition-all active:scale-95">
                Give Support Today
              </button>
              <div className="text-left">
                <p className="text-amber-500 font-bold text-xl leading-none">2,400+</p>
                <p className="text-xs uppercase tracking-widest text-stone-500 font-bold">Active Monthly Donors</p>
              </div>
            </div>
            <div className="mt-20 flex justify-center gap-12 text-stone-500 opacity-60 flex-wrap">
              <div className="flex items-center gap-2"><Globe size={20} /> Worldwide Giving</div>
              <div className="flex items-center gap-2"><ShieldCheck size={20} /> Secure Payments</div>
              <div className="flex items-center gap-2"><MapPin size={20} /> 100% Impact Locally</div>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-40 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-32 items-start">
            <div>
              <FadeInView direction="right">
                <span className="text-amber-600 font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Get in touch</span>
                <h2 className="text-5xl md:text-7xl font-serif mb-12 text-stone-900 leading-tight">We Hear You</h2>
                <p className="text-xl text-stone-600 font-light mb-16 leading-relaxed">
                  Every message is a step toward a better legacy. Whether you want to volunteer, partner, or share a story, our team is listening.
                </p>
                <div className="space-y-12">
                  <div className="flex gap-10 items-center group cursor-pointer">
                    <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500 shadow-sm">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h5 className="font-bold text-stone-400 uppercase tracking-widest text-xs mb-1">Our Location</h5>
                      <p className="text-2xl font-serif text-stone-900">Polokwane, Limpopo, SA</p>
                    </div>
                  </div>
                  <div className="flex gap-10 items-center group cursor-pointer">
                    <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500 shadow-sm">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h5 className="font-bold text-stone-400 uppercase tracking-widest text-xs mb-1">Direct Line</h5>
                      <p className="text-2xl font-serif text-stone-900">+27 15 123 4567</p>
                    </div>
                  </div>
                  <div className="flex gap-10 items-center group cursor-pointer">
                    <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500 shadow-sm">
                      <Mail size={28} />
                    </div>
                    <div>
                      <h5 className="font-bold text-stone-400 uppercase tracking-widest text-xs mb-1">Email Support</h5>
                      <p className="text-2xl font-serif text-stone-900">legacy@mamatshela.org.za</p>
                    </div>
                  </div>
                </div>
              </FadeInView>
            </div>

            <div className="relative">
              <FadeInView direction="left">
                <div className="bg-stone-50 p-12 md:p-16 rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] border border-stone-200">
                  <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">Full Name</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-stone-300 py-3 focus:border-amber-600 outline-none transition-all text-lg font-serif" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">Email Address</label>
                        <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-stone-300 py-3 focus:border-amber-600 outline-none transition-all text-lg font-serif" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">How can we help?</label>
                      <select className="w-full bg-transparent border-b border-stone-300 py-3 focus:border-amber-600 outline-none transition-all text-lg font-serif appearance-none">
                        <option>General Inquiry</option>
                        <option>Make a Donation</option>
                        <option>Volunteer Opportunities</option>
                        <option>Media & PR</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">Your Message</label>
                      <textarea rows={4} placeholder="I would like to support..." className="w-full bg-transparent border-b border-stone-300 py-3 focus:border-amber-600 outline-none transition-all text-lg font-serif resize-none"></textarea>
                    </div>
                    <button className="group relative w-full bg-stone-900 text-white py-6 rounded-2xl font-bold text-lg overflow-hidden transition-all active:scale-[0.98]">
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Send Message <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    </button>
                  </form>
                </div>
              </FadeInView>
              <div className="absolute -z-10 -bottom-12 -right-12 w-48 h-48 bg-amber-100 rounded-full filter blur-3xl opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-white pt-32 pb-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-serif text-lg">M</div>
                <span className="text-3xl font-serif font-bold tracking-tight">Mamatshela</span>
              </div>
              <p className="text-stone-400 text-xl leading-relaxed mb-10 max-w-md font-light">
                Honoring the legacy of one life by providing dignity and support to thousands in Limpopo, South Africa.
              </p>
              <div className="flex gap-6">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="p-4 bg-white/5 rounded-full hover:bg-amber-600 hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <h5 className="font-bold text-xs uppercase tracking-[0.3em] text-stone-500 mb-8">Navigation</h5>
              <ul className="space-y-5 text-stone-300 font-medium">
                {['Legacy', 'About', 'Services', 'Impact', 'Contact'].map(link => (
                  <li key={link}><a href={`#${link.toLowerCase()}`} className="hover:text-amber-500 transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            
            <div className="lg:col-span-2">
              <h5 className="font-bold text-xs uppercase tracking-[0.3em] text-stone-500 mb-8">Participate</h5>
              <ul className="space-y-5 text-stone-300 font-medium">
                <li><a href="#donate" className="hover:text-amber-500 transition-colors">Direct Giving</a></li>
                <li><a href="#donate" className="hover:text-amber-500 transition-colors">Monthly Partner</a></li>
                <li><a href="#contact" className="hover:text-amber-500 transition-colors">Volunteer</a></li>
                <li><a href="#contact" className="hover:text-amber-500 transition-colors">Corporates</a></li>
              </ul>
            </div>
            
            <div className="lg:col-span-3">
              <h5 className="font-bold text-xs uppercase tracking-[0.3em] text-stone-500 mb-8">Updates</h5>
              <p className="text-stone-400 mb-8 leading-relaxed">Join our mailing list to receive quarterly impact reports.</p>
              <form className="relative" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Email address" className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:border-amber-600 outline-none transition-all" />
                <button className="absolute right-2 top-2 p-2 text-amber-500 hover:text-white transition-colors"><ArrowRight /></button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-16 flex flex-col md:flex-row justify-between items-center gap-8 text-stone-500 text-sm">
            <p>© {new Date().getFullYear()} Mamatshela Legacy NPC. All rights reserved.</p>
            <div className="flex gap-10 font-bold uppercase tracking-widest text-[10px]">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">NPC Reg: 2024/000/000</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
