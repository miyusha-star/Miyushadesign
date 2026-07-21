import { Mail, Phone, MapPin, Linkedin, Github, Briefcase, Award, Code, Palette, Globe, Server, Layout, Users, FolderOpen, Sparkles, Lightbulb, ExternalLink } from 'lucide-react';

// Images from public/assets/
const profileImage = '/assets/profile.png';
const heroImage = '/assets/hero.svg';
const projectImage2 = '/assets/project.png';
const meetMiyuImage = '/assets/meet-miyu.png';
const vfitterLogo = '/assets/vfitter-logo.png';
const artaImage = '/assets/arta-logo.png';
const crystalEdgeImage = '/assets/crystal-edge-glass.jpg';
const miyushaLogo = '/assets/miyusha-logo.png';
const miyushaMdIcon = '/assets/miyusha-md-icon.png';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    document.title = 'Miyuweb.com | Full-Stack Developer & UI/UX Designer';
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="bg-slate-900 text-white p-10 rounded-t-xl relative overflow-hidden shadow-lg">
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Left Content */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                  {/* Profile Image */}
                  <div className="flex-shrink-0">
                    <img 
                      src={profileImage} 
                      alt="Miyusha Design" 
                      className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover border-2 border-slate-700 shadow-lg"
                    />
                  </div>
                  
                  {/* Name and Title */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="mb-4">
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                        <img
                          src={miyushaMdIcon}
                          alt=""
                          aria-hidden="true"
                          className="h-8 w-8 md:h-9 md:w-9 object-contain flex-shrink-0 rounded-sm"
                        />
                        <h1 className="text-4xl font-semibold tracking-tight">Miyusha Design</h1>
                      </div>
                      <p className="text-sm text-slate-400 tracking-wide mb-2">Miyuweb.com</p>
                      <div className="h-0.5 bg-slate-600 w-24 rounded-full mx-auto md:mx-0"></div>
                    </div>
                    <p className="text-xl text-slate-200 mb-4 font-medium">Full-Stack Web Developer & UI/UX Designer</p>
                    <p className="text-slate-300 text-base max-w-2xl leading-relaxed">
                      I design and develop modern, user-friendly websites by combining clean UI/UX design with powerful frontend and backend development.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              <a href="mailto:miyushgg@gmail.com" className="flex items-center gap-3 bg-slate-800/80 px-4 py-3 rounded-lg hover:bg-slate-700/80 transition-colors cursor-pointer border border-slate-700/50">
                <div className="bg-slate-700 p-2 rounded">
                  <Mail className="w-5 h-5 text-slate-300" />
                </div>
                <span className="text-sm text-slate-200">miyushgg@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 bg-slate-800/80 px-4 py-3 rounded-lg border border-slate-700/50">
                <div className="bg-slate-700 p-2 rounded">
                  <MapPin className="w-5 h-5 text-slate-300" />
                </div>
                <span className="text-sm text-slate-200">Ontario, Canada</span>
              </div>
              <a href="https://www.linkedin.com/in/miyusha-o-84b177308?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-slate-800/80 px-4 py-3 rounded-lg hover:bg-slate-700/80 transition-colors cursor-pointer border border-slate-700/50">
                <div className="bg-slate-700 p-2 rounded">
                  <Linkedin className="w-5 h-5 text-slate-300" />
                </div>
                <span className="text-sm text-slate-200">linkedin.com/in/miyusha-o-84b177308</span>
              </a>
              <a href="https://tiktok.com/@niushwa" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-slate-800/80 px-4 py-3 rounded-lg hover:bg-slate-700/80 transition-colors cursor-pointer border border-slate-700/50">
                <div className="bg-slate-700 p-2 rounded">
                  <Github className="w-5 h-5 text-slate-300" />
                </div>
                <span className="text-sm text-slate-200">tiktok.com/@niushwa</span>
              </a>
            </div>
              </div>

              {/* Hero Image - Right Side */}
              <div className="hidden lg:block flex-shrink-0 w-80 relative group">
                {/* Decorative glow behind the hero */}
                <div
                  aria-hidden
                  className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-emerald-400/20 via-sky-400/15 to-violet-400/20 blur-2xl opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div
                  aria-hidden
                  className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-400/20 via-sky-400/20 to-violet-400/20 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100"
                />

                <img
                  src={heroImage}
                  alt="Modern Website Design"
                  className="relative z-10 w-full h-full object-cover rounded-2xl border border-slate-700 shadow-lg transition-transform duration-500 group-hover:scale-[1.02] group-hover:-rotate-[1deg]"
                />

                {/* Tiny label overlay */}
                <div className="absolute bottom-5 left-5 z-20 inline-flex items-center gap-2 rounded-xl border border-slate-700/50 bg-slate-900/60 px-3 py-2 text-xs font-medium text-white shadow-lg backdrop-blur">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Design. Build. Ship.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-b-xl shadow-lg overflow-hidden border border-slate-200">
          <div className="p-8 md:p-10">
            {/* About Me */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-3 rounded-xl shadow-lg">
                  <Code className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">About Me</h2>
                  <p className="text-slate-500 text-sm mt-0.5">Passion, craft, and impact</p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50/80 p-6 md:p-8">
                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-400/5 rounded-bl-full" aria-hidden />
                <div className="relative">
                  <p className="text-slate-700 leading-relaxed mb-4 text-base md:text-lg">
                    I am a passionate web developer and UI/UX designer with experience in both frontend and backend development.
                    I build complete websites from concept to deployment, focusing on clean design, usability, and performance.
                  </p>
                  <p className="text-slate-700 leading-relaxed text-base md:text-lg">
                    I enjoy turning ideas into real digital products and creating interfaces that are simple, modern, and user-focused.
                    My goal is to design and develop websites that are both visually attractive and technically strong.
                  </p>
                </div>
              </div>
            </section>

            {/* What I Do - Featured Skills */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-3 rounded-xl shadow-lg">
                  <Layout className="w-6 h-6 text-sky-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">What I Do</h2>
                  <p className="text-slate-500 text-sm mt-0.5">End-to-end design and development</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="group p-6 rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">Frontend Development</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    Build responsive and interactive user interfaces using modern web technologies.
                    Transform designs into pixel-perfect, accessible web applications.
                  </p>
                </div>

                <div className="group p-6 rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                    <Server className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">Backend Development</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    Create server-side applications, APIs, and databases.
                    Handle authentication, data management, and business logic efficiently.
                  </p>
                </div>

                <div className="group p-6 rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 hover:border-violet-400 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors">
                    <Palette className="w-6 h-6 text-violet-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-violet-700 transition-colors">UI/UX Design</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    Design user-friendly interfaces, wireframes, and prototypes.
                    Focus on usability, clarity, and modern visual design.
                  </p>
                </div>

                <div className="group p-6 rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                    <Briefcase className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-amber-700 transition-colors">Full Website Creation</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    Develop complete websites from idea to deployment.
                    Deliver professional and functional websites tailored to client needs.
                  </p>
                </div>
              </div>
            </section>

            {/* Professional Experience */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-3 rounded-xl shadow-lg">
                  <Briefcase className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Professional Experience</h2>
                  <p className="text-slate-500 text-sm mt-0.5">Where I’ve contributed</p>
                </div>
              </div>

              {/* VFitter University */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors mb-6 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img 
                    src={vfitterLogo}
                    alt="VFitter University"
                    className="w-16 h-16 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900 mb-1">Business Operations & Growth Support</h3>
                    <p className="text-slate-700 text-base font-medium">VFitter University</p>
                    <p className="text-slate-500 text-sm mt-1">Education Technology Startup</p>
                  </div>
                </div>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Worked closely with founder and technical leadership on startup operations and growth initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Supported operations, outreach, and internal execution across multiple early-stage initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Contributed to communication and coordination between stakeholders in lean startup environment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Assisted with project organization, presentation materials, and collaboration initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Gained direct exposure to practical skill-building programs and startup-style learning environments.</span>
                  </li>
                </ul>
              </div>

              {/* Arta Collaboration */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img 
                    src={artaImage}
                    alt="Arta"
                    className="w-16 h-16 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900 mb-1">Project Coordination & Collaboration</h3>
                    <p className="text-slate-700 text-base font-medium">Arta</p>
                    <p className="text-slate-500 text-sm mt-1">Creative & Culture-Focused Platform</p>
                  </div>
                </div>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Supported coordination and preparation for culture-focused collaboration initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Assisted with presentation materials and project organization for stakeholder communications.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Contributed to collaboration initiatives involving major global marketplace brands.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Facilitated communication between creative teams and project stakeholders.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Event Experience */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-slate-800 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-900">Event Experience</h2>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 transition-colors">
                <div className="h-48 overflow-hidden bg-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1768508948485-a7adc1f3427f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBuZXR3b3JraW5nJTIwZXZlbnQlMjBidXNpbmVzc3xlbnwxfHx8fDE3NzAxNDc2MjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Kinsocial Networking Event"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-1">Web Contributor – Miyusha Design</h3>
                      <p className="text-slate-700 text-base font-medium">Kinsocial Networking Event</p>
                      <p className="text-slate-500 text-sm mt-1">33 Bloor St W, Toronto</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Represented Miyusha Design at a professional networking event.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Contributed to small frontend website updates and content adjustments.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Assisted with UI layout improvements and design refinements.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Supported the digital presence of the event.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Collaborated with team members and event participants.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-3 rounded-xl shadow-lg">
                  <FolderOpen className="w-6 h-6 text-rose-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Projects</h2>
                  <p className="text-slate-500 text-sm mt-0.5">Selected work</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Crystal Edge Glass */}
                <div className="group bg-slate-50 border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 transition-colors">
                  <div className="relative h-56 md:h-64 bg-slate-200 overflow-hidden">
                    <img
                      src={crystalEdgeImage}
                      alt="Crystal Edge Glass — premium glass installation website"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="font-semibold text-white text-lg tracking-tight drop-shadow-sm">Crystal Edge Glass</p>
                      <p className="text-white/80 text-sm">Premium Glass & Shower Installation</p>
                    </div>
                  </div>
                  <div className="p-5 md:p-6">
                    <div className="mb-3">
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">Crystal Edge Glass</h3>
                      <p className="text-slate-600 text-sm">Business Website · Toronto & GTA</p>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Premium multi-page website for a Toronto glass & shower installation company —
                      custom UI, smooth motion, and a conversion-focused experience for residential and commercial clients.
                    </p>
                    <ul className="space-y-2 text-slate-600 mb-5">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Designed a refined glass-inspired visual system with Cormorant Garamond & Outfit</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Built Home, Services, About, and Contact pages with React Router</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Added Framer Motion reveals, page transitions, and mobile-first responsive layouts</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Focused on clear CTAs and free-estimate conversion paths</span>
                      </li>
                    </ul>
                    <div className="flex flex-wrap gap-2 mb-5">
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">React</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">TypeScript</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">Vite</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">Tailwind CSS</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">Framer Motion</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">React Router</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="https://www.crystaledgeglass.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800"
                      >
                        View Live Website
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Personal Portfolio Website */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 transition-colors">
                  <div className="grid grid-cols-2 gap-0 h-56 bg-slate-200">
                    <div className="overflow-hidden flex items-center justify-center">
                      <img
                        src={meetMiyuImage}
                        alt="Meet Miyu Project"
                        className="w-full h-full object-cover object-center hover:opacity-95 transition-opacity duration-300"
                      />
                    </div>
                    <div className="overflow-hidden flex items-center justify-center">
                      <img
                        src={projectImage2}
                        alt="Web Development"
                        className="w-full h-full object-cover object-center hover:opacity-95 transition-opacity duration-300"
                      />
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="mb-3">
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">Personal Portfolio Website</h3>
                      <p className="text-slate-600 text-sm">Full-Stack Web Application</p>
                    </div>
                    <ul className="space-y-2 text-slate-600 mb-4">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Designed complete UI/UX system in Figma</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Built responsive frontend using React & Tailwind CSS</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Developed backend APIs with Node.js</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Deployed production-ready website</span>
                      </li>
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">React</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">Tailwind CSS</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">Node.js</span>
                      <span className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded text-sm font-medium">Figma</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-3 rounded-xl shadow-lg">
                  <Code className="w-6 h-6 text-cyan-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Technical Skills</h2>
                  <p className="text-slate-500 text-sm mt-0.5">Technologies & tools I work with</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Frontend */}
                <div className="group relative overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-b from-blue-50/80 to-white p-6 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-400/10 rounded-bl-full" aria-hidden />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-500/15 flex items-center justify-center group-hover:bg-blue-500/25 transition-colors">
                        <Layout className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Frontend</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['HTML5 & CSS3', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Responsive Design'].map((skill) => (
                        <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/90 text-slate-700 text-sm font-medium border border-blue-200/60 shadow-sm hover:border-blue-400 hover:bg-blue-50/50 transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Backend */}
                <div className="group relative overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-b from-emerald-50/80 to-white p-6 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-400/10 rounded-bl-full" aria-hidden />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/15 flex items-center justify-center group-hover:bg-emerald-500/25 transition-colors">
                        <Server className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Backend</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['Node.js', 'Express', 'Python', 'REST APIs', 'MongoDB', 'SQL'].map((skill) => (
                        <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/90 text-slate-700 text-sm font-medium border border-emerald-200/60 shadow-sm hover:border-emerald-400 hover:bg-emerald-50/50 transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Design & Tools */}
                <div className="group relative overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-b from-violet-50/80 to-white p-6 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-violet-400/10 rounded-bl-full" aria-hidden />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-violet-500/15 flex items-center justify-center group-hover:bg-violet-500/25 transition-colors">
                        <Palette className="w-5 h-5 text-violet-600" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Design & Tools</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['Figma', 'Adobe XD', 'UI/UX Design', 'Git & GitHub', 'Wireframing', 'Prototyping'].map((skill) => (
                        <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/90 text-slate-700 text-sm font-medium border border-violet-200/60 shadow-sm hover:border-violet-400 hover:bg-violet-50/50 transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Key Strengths */}
            <section className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-3 rounded-xl shadow-lg">
                  <Sparkles className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Key Strengths</h2>
                  <p className="text-slate-500 text-sm mt-0.5">What I bring to every project</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="group flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Code className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">Full-Stack Capability</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">Able to work across frontend and backend technologies.</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white hover:border-violet-400 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                    <Palette className="w-6 h-6 text-violet-600" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1 group-hover:text-violet-700 transition-colors">Design-Focused Development</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">Create visually appealing and user-centered solutions.</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                    <Globe className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1 group-hover:text-emerald-700 transition-colors">Modern Web Technologies</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">Up-to-date with current tools and frameworks.</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/10 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                    <Lightbulb className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1 group-hover:text-amber-700 transition-colors">Problem Solver</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">Strong analytical thinking to solve complex development challenges.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer brand */}
            <footer className="mt-4 pt-10 pb-2 border-t border-slate-200">
              <div className="flex flex-col items-center text-center gap-5">
                <a
                  href="https://miyushadesign.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-opacity hover:opacity-90"
                  aria-label="Miyusha Design"
                >
                  <img
                    src={miyushaLogo}
                    alt="Miyusha Design"
                    className="w-[136px] h-auto object-contain rounded-lg"
                  />
                </a>
                <p className="text-xs text-slate-400 tracking-wide">
                  © {new Date().getFullYear()} Miyusha Design. All rights reserved.
                </p>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
