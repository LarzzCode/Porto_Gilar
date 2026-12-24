import { useEffect } from "react";
import {
  BriefcaseBusiness,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { profile } from "../data/profile";
import { usePageMeta } from "../hooks/usePageMeta";
import SubpageTopBar from "./SubpageTopBar";
import Footer from "./Footer";

const Resume = () => {
  const { isId, language } = useLanguage();

  const copy = isId
    ? {
        metaDesc:
          "Resume Gilar Wahiditya Eka Putra: pengalaman administrasi, pengadaan E-Katalog, pendidikan Sistem Informasi, dan keahlian web development.",
        back: "Kembali ke Portfolio",
        downloadPdf: "Simpan PDF / Cetak",
        label: "RESUME / PROFIL",
        intro:
          "Profesional administrasi yang sistematis dengan pengalaman praktis dalam pengelolaan database, pengadaan E-Katalog, dan operasional client institusi. Saya menggabungkan ketelitian administrasi dengan pengetahuan Sistem Informasi untuk membangun workflow data yang terstruktur dan solusi digital yang praktis.",
        experience: "Pengalaman Kerja",
        education: "Pendidikan",
        skills: "Keahlian Utama",
        techStack: "Teknologi & Perangkat Kerja",
        devLabel: "Pengembangan Web",
        opsLabel: "Operasional & Desain",
      }
    : {
        metaDesc:
          "Resume of Gilar Wahiditya Eka Putra: administrative operations, E-Katalog procurement, Information Systems studies, and web development skills.",
        back: "Back to Portfolio",
        downloadPdf: "Download PDF / Print",
        label: "RESUME / PROFILE",
        intro:
          "A systematic administrative professional with practical experience in database management, E-Katalog procurement, and corporate client operations. I combine administrative precision with Information Systems knowledge to build structured data workflows and practical digital solutions.",
        experience: "Work Experience",
        education: "Education",
        skills: "Core Skills",
        techStack: "Technical Stack & Tools",
        devLabel: "Web Development",
        opsLabel: "Operations & Design",
      };

  usePageMeta({
    title: "Resume | Gilar Wahiditya",
    description: copy.metaDesc,
    path: "/resume",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-slate-200 print:min-h-0 print:bg-white print:text-slate-900">
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-4 sm:px-6 py-8 sm:py-12 print:p-0"
      >
        <div className="max-w-5xl mx-auto print:max-w-none">
          <SubpageTopBar
            backTo="/"
            backLabel={copy.back}
            extraActions={
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
              >
                <Printer size={16} aria-hidden="true" />
                <span>{copy.downloadPdf}</span>
              </button>
            }
          />

          <section className="resume-sheet rounded-3xl border border-white/15 bg-white/[0.04] overflow-hidden print:rounded-none print:border-0 print:bg-white print:shadow-none">
            <header className="resume-header p-6 sm:p-10 md:p-12 border-b border-white/10 print:border-slate-300 print:px-0 print:pt-0 print:pb-4">
              <p className="text-indigo-300 font-mono text-xs sm:text-sm tracking-wider mb-3 print:text-slate-600 print:mb-1 print:text-[10px]">
                {copy.label}
              </p>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight print:text-slate-950 print:text-3xl">
                {profile.fullName}
              </h1>
              <p className="mt-5 max-w-3xl text-slate-300 leading-relaxed print:text-slate-700 print:mt-2 print:text-[11px] print:leading-snug print:max-w-none">
                {copy.intro}
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-8 text-sm print:grid-cols-3 print:gap-x-4 print:gap-y-1 print:mt-3 print:text-[10px]">
                <a
                  href={`mailto:${profile.email}`}
                  className="min-h-[44px] print:min-h-0 flex items-center gap-2 text-slate-200 hover:text-white print:text-slate-800"
                >
                  <Mail size={16} aria-hidden="true" className="shrink-0 print:w-3 print:h-3" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <a
                  href={profile.phoneHref}
                  className="min-h-[44px] print:min-h-0 flex items-center gap-2 text-slate-200 hover:text-white print:text-slate-800"
                >
                  <Phone size={16} aria-hidden="true" className="shrink-0 print:w-3 print:h-3" />
                  <span>{profile.phoneDisplay}</span>
                </a>
                <span className="min-h-[44px] print:min-h-0 flex items-center gap-2 text-slate-200 print:text-slate-800">
                  <MapPin size={16} aria-hidden="true" className="shrink-0 print:w-3 print:h-3" />
                  <span>{profile.location.short[language]}</span>
                </span>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] print:min-h-0 flex items-center gap-2 text-slate-200 hover:text-white print:text-slate-800"
                >
                  <Linkedin size={16} aria-hidden="true" className="shrink-0 print:w-3 print:h-3" />
                  <span>linkedin.com/in/gilarwdy</span>
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] print:min-h-0 flex items-center gap-2 text-slate-200 hover:text-white print:text-slate-800"
                >
                  <Github size={16} aria-hidden="true" className="shrink-0 print:w-3 print:h-3" />
                  <span>github.com/{profile.githubUsername}</span>
                </a>
                <a
                  href={`${profile.siteUrl}/`}
                  className="min-h-[44px] print:min-h-0 flex items-center gap-2 text-slate-200 hover:text-white print:text-slate-800"
                >
                  <Globe2 size={16} aria-hidden="true" className="shrink-0 print:w-3 print:h-3" />
                  <span>{profile.siteDisplay}</span>
                </a>
              </div>
            </header>

            <div className="p-6 sm:p-10 md:p-12 space-y-12 print:px-0 print:py-4 print:space-y-5">
              <section className="resume-section">
                <div className="flex items-center gap-3 mb-6 print:mb-2.5 print:gap-2 print:border-b print:border-slate-300 print:pb-1">
                  <BriefcaseBusiness
                    className="text-indigo-300 print:text-slate-800 print:w-4 print:h-4"
                    size={22}
                    aria-hidden="true"
                  />
                  <h2 className="text-2xl font-bold text-white print:text-slate-950 print:text-sm print:uppercase print:tracking-wider">
                    {copy.experience}
                  </h2>
                </div>
                <div className="space-y-8 print:space-y-3.5">
                  {profile.workExperience.map((item) => (
                    <article
                      key={item.id}
                      className="resume-item grid md:grid-cols-[180px_1fr] gap-3 md:gap-8 print:grid-cols-[125px_1fr] print:gap-4"
                    >
                      <p className="text-sm text-slate-300 font-mono print:text-slate-600 print:text-[10px] print:pt-0.5">
                        {item.period[language]}
                      </p>
                      <div>
                        <h3 className="text-lg font-bold text-white print:text-slate-950 print:text-xs">
                          {item.company}
                        </h3>
                        <p className="text-indigo-300 text-sm font-semibold mt-1 print:text-slate-700 print:text-[10.5px] print:mt-0.5">
                          {item.role[language]}
                        </p>
                        <ul className="mt-4 space-y-3 text-slate-300 leading-relaxed list-disc pl-5 print:mt-1.5 print:space-y-1 print:text-slate-800 print:text-[10.5px] print:leading-snug print:pl-4">
                          {item.points[language].map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="resume-section">
                <div className="flex items-center gap-3 mb-6 print:mb-2.5 print:gap-2 print:border-b print:border-slate-300 print:pb-1">
                  <GraduationCap
                    className="text-indigo-300 print:text-slate-800 print:w-4 print:h-4"
                    size={24}
                    aria-hidden="true"
                  />
                  <h2 className="text-2xl font-bold text-white print:text-slate-950 print:text-sm print:uppercase print:tracking-wider">
                    {copy.education}
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 print:grid-cols-2 print:gap-3">
                  {profile.education.map((edu) => (
                    <div
                      key={edu.id}
                      className="resume-item rounded-2xl border border-white/15 bg-black/30 p-5 print:rounded-lg print:border-slate-300 print:bg-white print:p-3"
                    >
                      <p className="text-xs font-mono text-slate-300 print:text-slate-600 print:text-[10px]">
                        {edu.period[language]}
                      </p>
                      <h3 className="text-white font-bold mt-2 print:text-slate-950 print:text-xs print:mt-1">
                        {edu.institution}
                      </h3>
                      <p className="text-slate-300 text-sm mt-1 print:text-slate-700 print:text-[10.5px] print:mt-0.5">
                        {edu.degree[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="resume-section">
                <h2 className="text-2xl font-bold text-white mb-5 print:text-slate-950 print:text-sm print:uppercase print:tracking-wider print:mb-2.5 print:border-b print:border-slate-300 print:pb-1">
                  {copy.skills}
                </h2>
                <div className="flex flex-wrap gap-2.5 print:gap-1.5">
                  {profile.coreSkills[language].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-200 text-sm font-medium print:rounded-md print:border-slate-300 print:bg-slate-100 print:text-slate-900 print:px-2.5 print:py-1 print:text-[10px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/10 grid sm:grid-cols-2 gap-4 print:mt-3 print:pt-3 print:border-slate-200 print:grid-cols-2 print:gap-3">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 print:text-slate-600 print:text-[9.5px] print:mb-1">
                      {copy.techStack} — {copy.devLabel}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed print:text-slate-800 print:text-[10px] print:leading-snug">
                      {profile.devStack.map((item) => item.name).join(" · ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 print:text-slate-600 print:text-[9.5px] print:mb-1">
                      {copy.opsLabel}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed print:text-slate-800 print:text-[10px] print:leading-snug">
                      {profile.workflowTools[language].join(" · ")}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Resume;
