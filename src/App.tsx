import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Database,
  TrendingUp,
  Zap,
  Mail,
  Linkedin,
  MapPin
} from 'lucide-react';
import userPhoto from './assets/sruthy.jpg';

const App = () => {
  useEffect(() => {
    // Inject Unicorn Studio script correctly
    if (!window.UnicornStudio) {
      window.UnicornStudio = { isInitialized: false };
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.2/dist/unicornStudio.umd.js";
      script.onload = () => {
        if (!window.UnicornStudio.isInitialized) {
          window.UnicornStudio.init().then(() => {
            window.UnicornStudio.isInitialized = true;
          });
        }
      };
      (document.head || document.body).appendChild(script);
    } else if (window.UnicornStudio.isInitialized) {
      // Re-init if already loaded (for hot reloads)
      window.UnicornStudio.init();
    }
  }, []);

  const dataImpact = [
    { value: '1.2M+', label: 'Rows Processed Daily', sub: 'High-scale retail pipeline management.' },
    { value: '40%', label: 'Infrastructure Gains', sub: 'Automation of logistics decision-making.' },
    { value: '15+', label: 'Brands Transformed', sub: 'Strategic growth through data storytelling.' }
  ];

  const experience = [
    { role: 'Senior Data Lead', company: 'Global Logistics', date: '2023 - 2026', impact: 'Built end-to-end analytics ecosystems for supply chain optimization.' },
    { role: 'Analytics Strategist', company: 'Growth Partners', date: '2021 - 2023', impact: 'Influenced market-entry strategies using sentiment analysis and CRM data.' }
  ];

  return (
    <div className="min-h-screen">
      {/* Unicorn Studio Global Background */}
      <div
        data-us-project="Tmt9ml0uemeRTAX77yLz"
        className="unicorn-container"
      ></div>

      <div className="minimal-wrapper">
        <nav>
          <div className="font-bold tracking-tighter text-lg">S. MURALI</div>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="mailto:sruthy@murali.com" className="text-black">Contact</a>
          </div>
        </nav>

        <main>
          {/* HERO SECTION */}
          <section className="hero-min">
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={userPhoto}
              alt="Sruthy Murali"
              className="square-photo"
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <h1>
                Solving growth through <br />
                <span className="text-muted">clean data architecting.</span>
              </h1>
              <p>
                Senior Data Architect and PGDM Analytics graduate. I transform complex operational datasets into high-impact business strategies for Retail, Supply Chain, and Logistics.
              </p>
            </motion.div>
          </section>

          {/* DATA IMPACT SECTION */}
          <section id="impact" className="border-t border-slate-100">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <h2 className="text-sm font-bold uppercase tracking-widest text-muted">Core Data Impact</h2>
              <div className="text-xs font-mono text-muted">AESTHETIC: MINIMAL // FOCUS: DATA</div>
            </div>

            <div className="metric-grid">
              {dataImpact.map((item, id) => (
                <div key={id} className="metric-item">
                  <span className="metric-number">{item.value}</span>
                  <span className="metric-label">{item.label}</span>
                  <p className="text-sm text-muted mt-2">{item.sub}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CAREER TIMELINE */}
          <section id="work" className="mt-20">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted mb-8">Career Focus</h2>
            {experience.map((job, id) => (
              <div key={id} className="career-row group cursor-default">
                <div className="max-w-xl">
                  <h3 className="text-2xl font-bold">{job.role}</h3>
                  <p className="text-muted text-sm mt-1 uppercase tracking-wide font-medium">{job.company}</p>
                  <p className="mt-4 text-slate-600 leading-relaxed">{job.impact}</p>
                </div>
                <div className="career-meta">
                  <span className="text-muted font-mono text-xs">{job.date}</span>
                  <div className="mt-4 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={20} className="text-slate-400" />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* SKILLS SECTION */}
          <section className="py-24 grid grid-cols-1 md:grid-cols-2 gap-20 border-t border-slate-100">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter mb-6">Technical Infrastructure</h2>
              <p className="text-muted">Building robust, scalable data ecosystems using modern stacks for enterprises.</p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-muted block mb-4">Analytics Stack</span>
                <ul className="text-sm font-medium space-y-3">
                  <li>Power BI Dashboarding</li>
                  <li>Advanced Excel Modeling</li>
                  <li>Impact Growth Mapping</li>
                </ul>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-muted block mb-4">Domain Focus</span>
                <ul className="text-sm font-medium space-y-3">
                  <li>Retail & FMCG Strategy</li>
                  <li>Supply Chain Optimization</li>
                  <li>Market Sentiment Data</li>
                </ul>
              </div>
            </div>
          </section>

          {/* FINAL FOOTER */}
          <footer className="py-20 flex justify-between items-center border-t border-slate-100">
            <div className="flex gap-8">
              <a href="#"><Linkedin size={20} className="text-slate-400 hover:text-black transition-colors" /></a>
              <a href="#"><Mail size={20} className="text-slate-400 hover:text-black transition-colors" /></a>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted">
              SRUTHY M. // DATA ARCHITECT © 2026
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
