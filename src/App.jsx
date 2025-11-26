import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code, 
  Terminal, 
  Cpu, 
  Award, 
  ChevronDown,
  Instagram
} from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top < 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500 selection:text-slate-900">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 cursor-pointer" onClick={() => scrollTo('home')}>
            LB<span className="text-cyan-400">.</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-cyan-400 ${activeSection === item.toLowerCase() ? 'text-cyan-400' : 'text-slate-400'}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="md:hidden">
            {/* Mobile menu placeholder - normally would toggle a drawer */}
            <button className="text-slate-200">
              <Code size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Left Social Sidebar */}
      <div className="fixed left-8 bottom-0 hidden md:flex flex-col items-center gap-6 z-50 animate-fade-in-up">
        <div className="flex flex-col gap-6">
          <a 
            href="https://github.com/" 
            target="_blank" 
            rel="noreferrer" 
            className="text-slate-400 hover:text-cyan-400 hover:-translate-y-1 transition-all duration-300"
            title="GitHub"
          >
            <Github size={24} />
          </a>
          <a 
            href="https://www.instagram.com/lakshaybhatia5/" 
            target="_blank" 
            rel="noreferrer" 
            className="text-slate-400 hover:text-pink-500 hover:-translate-y-1 transition-all duration-300"
            title="Instagram"
          >
            <Instagram size={24} />
          </a>
          <a 
            href="https://www.linkedin.com/in/lakshay-bhatia-078294320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
            target="_blank" 
            rel="noreferrer" 
            className="text-slate-400 hover:text-blue-400 hover:-translate-y-1 transition-all duration-300"
            title="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
        </div>
        <div className="w-[1px] h-32 bg-gradient-to-b from-slate-700 to-transparent"></div>
      </div>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-6 text-center z-10">
          <div className="inline-block mb-4 px-3 py-1 border border-cyan-500/30 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium animate-fade-in-up">
            Available for Internships
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">Lakshay Bhatia</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            A motivated <span className="text-slate-200 font-semibold">Software Engineering Student</span> passionate about building the future with AI & Machine Learning.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollTo('projects')}
              className="px-8 py-3 bg-cyan-500 text-slate-950 font-bold rounded-full hover:bg-cyan-400 transition-all hover:scale-105 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
            >
              View My Work
            </button>
            <button 
              onClick={() => scrollTo('contact')}
              className="px-8 py-3 bg-slate-800 text-white font-medium rounded-full hover:bg-slate-700 transition-all border border-slate-700 hover:border-slate-600"
            >
              Contact Me
            </button>
          </div>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer text-slate-500" onClick={() => scrollTo('about')}>
            <ChevronDown size={32} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2">
               <div className="relative group">
                 <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                 <div className="relative aspect-square rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center">
                    {/* Placeholder for Profile Image if user had one, using initials for now */}
                    <span className="text-9xl font-bold text-slate-700 select-none">LB</span>
                 </div>
               </div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                <span className="bg-cyan-500 w-2 h-8 rounded-full"></span>
                About Me
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                I am a B.Tech student in Artificial Intelligence and Machine Learning at Bennett University (2024-2028). 
                I am deeply interested in leveraging software development and ML to solve real-world problems in a dynamic environment.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="text-cyan-500" size={20} />
                  <span>Greater Noida, India</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Award className="text-cyan-500" size={20} />
                  <span>Hackathon Winner</span>
                </div>
              </div>

              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <h3 className="text-white font-semibold mb-2">My Superpowers</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">Communication</span>
                  <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-sm">Teamwork</span>
                  <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">Problem Solving</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
             <p className="text-slate-400 max-w-xl mx-auto">Technologies I use to bring ideas to life.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Python', icon: <Terminal size={32} />, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
              { name: 'C++', icon: <Cpu size={32} />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { name: 'Java', icon: <Code size={32} />, color: 'text-red-500', bg: 'bg-red-500/10' },
              { name: 'HTML', icon: <Code size={32} />, color: 'text-orange-500', bg: 'bg-orange-500/10' },
            ].map((skill) => (
              <div key={skill.name} className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-slate-600 transition-all hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-xl ${skill.bg} flex items-center justify-center mb-4 ${skill.color} group-hover:scale-110 transition-transform`}>
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-200">{skill.name}</h3>
                <p className="text-slate-500 text-sm mt-2">Experienced</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
             <span className="bg-purple-500 w-2 h-8 rounded-full"></span>
             Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project Card 1 */}
            <div className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/90 z-10"></div>
              {/* Abstract visual for project */}
              <div className="h-48 bg-slate-800 w-full relative overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=2664&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"></div>
              </div>
              
              <div className="relative z-20 p-8">
                <div className="flex justify-between items-start mb-4">
                   <div>
                     <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">Stock Predictor</h3>
                     <span className="text-xs font-mono py-1 px-2 rounded bg-slate-800 text-cyan-300 border border-slate-700">Machine Learning</span>
                   </div>
                   <ExternalLink className="text-slate-500 hover:text-white cursor-pointer" />
                </div>
                <p className="text-slate-400 mb-6 line-clamp-3">
                  Built a robust machine learning model using Python to predict stock prices based on historical data. Utilized data analysis techniques to improve prediction accuracy.
                </p>
                <div className="flex gap-2">
                  <span className="text-xs text-slate-500 border border-slate-800 px-2 py-1 rounded">Python</span>
                  <span className="text-xs text-slate-500 border border-slate-800 px-2 py-1 rounded">Pandas</span>
                  <span className="text-xs text-slate-500 border border-slate-800 px-2 py-1 rounded">Scikit-learn</span>
                </div>
              </div>
            </div>

            {/* Placeholder for future projects */}
             <div className="group relative bg-slate-900 border border-slate-800 border-dashed rounded-2xl overflow-hidden flex flex-col items-center justify-center p-12 text-center hover:bg-slate-800/50 transition-colors cursor-pointer">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-slate-700 transition-colors">
                  <Code className="text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Project #2 Coming Soon</h3>
                <p className="text-slate-500 text-sm">Currently working on new exciting AI implementations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            I'm currently looking for internship opportunities to apply my skills in AI, ML, and Software Development.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16">
            <a href="mailto:lakshaybhatia2006b@gmail.com" className="flex items-center gap-3 px-6 py-4 bg-slate-800 rounded-xl hover:bg-slate-700 transition-all w-full md:w-auto hover:-translate-y-1">
              <Mail className="text-cyan-400" />
              <span className="text-lg">lakshaybhatia2006b@gmail.com</span>
            </a>
            <a href="tel:9468324018" className="flex items-center gap-3 px-6 py-4 bg-slate-800 rounded-xl hover:bg-slate-700 transition-all w-full md:w-auto hover:-translate-y-1">
              <Phone className="text-green-400" />
              <span className="text-lg">9468324018</span>
            </a>
          </div>

          <footer className="border-t border-slate-800 pt-8 text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} Lakshay Bhatia. All rights reserved.</p>
          </footer>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;