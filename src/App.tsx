import { motion } from 'framer-motion';
import { ArrowRight, Menu, X, CheckCircle2, MessageSquare, Heart, Shield, Users } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <div className="min-h-screen bg-brand-ivory flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-ivory/80 backdrop-blur-md border-b border-brand-navy/5">
        <div className="max-w-[1024px] mx-auto px-12 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/Gf7xzLf9/1776874669557.png" 
              alt="Hey Man Logo" 
              className="h-14 w-auto object-contain" 
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-brand-gray hover:text-brand-navy transition-colors font-medium text-[16px]"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-brand-navy text-white font-bold py-3 px-6 rounded-[8px] text-[15px] ml-4 hover:opacity-90 transition-all flex items-center gap-2 group shadow-lg">
              Find Help
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-brand-navy"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-brand-ivory border-b border-brand-navy/5 px-6 py-8 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-brand-gray hover:text-brand-navy transition-colors font-medium text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-brand-sky text-brand-navy font-bold py-3 px-6 rounded-[8px]">
              Find Help
            </button>
          </motion.nav>
        )}
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="max-w-[1024px] mx-auto px-12 py-20 lg:py-32">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            {/* Left Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-start"
            >
              <h1 className="text-[56px] leading-[1.1] text-brand-navy mb-6 font-serif">
                You don't have to go through <span className="text-brand-sky italic">this alone</span>
              </h1>
              <p className="text-brand-slate text-[18px] mb-8 max-w-[600px] leading-[1.6]">
                We are a community of men supporting men. Talk to someone who understands, without any judgment.
              </p>
              <button className="bg-brand-navy text-white font-semibold py-4 px-8 rounded-[8px] text-[16px] flex items-center gap-3 hover:opacity-90 transition-all group shadow-xl">
                Find Help
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Stats Section */}
              <div className="mt-16 flex gap-12 text-brand-slate">
                <div>
                  <div className="font-extrabold text-[24px] text-brand-navy leading-none mb-2">2.4k+</div>
                  <div className="text-[12px] uppercase tracking-[0.1em] opacity-80 font-bold">Members</div>
                </div>
                <div>
                  <div className="font-extrabold text-[24px] text-brand-navy leading-none mb-2">24/7</div>
                  <div className="text-[12px] uppercase tracking-[0.1em] opacity-80 font-bold">Support</div>
                </div>
                <div>
                  <div className="font-extrabold text-[24px] text-brand-navy leading-none mb-2">100%</div>
                  <div className="text-[12px] uppercase tracking-[0.1em] opacity-80 font-bold">Private</div>
                </div>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/3] w-full rounded-[24px] overflow-hidden bg-brand-navy/5 shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200" 
                alt="Two men talking supportively" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-white py-32 lg:py-48 border-y border-brand-navy/5 overflow-hidden">
          <div className="max-w-[1024px] mx-auto px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <h2 className="text-4xl lg:text-6xl mb-8 leading-tight">Breaking the Stigma</h2>
              <div className="max-w-[480px]">
                <p className="text-brand-slate text-lg leading-relaxed mb-6">
                  HEY MAN was founded on a simple principle: men need a space to be vulnerable. In a society that often tells us to "man up," we're here to tell you it's okay to reach out.
                </p>
                <p className="text-brand-slate text-lg leading-relaxed">
                  Whether you're struggling with anxiety, work stress, or just feeling lost, our network is here for you.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-brand-navy/5 shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200" 
                alt="Two men connecting" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-brand-ivory">
          <div className="max-w-[1024px] mx-auto px-12">
            <h2 className="text-4xl lg:text-5xl text-center mb-16">Your path to support</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Find your match', desc: 'Match with a mentor who has been there.' },
                { step: '02', title: 'Start talking', desc: 'Secure, private chat or video calls whenever you need them.' },
                { step: '03', title: 'Grow together', desc: 'Join local meetups and group discussions.' }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-[24px] shadow-sm border border-brand-navy/5"
                >
                  <span className="text-brand-sky font-serif text-4xl font-black mb-6 block">{item.step}</span>
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-brand-slate leading-relaxed text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 bg-brand-navy text-white">
          <div className="max-w-[1024px] mx-auto px-12 relative">
            <h2 className="text-4xl lg:text-5xl text-center mb-16 font-serif">Men like you</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { quote: "I thought talking about my depression was a sign of weakness. Hey Man showed me it was the bravest thing I could do.", author: "James, 34" },
                { quote: "Having a mentor who actually understood the pressure changed my life.", author: "Marcus, 42" }
              ].map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 p-10 rounded-[24px] backdrop-blur-sm border border-white/10 italic"
                >
                  <p className="text-xl mb-8 leading-normal font-serif">"{t.quote}"</p>
                  <span className="not-italic font-bold text-brand-sky text-sm tracking-wide">— {t.author}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-brand-navy/5">
        <div className="max-w-[1024px] mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <img 
            src="https://i.ibb.co/Gf7xzLf9/1776874669557.png" 
            alt="Hey Man Logo" 
            className="h-14 w-auto object-contain" 
          />
          <div className="flex gap-8 text-brand-gray text-[12px] uppercase tracking-wider font-bold">
            <a href="#" className="hover:text-brand-navy transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-navy transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-navy transition-colors">Contact</a>
          </div>
          <p className="text-brand-slate text-[12px] opacity-60">© 2024 Hey Man Mental Health. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}