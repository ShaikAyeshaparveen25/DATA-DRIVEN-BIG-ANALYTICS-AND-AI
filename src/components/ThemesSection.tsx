import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Zap, Cpu, Leaf, Building2, Microscope, Waves, Monitor, HeartPulse, ChevronRight } from "lucide-react";

const tracks = [
  { icon: Cpu, title: "Intelligent Systems & AI-Driven Software Engineering", desc: "Architectures and methodologies for building intelligent, adaptive software systems.", color: "#1A56DB", gradient: "from-blue-600 to-indigo-600" },
  { icon: Microscope, title: "Machine Learning, Deep Learning & Data Science Applications", desc: "Applied ML and data science solutions across research, industry, and society.", color: "#7C3AED", gradient: "from-violet-500 to-purple-600" },
  { icon: Monitor, title: "Cloud Computing, Edge Computing & Distributed Systems", desc: "Scalable, resilient compute and data platforms from cloud to edge.", color: "#DC2626", gradient: "from-red-500 to-rose-500" },
  { icon: Building2, title: "Cybersecurity, Privacy & Network Engineering", desc: "Secure-by-design systems, trustworthy networks, and privacy-preserving technologies.", color: "#0891B2", gradient: "from-cyan-500 to-teal-500" },
  { icon: Zap, title: "Internet of Things (IoT) & Embedded Systems", desc: "Connected devices, sensor networks, real-time computing, and embedded intelligence.", color: "#D97706", gradient: "from-amber-500 to-orange-500" },
  { icon: Waves, title: "Big Data Analytics & Knowledge Engineering", desc: "Data pipelines, analytics, and knowledge-driven decision support systems.", color: "#2563EB", gradient: "from-blue-500 to-sky-500" },
  { icon: HeartPulse, title: "Human-Computer Interaction & User Experience Design", desc: "Human-centered interfaces, accessibility, usability, and interaction design.", color: "#DB2777", gradient: "from-pink-500 to-fuchsia-500" },
  { icon: Leaf, title: "Blockchain Technology & Decentralized Applications", desc: "Distributed ledgers, smart contracts, and decentralized application ecosystems.", color: "#059669", gradient: "from-emerald-500 to-green-600" },
  { icon: Zap, title: "Software Testing, DevOps & Agile Methodologies", desc: "Quality assurance, CI/CD, automation, and agile software delivery practices.", color: "#D97706", gradient: "from-amber-500 to-orange-500" },
  { icon: Monitor, title: "Computer Vision, Natural Language Processing & Generative AI", desc: "Perception, language intelligence, and foundation-model-driven AI applications.", color: "#DC2626", gradient: "from-red-500 to-rose-500" },
];

const ThemesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="section-padding gradient-section relative" ref={ref}>
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-3 text-gray-900">
            Key Themes & <span className="text-gradient-blue">Research Tracks</span>
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            Explore cutting-edge research domains shaping the future of engineering and sustainability.
          </p>
        </motion.div>

        {/* Interactive numbered list with hover expand */}
        <div className="grid md:grid-cols-2 gap-3">
          {tracks.map((t, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 cursor-default group hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                {/* Number + icon */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center shadow-md transition-transform duration-300 ${isHovered ? "scale-110" : ""}`}>
                  <t.icon className="w-6 h-6 text-white" strokeWidth={1.8} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-bold text-gray-300">0{i + 1}</span>
                    <h3 className="font-bold text-sm text-gray-900 truncate">{t.title}</h3>
                  </div>
                  <p className={`text-xs text-gray-500 leading-relaxed transition-all duration-300 ${isHovered ? "max-h-20 opacity-100" : "max-h-0 opacity-0 md:max-h-20 md:opacity-100"}`}>{t.desc}</p>
                </div>

                <ChevronRight className={`w-4 h-4 text-gray-300 flex-shrink-0 mt-1 transition-all duration-300 ${isHovered ? "translate-x-0.5" : ""}`} style={isHovered ? { color: t.color } : {}} />

                {/* Left accent bar */}
                <div className="absolute left-0 top-0 w-[3px] h-0 group-hover:h-full rounded-l-xl transition-all duration-500" style={{ background: t.color }} />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-8">
          <p className="text-sm text-gray-400">
            All topics related to engineering, technology & sustainability are welcome.{" "}
            <a href="#registration" className="text-[#1A56DB] font-medium hover:underline">Submit your abstract →</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ThemesSection;
