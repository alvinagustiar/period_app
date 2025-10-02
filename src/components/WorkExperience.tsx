"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";

const WorkExperience = () => {
  return (
    <section id="work" className="section bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Pengalaman Kerja</h2>
          <p className="section-subtitle">Ringkasan perjalanan karier saya</p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-700" />
          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                {/* dot */}
                <div className="absolute left-1/2 -translate-x-1/2 top-3 w-3 h-3 rounded-full bg-orange-400 border-4 border-slate-800" />

                <div className="w-full max-w-[calc(50%-16px)]">
                  <div className="card p-5 hover:border-orange-400/40">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-white font-semibold">{exp.title}</h3>
                      <span className="text-xs text-orange-400 font-medium">{exp.period}</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-3">{exp.company}</p>
                    <ul className="space-y-1">
                      {exp.description.slice(0,3).map((d, idx) => (
                        <li key={idx} className="text-slate-300 text-sm">• {d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
