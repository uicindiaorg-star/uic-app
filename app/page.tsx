"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring, 
  useVelocity, 
  AnimatePresence 
} from "framer-motion";
import { Hexagon, ArrowRight, Globe, Maximize2, MapPin } from "lucide-react";

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // High-End Physics for Cursor
  const dotX = useSpring(-100, { damping: 40, stiffness: 800 });
  const dotY = useSpring(-100, { damping: 40, stiffness: 800 });
  const ringX = useSpring(-100, { damping: 30, stiffness: 200 });
  const ringY = useSpring(-100, { damping: 30, stiffness: 200 });

  // Scroll Velocity for "Fluid UI" эффектов
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocitySkew = useTransform(smoothVelocity, [-1000, 1000], [-3, 3]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [dotX, dotY, ringX, ringY]);

  // Premium Parallax Logic
  const bgTextY = useTransform(scrollY, [0, 1000], [0, 400]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.95]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const revealProps = {
    initial: { opacity: 0, y: 60, scale: 0.98 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as any } as const
  };

  return (
    <div className="relative bg-void selection:bg-gold selection:text-void">
      {/* INFINITE ARCHIVAL PROGRESS */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold z-[1000] origin-left"
        style={{ scaleX: useTransform(scrollY, [0, 4000], [0, 1]) }}
      />

      {/* CURSOR SYSTEM */}
      <motion.div 
        id="cursor-dot" 
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }} 
      />
      <motion.div 
        id="cursor-ring" 
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{ 
          width: isHovering ? 64 : 36, 
          height: isHovering ? 64 : 36,
          backgroundColor: isHovering ? "rgba(198, 169, 107, 0.1)" : "transparent",
          borderColor: isHovering ? "#C6A96B" : "rgba(198, 169, 107, 0.5)"
        }}
      />

      {/* NAVIGATION */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-[100] flex justify-between items-center bg-void/80 backdrop-blur-[20px] transition-all duration-700 ease-[var(--ease-premium)] ${
          isScrolled ? "border-b border-gold/10" : "border-b border-transparent"
        }`}
        style={{ padding: `clamp(12px, 2vw, 20px) var(--page-padding)` }}
      >
        <div className="font-serif italic text-2xl tracking-tighter">
          U<span className="text-gold">I</span>C
        </div>
        
        <ul className="hidden md:flex gap-16 list-none items-center">
          {['Works', 'Process', 'Services', 'Contact'].map((link) => (
            <li key={link}>
              <a 
                href={`#${link.toLowerCase()}`} 
                className="text-[10px] uppercase tracking-[0.3em] text-muted hover:text-porcelain transition-all duration-500"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-8 items-center">
           <span className="text-[9px] text-subtle uppercase tracking-[0.4em] hidden lg:block">Vol. 2026.A</span>
           <a 
            href="#contact" 
            className="text-[10px] uppercase tracking-[0.3em] px-10 py-4 bg-gold text-void hover:bg-gold-dim transition-all duration-1000 ease-[var(--ease-premium)] ring-1 ring-gold/20 hover:ring-gold/40"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Inquire
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <motion.section 
        style={{ scale: heroScale, opacity: heroOpacity, padding: `0 var(--page-padding) var(--page-padding)` }}
        className="min-h-screen flex items-end relative overflow-hidden"
      >
        <motion.div 
          style={{ y: bgTextY, translateX: "-50%", translateY: "-50%" }}
          className="absolute top-1/2 left-1/2 font-serif text-[18vw] text-[rgba(198,169,107,0.03)] whitespace-nowrap tracking-[-0.04em] z-0 pointer-events-none select-none"
        >
          CURATOR
        </motion.div>
        
        <div className="relative z-10">
          <motion.div {...revealProps} className="flex items-center gap-4 mb-8">
             <div className="w-12 h-[1px] bg-[var(--gold)]" />
             <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold)]">Curated Digital Architecture</p>
          </motion.div>
          
          <motion.h1 {...revealProps} transition={{ ...revealProps.transition, delay: 0.1 }} className="font-serif italic text-[clamp(52px,12vw,140px)] leading-[0.95] tracking-[-0.03em] mb-12 max-w-[90vw] text-fit">
            Where<br />digital meets<br /><em className="italic text-[var(--gold)] non-italic">prestige</em>
          </motion.h1>
          
          <div className="flex flex-col md:flex-row gap-12 items-start md:items-end justify-between w-full">
            <motion.p {...revealProps} transition={{ ...revealProps.transition, delay: 0.2 }} className="text-[15px] lg:text-[18px] leading-[1.8] text-[var(--muted)] max-w-[520px] mb-8 md:mb-0">
               We reject the noise of the contemporary web. Instead, we architect environments that invite contemplation, celebrating the authoritative silence of fine design.
            </motion.p>
            
            <motion.div {...revealProps} className="hidden lg:block text-right pb-2">
              <div className="font-serif text-[80px] text-gold leading-none italic">127</div>
              <div className="text-[10px] uppercase tracking-[0.15em] text-subtle mt-2">Projects Archived</div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-12 flex flex-col items-center gap-4" style={{ right: `var(--page-padding)` }}>
          <div className="text-[10px] text-[var(--subtle)] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">The Descent</div>
          <div className="w-[1px] h-20 bg-gradient-to-b from-[var(--gold)] to-transparent opacity-30 animate-pulse" />
        </div>
      </motion.section>

      {/* ARCHIVAL GRID - THE UNIQUE TOUCH */}
      <section id="works" className="bg-[var(--surface-dim)] relative" style={{ padding: `var(--section-gap) var(--page-padding)` }}>
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12" style={{ marginBottom: `var(--inner-gap)` }}>
          <div className="max-w-[700px]">
            <motion.p {...revealProps} className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold)] mb-6">Archive 01 — Selection</motion.p>
            <motion.h2 {...revealProps} className="font-serif italic text-[clamp(40px,6vw,90px)] leading-[1.1] tracking-[-0.02em] text-fit">
               Interface objects designed for<br />the next century.
            </motion.h2>
          </div>
          <motion.div {...revealProps} className="flex flex-col gap-4 text-right">
             <p className="text-[12px] text-[var(--subtle)] uppercase tracking-[0.1em]">2022 — 2026 Collection</p>
             <div className="w-full h-[1px] bg-[var(--subtle)] opacity-30" />
          </motion.div>
        </div>
        
        <motion.div 
          style={{ skewY: velocitySkew, gap: `var(--inner-gap)` }}
          className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12"
        >
          {[
            { 
              span: "md:col-span-5", tag: "Brand Identity", title: "Maison Nocturne", year: "2024", num: "01", offset: "0",
              img: "/maison_nocturne_archival_1776399842536.png" 
            },
            { 
              span: "md:col-span-7", tag: "Digital Experience", title: "Aeterna Gallery", year: "2024", num: "02", offset: "120px",
              img: "/aeterna_gallery_digital_1776399857349.png" 
            },
            { 
              span: "md:col-span-4", tag: "Editorial Design", title: "Obsidian Review", year: "2023", num: "03", offset: "-40px",
              img: "/obsidian_review_editorial_1776399873715.png" 
            },
            { 
              span: "md:col-span-8", tag: "Architecture", title: "Void Pavilion", year: "2023", num: "04", offset: "60px",
              img: "/void_pavilion_architecture_1776399889866.png" 
            },
            { 
              span: "md:col-span-6", tag: "Art Direction", title: "Chromatic Study", year: "2023", num: "05", offset: "0",
              img: "/chromatic_study_art_1776399905758.png" 
            },
            { 
              span: "md:col-span-6", tag: "Systems", title: "Digital Curator", year: "2023", num: "06", offset: "100px",
              img: "/digital_curator_system_1776399922619.png" 
            }
          ].map((work, i) => (
            <motion.div 
              key={i} 
              {...revealProps} 
              transition={{ ...revealProps.transition, delay: i * 0.05 }}
              className={`${work.span} group cursor-none relative overflow-hidden bg-surface-high aspect-[4/5] md:aspect-auto h-[480px] lg:h-[720px] transform-gpu`}
              style={{ marginTop: i % 2 === 1 ? work.offset : '0' }}
            >
              <div className="absolute inset-0 z-0">
                <Image 
                  src={work.img} 
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-1000 ease-[var(--ease-premium)] group-hover:scale-105 saturate-[0.8] brightness-[0.7] group-hover:brightness-[0.9]"
                />
              </div>

              {/* GLASS REFLECTION OVERLAY */}
              <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-tr from-transparent via-[rgba(255,255,255,0.03)] to-transparent pointer-events-none" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-1000 z-10" />
              
              <div className="absolute top-10 left-10 text-[10px] text-gold uppercase tracking-[0.4em] opacity-40 z-20">{work.num}</div>
              
              <div className="absolute bottom-0 left-0 right-0 p-12 transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[var(--ease-premium)] z-20">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold mb-4 font-medium">{work.tag}</p>
                <h3 className="font-serif text-3xl lg:text-5xl leading-tight mb-8 italic">{work.title}</h3>
                <div className="flex justify-between items-center w-full pt-8 border-t border-[rgba(198,169,107,0.15)]">
                   <p className="text-[11px] text-muted uppercase tracking-[0.1em]">{work.year}</p>
                   <div className="flex items-center gap-3 text-gold">
                      <span className="text-[9px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">Examine</span>
                      <ArrowRight size={18} className="transform -rotate-45 group-hover:rotate-0 transition-transform duration-700" />
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* THE PROCESS - TACTILE ROTATION */}
      <section id="process" className="bg-[var(--void)] relative" style={{ padding: `var(--section-gap) var(--page-padding)` }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: `var(--inner-gap)` }}>
          <div className="order-2 lg:order-1">
            <motion.p {...revealProps} className="text-[11px] uppercase tracking-[0.3em] text-[var(--gold)] mb-12">The Method</motion.p>
            <div className="flex flex-col gap-16 lg:gap-24">
              {[
                { num: "01", title: "Archival Intelligence", desc: "Every project begins with a deep dive into the cultural and historical weight of the subject, establishing an authoritative foundation." },
                { num: "02", title: "Spatial Reductions", desc: "We iterate through removal. What survives the process is only the most critical, high-impact structural nodes." },
                { num: "03", title: "Prestige Execution", desc: "Final implementation focuses on the friction of motion and the precision of the pixel, ensuring a tactile material feel." }
              ].map((step, i) => (
                <motion.div key={i} {...revealProps} transition={{ ...revealProps.transition, delay: i * 0.1 }}>
                  <div className="font-serif text-[12px] text-[var(--gold)] tracking-[0.2em] mb-4 opacity-50">PHASE {step.num}</div>
                  <h3 className="font-serif text-3xl lg:text-4xl mb-6 italic">{step.title}</h3>
                  <p className="text-[16px] leading-[1.8] text-[var(--muted)] max-w-[480px]">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative aspect-square group">
             <motion.div 
               style={{ rotate: useTransform(scrollY, [2000, 5000], [0, 90]) }}
               className="w-full h-full border border-[var(--gold-glow)] rounded-full flex items-center justify-center relative overflow-hidden"
             >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--gold-glow)_0%,transparent_70%)] opacity-20" />
                <motion.div 
                  className="w-[80%] h-[80%] border border-[rgba(198,169,107,0.2)] rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute w-[60%] h-[60%] border border-[rgba(198,169,107,0.3)] rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                />
                <div className="text-center z-10">
                   <div className="font-serif italic text-4xl lg:text-6xl text-[var(--gold)] tracking-tighter">Silence</div>
                   <div className="text-[10px] uppercase tracking-[0.5em] text-[var(--subtle)] mt-4">is Architectural</div>
                </div>
             </motion.div>
             <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[var(--surface)] p-8 flex flex-col justify-between items-start border border-[rgba(198,169,107,0.1)] hidden lg:flex">
                <div className="w-8 h-8 rounded-full bg-[var(--gold)] flex items-center justify-center">
                   <Globe size={14} className="text-[var(--void)]" />
                </div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--subtle)]">Latitude: 51.5074° N<br />Longitude: 0.1278° W</p>
             </div>
          </div>
        </div>
      </section>

      {/* CONTACT — THE PROTOCOL FOR COMMISSION */}
      <section id="contact" className="bg-[var(--surface-dim)] relative overflow-hidden text-left" style={{ padding: `var(--section-gap) var(--page-padding)` }}>
        {/* ARCHIVAL WATERMARK */}
        <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none select-none hidden lg:block">
           <div className="font-serif text-[300px] leading-none">UIC</div>
        </div>

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] items-start" style={{ gap: `var(--inner-gap)` }}>
          <div className="sticky top-40">
            <motion.div {...revealProps} className="flex items-center gap-4 mb-12">
               <div className="w-12 h-[1px] bg-[var(--gold)]" />
               <p className="text-[11px] uppercase tracking-[0.4em] text-[var(--gold)]">Protocol 04.A — Application</p>
            </motion.div>
            
            <motion.h2 {...revealProps} transition={{ ...revealProps.transition, delay: 0.1 }} className="font-serif italic text-[clamp(48px,8vw,120px)] leading-[0.95] tracking-[-0.04em] mb-12 text-fit">
              Let&apos;s architect<br />your<br /><em className="italic gold-etch non-italic font-medium">inevitable</em> legacy.
            </motion.h2>

            <motion.div {...revealProps} transition={{ ...revealProps.transition, delay: 0.2 }} className="space-y-8 max-w-[440px]">
               <p className="text-[16px] leading-[1.8] text-[var(--muted)]">
                  We strictly limit our curatorial practice to five major commissions per annum. This ensures that your brand receives the architectural depth and intellectual rigor it requires.
               </p>
               <div className="pt-8 border-t border-[rgba(198,169,107,0.15)]">
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--subtle)]">Curatorial Status</span>
                     <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)]">3 of 5 Available</span>
                  </div>
                  <div className="w-full h-[1px] bg-[var(--surface-high)] relative overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "40%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="absolute inset-0 bg-[var(--gold)]" 
                     />
                  </div>
               </div>
            </motion.div>
          </div>
          
          <motion.div {...revealProps} transition={{ ...revealProps.transition, delay: 0.3 }} className="bg-[var(--surface-dim)] p-8 lg:p-20 relative">
             <div className="absolute top-0 right-0 p-8">
                <Hexagon size={40} strokeWidth={0.5} className="text-[var(--gold)] opacity-20" />
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                {[
                  { label: "Principal Name", placeholder: "e.g. Alexander Vance" },
                  { label: "Institution", placeholder: "e.g. Vance & Co." },
                  { label: "Archival Email", placeholder: "e.g. vance@archival.co" },
                  { label: "Geographic Region", placeholder: "e.g. EMEA / London" }
                ].map((input, i) => (
                  <div key={i} className="input-line group">
                    <input type="text" placeholder={input.placeholder} className="peer" />
                    <label className="peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs transition-all uppercase tracking-[0.2em]">{input.label}</label>
                    <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[var(--gold)] transition-all duration-700 group-focus-within:w-full" />
                  </div>
                ))}
                
                <div className="md:col-span-2 input-line group">
                   <textarea placeholder="Describe the ambition of this commission..." className="peer min-h-[160px]" />
                   <label className="peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs transition-all uppercase tracking-[0.2em]">Project Ambition</label>
                   <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[var(--gold)] transition-all duration-700 group-focus-within:w-full" />
                </div>

                <div className="md:col-span-2 space-y-12 pt-12">
                   <div className="flex items-center gap-6">
                      <div className="w-4 h-4 rounded-full border border-[var(--gold)] flex items-center justify-center">
                         <div className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.15em] text-[var(--muted)]">I acknowledge the exclusivity of the curate protocol.</p>
                   </div>
                   
                   <button 
                    className="group relative w-full py-10 overflow-hidden transition-all duration-1000 hover:scale-[1.01] cursor-none"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  >
                    <div className="absolute inset-0 bg-gold transform translate-y-full group-hover:translate-y-0 transition-transform duration-1000 ease-[var(--ease-premium)]" />
                    <div className="absolute inset-0 border border-gold/30 group-hover:border-gold" />
                    <span className="relative z-10 text-[12px] uppercase tracking-[0.6em] text-gold group-hover:text-void transition-colors duration-700">Send Enquiry</span>
                  </button>
                </div>
             </div>
          </motion.div>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[var(--void)]" style={{ padding: `clamp(60px, 8vw, 100px) var(--page-padding)` }}>
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-20 opacity-40 hover:opacity-100 transition-opacity duration-1000">
           <div className="max-w-[300px]">
              <div className="font-serif text-2xl mb-6">U<span className="text-[var(--gold)]">I</span>C</div>
              <p className="text-[11px] leading-[1.8] uppercase tracking-[0.1em] text-[var(--subtle)]">The world’s first archival digital curator for high-prestige brands and institutions.</p>
           </div>
           <div className="flex flex-wrap gap-12 lg:gap-32">
              {['Instagram', 'Archive', 'Protocol', 'Privacy'].map(link => (
                <a key={link} href="#" className="text-[10px] uppercase tracking-[0.3em] text-[var(--muted)] hover:text-[var(--gold)] transition-colors">{link}</a>
              ))}
           </div>
           <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--subtle)]">© 2026 Studio UIC</p>
        </div>
      </footer>
    </div>
  );
}
