import { motion } from "framer-motion";
import { Briefcase, GraduationCap, School } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { profile } from "../data/profile";

const iconMap = {
  work: Briefcase,
  university: GraduationCap,
  school: School,
};

const Timeline = () => {
  const { isId, language } = useLanguage();

  return (
    <section className="py-20 md:py-24 px-4 sm:px-6 bg-brand-black relative overflow-hidden" id="timelines">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-brand-blue-light font-mono mb-2 block tracking-wider text-xs sm:text-sm md:text-base">
            {isId ? "02. / PERJALANAN SAYA" : "02. / MY JOURNEY"}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-cream">
            {isId ? "Timeline " : "Experience "}
            <span className="text-brand-blue-light">{isId ? "Pengalaman" : "Timeline"}</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 sm:left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/15 -translate-x-1/2" />

          <div className="space-y-10 sm:space-y-12">
            {profile.timelineEntries.map((exp, index) => {
              const Icon = iconMap[exp.iconType] || Briefcase;
              const isWork = exp.kind === "work";

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-0 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-full md:w-1/2 pl-16 sm:pl-20 md:pl-0 md:px-10">
                    <div
                      className={`bg-white/[0.04] border border-white/10 p-5 sm:p-6 rounded-2xl hover:border-brand-blue-light/40 transition-colors text-left ${
                        index % 2 === 0 ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      <span className="inline-block px-3 py-1 rounded-md bg-brand-black border border-white/15 text-brand-blue-light text-xs font-mono mb-3">
                        {exp.period[language]}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-brand-cream">
                        {exp.title[language]}
                      </h3>
                      <h4 className="text-slate-300 font-medium text-sm sm:text-base mb-3">
                        {exp.organization}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {exp.summary[language]}
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-6 sm:left-8 md:left-1/2 -translate-x-1/2 top-0 flex items-center justify-center">
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full border-4 border-brand-black flex items-center justify-center text-white z-10 ${
                        isWork ? "bg-indigo-600" : "bg-brand-blue-dark"
                      }`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="w-full md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
