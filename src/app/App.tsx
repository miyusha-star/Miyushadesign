import { Mail, Phone, MapPin, Linkedin, Github, Briefcase, GraduationCap, Award, Code, Palette, Globe, Server, Layout, Users, FolderOpen } from 'lucide-react';
import profileImage from 'figma:asset/40d84b542113d4c23dd5d3d55f194de25be76aba.png';
import heroImage from 'figma:asset/5142fcef37eb3955fc09197827d03e6167803116.png';
import projectImage1 from 'figma:asset/8a7c9e5d4b3f2a1c6e8d9f0b1a2c3d4e5f6a7b8c.png';
import projectImage2 from 'figma:asset/5b1aa827ee65a2f6aba4bde89f864cc34439143b.png';
import newProjectImage from 'figma:asset/9dd5ea06e3f9cb6fa677bd1f707f288a13fb9eb2.png';
import meetMiyuImage from 'figma:asset/1e1569726054f95c7e5ac8e7cbd7d75468d95d95.png';
import vfitterLogo from 'figma:asset/65e1b8da89bdf0a3a690567fc95c47f777cf2601.png';
import artaLogo from 'figma:asset/c62440cc49608cd2dc73ccd33e514eb6d8e7d101.png';
import artaImage from 'figma:asset/506d2e945f836d0d400b7a77a07093ec38e59887.png';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    document.title = 'Miyuweb.com | Full-Stack Developer & UI/UX Designer';
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white p-10 rounded-t-3xl relative overflow-hidden shadow-2xl">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Left Content */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                  {/* Profile Image */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/30 rounded-full blur-xl"></div>
                      <img 
                        src={profileImage} 
                        alt="Miyusha Design" 
                        className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white/50 shadow-2xl"
                      />
                    </div>
                  </div>
                  
                  {/* Name and Title */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-block mb-4">
                      <h1 className="text-5xl mb-1 tracking-tight">Miyusha Design ⭐</h1>
                      <p className="text-sm opacity-80 tracking-wide mb-2">Miyuweb.com</p>
                      <div className="h-1 bg-white/50 rounded-full"></div>
                    </div>
                    <p className="text-2xl opacity-95 mb-4">Full-Stack Web Developer & UI/UX Designer</p>
                    <p className="text-white/90 text-lg max-w-2xl">
                      I design and develop modern, user-friendly websites by combining clean UI/UX design with powerful frontend and backend development.
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              <a href="mailto:miyushgg@gmail.com" className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-white/20 transition-colors cursor-pointer">
                <div className="bg-white/20 p-2 rounded-full">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm">miyushgg@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                <div className="bg-white/20 p-2 rounded-full">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-sm">Ontario, Canada</span>
              </div>
              <a href="https://www.linkedin.com/in/miyusha-o-84b177308?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-white/20 transition-colors cursor-pointer">
                <div className="bg-white/20 p-2 rounded-full">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="text-sm">linkedin.com/in/miyusha-o-84b177308</span>
              </a>
              <a href="https://tiktok.com/@niushwa" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-white/20 transition-colors cursor-pointer">
                <div className="bg-white/20 p-2 rounded-full">
                  <Github className="w-5 h-5" />
                </div>
                <span className="text-sm">tiktok.com/@niushwa</span>
              </a>
            </div>
              </div>

              {/* Hero Image - Right Side */}
              <div className="hidden lg:block flex-shrink-0 w-80">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/20 rounded-2xl blur-2xl"></div>
                  <img 
                    src={heroImage}
                    alt="Modern Website Design"
                    className="relative w-full h-full object-cover rounded-2xl border-4 border-white/30 shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-b-3xl shadow-2xl overflow-hidden">
          <div className="p-8 md:p-10">
            {/* About Me */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">About Me</h2>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
                <p className="text-gray-700 leading-relaxed text-lg mb-4">
                  I am a passionate web developer and UI/UX designer with experience in both frontend and backend development.
                  I build complete websites from concept to deployment, focusing on clean design, usability, and performance.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  I enjoy turning ideas into real digital products and creating interfaces that are simple, modern, and user-focused.
                  My goal is to design and develop websites that are both visually attractive and technically strong.
                </p>
              </div>
            </section>

            {/* What I Do - Featured Skills */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-orange-500 to-pink-500 p-3 rounded-xl">
                  <Layout className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">What I Do</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-white/20 p-3 rounded-xl w-fit mb-4">
                    <Globe className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl mb-3">Frontend Development</h3>
                  <p className="text-white/90 leading-relaxed">
                    Build responsive and interactive user interfaces using modern web technologies.
                    Transform designs into pixel-perfect, accessible web applications.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-pink-500 to-orange-500 p-6 rounded-2xl text-white shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-white/20 p-3 rounded-xl w-fit mb-4">
                    <Server className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl mb-3">Backend Development</h3>
                  <p className="text-white/90 leading-relaxed">
                    Create server-side applications, APIs, and databases.
                    Handle authentication, data management, and business logic efficiently.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-6 rounded-2xl text-white shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-white/20 p-3 rounded-xl w-fit mb-4">
                    <Palette className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl mb-3">UI/UX Design</h3>
                  <p className="text-white/90 leading-relaxed">
                    Design user-friendly interfaces, wireframes, and prototypes.
                    Focus on usability, clarity, and modern visual design.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-6 rounded-2xl text-white shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-white/20 p-3 rounded-xl w-fit mb-4">
                    <Briefcase className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl mb-3">Full Website Creation</h3>
                  <p className="text-white/90 leading-relaxed">
                    Develop complete websites from idea to deployment.
                    Deliver professional and functional websites tailored to client needs.
                  </p>
                </div>
              </div>
            </section>

            {/* Professional Experience */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">Professional Experience</h2>
              </div>

              {/* VFitter University */}
              <div className="bg-white border-2 border-purple-200 rounded-2xl hover:border-purple-400 transition-colors mb-6 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img 
                    src={vfitterLogo}
                    alt="VFitter University"
                    className="w-16 h-16 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl text-gray-800 mb-1">Business Operations & Growth Support</h3>
                    <p className="text-purple-600 text-lg font-semibold">VFitter University</p>
                    <p className="text-gray-600 text-sm mt-1">Education Technology Startup</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                    <span>Worked closely with founder and technical leadership on startup operations and growth initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                    <span>Supported operations, outreach, and internal execution across multiple early-stage initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                    <span>Contributed to communication and coordination between stakeholders in lean startup environment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                    <span>Assisted with project organization, presentation materials, and collaboration initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                    <span>Gained direct exposure to practical skill-building programs and startup-style learning environments.</span>
                  </li>
                </ul>
              </div>

              {/* Arta Collaboration */}
              <div className="bg-white border-2 border-pink-200 rounded-2xl hover:border-pink-400 transition-colors p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img 
                    src={artaImage}
                    alt="Arta"
                    className="w-16 h-16 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl text-gray-800 mb-1">Project Coordination & Collaboration</h3>
                    <p className="text-pink-600 text-lg font-semibold">Arta</p>
                    <p className="text-gray-600 text-sm mt-1">Creative & Culture-Focused Platform</p>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                    <span>Supported coordination and preparation for culture-focused collaboration initiatives.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                    <span>Assisted with presentation materials and project organization for stakeholder communications.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                    <span>Contributed to collaboration initiatives involving major global marketplace brands.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                    <span>Facilitated communication between creative teams and project stakeholders.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Event Experience */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-purple-500 to-orange-500 p-3 rounded-xl">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">Event Experience</h2>
              </div>

              <div className="bg-white border-2 border-purple-200 rounded-2xl overflow-hidden hover:border-purple-400 transition-colors">
                <div className="h-48 overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
                  <img 
                    src="https://images.unsplash.com/photo-1768508948485-a7adc1f3427f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBuZXR3b3JraW5nJTIwZXZlbnQlMjBidXNpbmVzc3xlbnwxfHx8fDE3NzAxNDc2MjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Kinsocial Networking Event"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                    <div>
                      <h3 className="text-2xl text-gray-800 mb-1">Web Contributor – Miyusha Design</h3>
                      <p className="text-purple-600 text-lg">Kinsocial Networking Event</p>
                      <p className="text-gray-600 text-sm mt-1">33 Bloor St W, Toronto</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                      <span>Represented Miyusha Design at a professional networking event.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                      <span>Contributed to small frontend website updates and content adjustments.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                      <span>Assisted with UI layout improvements and design refinements.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                      <span>Supported the digital presence of the event.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2"></div>
                      <span>Collaborated with team members and event participants.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-pink-500 to-orange-500 p-3 rounded-xl">
                  <FolderOpen className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">Projects</h2>
              </div>

              <div className="bg-white border-2 border-pink-200 rounded-2xl overflow-hidden hover:border-pink-400 transition-colors">
                {/* Professional Images Row */}
                <div className="grid grid-cols-2 gap-0 h-56 bg-gradient-to-br from-pink-100 to-orange-100">
                  <div className="overflow-hidden flex items-center justify-center">
                    <img 
                      src={meetMiyuImage}
                      alt="Meet Miyu Project"
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="overflow-hidden flex items-center justify-center">
                    <img 
                      src={projectImage2}
                      alt="Web Development"
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
                <div className="p-5">
                  <div className="mb-3">
                    <h3 className="text-lg text-gray-800 mb-1">Personal Portfolio Website</h3>
                    <p className="text-pink-600 text-sm">Full-Stack Web Application</p>
                  </div>
                  <ul className="space-y-2 text-gray-700 mb-4">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                      <span>Designed complete UI/UX system in Figma</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                      <span>Built responsive frontend using React & Tailwind CSS</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                      <span>Developed backend APIs with Node.js</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2"></div>
                      <span>Deployed production-ready website</span>
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">React</span>
                    <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">Tailwind CSS</span>
                    <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">Node.js</span>
                    <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">Figma</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-purple-500 to-orange-500 p-3 rounded-xl">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">Education</h2>
              </div>

              <div className="bg-white border-2 border-purple-200 p-6 rounded-2xl hover:border-purple-400 transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div>
                    <h3 className="text-2xl text-gray-800 mb-1">Bachelor of Computer Engineering</h3>
                    <p className="text-purple-600 text-lg">University of Toronto (UFT)</p>
                  </div>
                  <span className="text-gray-600 mt-2 md:mt-0 bg-purple-100 px-4 py-2 rounded-full">In Progress</span>
                </div>
                <p className="text-gray-700">
                  Studying computer engineering with a focus on software development, web technologies, and system design.
                </p>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-pink-500 to-orange-500 p-3 rounded-xl">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">Technical Skills</h2>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
                  <h3 className="text-xl text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    Frontend Development
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-white text-purple-700 rounded-xl text-sm shadow-sm border border-purple-200">HTML5 & CSS3</span>
                    <span className="px-4 py-2 bg-white text-purple-700 rounded-xl text-sm shadow-sm border border-purple-200">JavaScript</span>
                    <span className="px-4 py-2 bg-white text-purple-700 rounded-xl text-sm shadow-sm border border-purple-200">React</span>
                    <span className="px-4 py-2 bg-white text-purple-700 rounded-xl text-sm shadow-sm border border-purple-200">TypeScript</span>
                    <span className="px-4 py-2 bg-white text-purple-700 rounded-xl text-sm shadow-sm border border-purple-200">Tailwind CSS</span>
                    <span className="px-4 py-2 bg-white text-purple-700 rounded-xl text-sm shadow-sm border border-purple-200">Responsive Design</span>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-pink-50 to-orange-50 p-6 rounded-2xl border border-pink-100">
                  <h3 className="text-xl text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    Backend Development
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-white text-pink-700 rounded-xl text-sm shadow-sm border border-pink-200">Node.js</span>
                    <span className="px-4 py-2 bg-white text-pink-700 rounded-xl text-sm shadow-sm border border-pink-200">Express</span>
                    <span className="px-4 py-2 bg-white text-pink-700 rounded-xl text-sm shadow-sm border border-pink-200">Python</span>
                    <span className="px-4 py-2 bg-white text-pink-700 rounded-xl text-sm shadow-sm border border-pink-200">REST APIs</span>
                    <span className="px-4 py-2 bg-white text-pink-700 rounded-xl text-sm shadow-sm border border-pink-200">MongoDB</span>
                    <span className="px-4 py-2 bg-white text-pink-700 rounded-xl text-sm shadow-sm border border-pink-200">SQL</span>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-purple-50 p-6 rounded-2xl border border-orange-100">
                  <h3 className="text-xl text-gray-800 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    Design & Tools
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-white text-orange-700 rounded-xl text-sm shadow-sm border border-orange-200">Figma</span>
                    <span className="px-4 py-2 bg-white text-orange-700 rounded-xl text-sm shadow-sm border border-orange-200">Adobe XD</span>
                    <span className="px-4 py-2 bg-white text-orange-700 rounded-xl text-sm shadow-sm border border-orange-200">UI/UX Design</span>
                    <span className="px-4 py-2 bg-white text-orange-700 rounded-xl text-sm shadow-sm border border-orange-200">Git & GitHub</span>
                    <span className="px-4 py-2 bg-white text-orange-700 rounded-xl text-sm shadow-sm border border-orange-200">Wireframing</span>
                    <span className="px-4 py-2 bg-white text-orange-700 rounded-xl text-sm shadow-sm border border-orange-200">Prototyping</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Key Strengths */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl text-gray-800">Key Strengths</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="bg-purple-500 p-2 rounded-lg mt-1">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-800 mb-1">Full-Stack Capability</h4>
                    <p className="text-gray-600 text-sm">Able to work across frontend and backend technologies.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="bg-pink-500 p-2 rounded-lg mt-1">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-800 mb-1">Design-Focused Development</h4>
                    <p className="text-gray-600 text-sm">Create visually appealing and user-centered solutions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="bg-orange-500 p-2 rounded-lg mt-1">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-800 mb-1">Modern Web Technologies</h4>
                    <p className="text-gray-600 text-sm">Up-to-date with current tools and frameworks.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="bg-purple-600 p-2 rounded-lg mt-1">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-800 mb-1">Problem Solver</h4>
                    <p className="text-gray-600 text-sm">Strong analytical thinking to solve complex development challenges.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
