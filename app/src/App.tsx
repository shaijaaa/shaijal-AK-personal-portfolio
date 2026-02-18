import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  Shield, 
  Code, 
  Terminal, 
  Award, 
  Briefcase, 
  Mail, 
  MapPin, 
  Phone, 
  Linkedin, 
  Github, 
  ExternalLink, 
  Download,
  ChevronUp,
  Lock,
  Cpu,
  Globe,
  Server,
  CheckCircle,
  Eye,
  FileCode,
  GitBranch
} from 'lucide-react';
import './App.css';

// Types
interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

interface Certification {
  name: string;
  issuer: string;
  date: string;
  description: string;
  icon: React.ReactNode;
}

interface Project {
  name: string;
  description: string;
  tech: string[];
  image: string;
  demoLink: string;
  githubLink: string;
}

// Data
const skills: { category: string; items: Skill[] }[] = [
  {
    category: 'Security Concepts',
    items: [
      { name: 'Ethical Hacking', level: 85, icon: <Shield className="w-5 h-5" /> },
      { name: 'OWASP Top 10', level: 90, icon: <Lock className="w-5 h-5" /> },
      { name: 'Vulnerability Assessment', level: 80, icon: <Eye className="w-5 h-5" /> },
      { name: 'Risk Assessment', level: 75, icon: <CheckCircle className="w-5 h-5" /> },
      { name: 'Access Control', level: 85, icon: <Shield className="w-5 h-5" /> },
    ],
  },
  {
    category: 'Programming',
    items: [
      { name: 'Python', level: 85, icon: <Code className="w-5 h-5" /> },
      { name: 'Bash Scripting', level: 80, icon: <Terminal className="w-5 h-5" /> },
      { name: 'HTML/CSS/JS', level: 90, icon: <FileCode className="w-5 h-5" /> },
    ],
  },
  {
    category: 'Systems & Tools',
    items: [
      { name: 'Windows & Linux', level: 90, icon: <Cpu className="w-5 h-5" /> },
      { name: 'VirtualBox/VMware', level: 85, icon: <Server className="w-5 h-5" /> },
      { name: 'Git & GitHub', level: 80, icon: <GitBranch className="w-5 h-5" /> },
    ],
  },
];

const certifications: Certification[] = [
  {
    name: 'IBM Cybersecurity Certificate',
    issuer: 'IBM',
    date: '2024',
    description: 'Comprehensive cybersecurity fundamentals including network security, endpoint protection, and incident response.',
    icon: <Award className="w-8 h-8" />,
  },
  {
    name: 'Tata Cybersecurity Analyst',
    issuer: 'Forage - Tata Group',
    date: '2024',
    description: 'Virtual experience program covering security analysis, threat detection, and risk management.',
    icon: <Briefcase className="w-8 h-8" />,
  },
  {
    name: 'Mastercard Cybersecurity',
    issuer: 'Forage - Mastercard',
    date: '2024',
    description: 'Hands-on experience with phishing analysis, malware detection, and security awareness training.',
    icon: <Lock className="w-8 h-8" />,
  },
  {
    name: 'Global Cyber with Data Privacy',
    issuer: 'Forage',
    date: '2024',
    description: 'Data privacy regulations, GDPR compliance, and international cybersecurity standards.',
    icon: <Globe className="w-8 h-8" />,
  },
];

const project: Project = {
  name: 'Password Strength Analyzer',
  description: 'A comprehensive security assessment tool that validates password complexity in real-time. Features include strength rating, weak/common password detection, and visual feedback for users to create stronger passwords.',
  tech: ['HTML', 'CSS', 'JavaScript', 'Python'],
  image: '/project-password.jpg',
  demoLink: '#',
  githubLink: '#',
};

// Components
const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(0, 255, 136, 0.15)';
      ctx.font = `${fontSize}px JetBrains Mono`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.4 }}
    />
  );
};

const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="cursor-glow hidden lg:block"
      style={{
        left: position.x,
        top: position.y,
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
    />
  );
};

const PageLoadAnimation = ({ onComplete }: { onComplete: () => void }) => {
  const [text, setText] = useState('');
  const fullText = 'INITIALIZING SECURITY PROTOCOLS...';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 500);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="page-load-overlay"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <div className="page-load-text mb-4">
          {text}
          <span className="animate-blink">|</span>
        </div>
        <div className="w-64 h-1 bg-cyber-gray rounded-full overflow-hidden mx-auto">
          <motion.div
            className="h-full bg-cyber-green"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

const TypingEffect = ({ texts }: { texts: string[] }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[currentTextIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentTextIndex((prev) => (prev + 1) % texts.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentTextIndex, texts]);

  return (
    <span className="typing-cursor text-cyber-green">
      {displayText}
    </span>
  );
};

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-cyber-black/90 backdrop-blur-lg border-b border-cyber-gray/50' : ''
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            className="font-display text-2xl font-semibold text-cyber-green"
            whileHover={{ scale: 1.05 }}
          >
            MS
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['about', 'skills', 'certifications', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-sm text-gray-400 hover:text-cyber-green transition-colors duration-300 capitalize"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-black/50 via-transparent to-cyber-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <motion.p
              className="terminal-text text-sm mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4 }}
            >
              &gt; Hello, I&apos;m
            </motion.p>
            
            <motion.h1
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 glitch-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.5 }}
            >
              Muhammed Shaijal
              <span className="text-cyber-green"> AK</span>
            </motion.h1>
            
            <motion.div
              className="text-xl md:text-2xl text-gray-300 mb-6 h-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.7 }}
            >
              <TypingEffect
                texts={[
                  'Cybersecurity Analyst',
                  'Ethical Hacking Enthusiast',
                  'Security Analyst in Training',
                ]}
              />
            </motion.div>
            
            <motion.p
              className="text-gray-400 text-lg max-w-lg mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.9 }}
            >
              Detail-oriented cybersecurity enthusiast with hands-on knowledge of security tools, 
              network monitoring, and ethical hacking fundamentals.
            </motion.p>
            
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.1 }}
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-glow flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </button>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 2.3, type: 'spring' }}
          >
            <div className="relative">
              {/* Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-cyber-green/20 blur-3xl animate-pulse-glow" />
              
              {/* Image Container */}
              <motion.div
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-cyber-green/50"
                whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/profile.jpg"
                  alt="Muhammed Shaijal AK"
                  className="w-full h-full object-cover"
                />
                
                {/* Scanline Effect */}
                <div className="absolute inset-0 scanline pointer-events-none" />
              </motion.div>
              
              {/* Floating Badges */}
              <motion.div
                className="absolute -top-4 -right-4 glass-card px-4 py-2 floating-card"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3.3 }}
              >
                <span className="text-cyber-green font-mono text-sm">5+ Certs</span>
              </motion.div>
              
              <motion.div
                className="absolute -bottom-4 -left-4 glass-card px-4 py-2 floating-card"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3.5 }}
                style={{ animationDelay: '0.5s' }}
              >
                <span className="text-cyber-green font-mono text-sm">3+ Projects</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-cyber-green/50 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-3 bg-cyber-green rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const stats = [
    { value: 5, suffix: '+', label: 'Certifications' },
    { value: 3, suffix: '+', label: 'Projects' },
    { value: 10, suffix: '+', label: 'Technical Skills' },
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden" ref={ref}>
      {/* Background Watermark */}
      <motion.div
        className="absolute top-1/2 left-0 -translate-y-1/2 font-display text-[20vw] font-bold text-white/[0.02] whitespace-nowrap pointer-events-none select-none"
        style={{ y }}
      >
        ABOUT ME
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-heading mb-8">
              About <span>Me</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                I am a detail-oriented cybersecurity enthusiast with a passion for protecting digital 
                assets and identifying security vulnerabilities. My journey in cybersecurity began 
                with a curiosity about how systems work and how they can be secured against evolving threats.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                With hands-on knowledge of security tools, network monitoring, ethical hacking 
                fundamentals, SIEM concepts, phishing detection, and vulnerability assessment, 
                I am constantly expanding my skill set to stay ahead in the ever-changing 
                cybersecurity landscape.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Currently pursuing my Bachelor of Computer Applications at Bengaluru North University, 
                I am actively seeking a Cybersecurity Analyst role where I can apply my knowledge 
                to identify threats, analyze security incidents, and strengthen system defenses.
              </motion.p>
            </div>

            {/* Education */}
            <motion.div
              className="mt-8 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-cyber-green" />
                Education
              </h3>
              
              <div className="glass-card p-4 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-medium">Bachelor of Computer Applications</p>
                    <p className="text-gray-400 text-sm">Bengaluru North University</p>
                  </div>
                  <span className="text-cyber-green text-sm font-mono">2023–2026</span>
                </div>
              </div>
              
              <div className="glass-card p-4 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-medium">Higher Secondary Education</p>
                    <p className="text-gray-400 text-sm">GMHS Perinthalmanna</p>
                  </div>
                  <span className="text-cyber-green text-sm font-mono">2021–2023</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            className="grid grid-cols-1 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="glass-card p-8 text-center floating-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(0, 255, 136, 0.5)' }}
              >
                <motion.span
                  className="font-display text-6xl font-bold text-cyber-green"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {stat.value}{stat.suffix}
                </motion.span>
                <p className="text-gray-400 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-heading">
            Technical <span>Skills</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A comprehensive toolkit of cybersecurity expertise, programming languages, and system administration skills.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyber-green rounded-full shadow-glow" />
                {category.category}
              </h3>
              
              <div className="space-y-5">
                {category.items.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-gray-300">
                        <span className="text-cyber-green">{skill.icon}</span>
                        <span className="text-sm">{skill.name}</span>
                      </div>
                      <span className="text-cyber-green font-mono text-sm">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Certifications = () => {
  return (
    <section id="certifications" className="relative py-24 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-heading">
            <span>Certifications</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Industry-recognized certifications that validate my cybersecurity expertise and commitment to continuous learning.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              className="glass-card p-6 relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, borderColor: 'rgba(0, 255, 136, 0.5)' }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-green/0 via-cyber-green/5 to-cyber-green/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative flex items-start gap-4">
                <div className="p-3 rounded-lg bg-cyber-green/10 text-cyber-green">
                  {cert.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-cyber-green transition-colors">
                      {cert.name}
                    </h3>
                    <span className="text-cyber-green font-mono text-sm">{cert.date}</span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-2">{cert.issuer}</p>
                  <p className="text-gray-500 text-sm">{cert.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-heading">
            Featured <span>Project</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A showcase of my practical cybersecurity implementation and development skills.
          </p>
        </motion.div>

        <motion.div
          className="glass-card overflow-hidden max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
        >
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative h-64 lg:h-auto overflow-hidden group">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent" />
              
              {/* Holographic Sheen Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
            
            {/* Content */}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">{project.name}</h3>
              <p className="text-gray-400 mb-6">{project.description}</p>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm bg-cyber-green/10 text-cyber-green rounded-full border border-cyber-green/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              {/* Buttons */}
              <div className="flex gap-4">
                <motion.a
                  href={project.demoLink}
                  className="btn-primary flex items-center gap-2 text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </motion.a>
                <motion.a
                  href={project.githubLink}
                  className="btn-glow flex items-center gap-2 text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Bengaluru, India' },
    { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+91 9946732642' },
    { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'shaijalsjl2004@gmail.com' },
  ];

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Radar Background Effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
        <div className="relative w-96 h-96">
          <div className="absolute inset-0 rounded-full border border-cyber-green/30" />
          <div className="absolute inset-8 rounded-full border border-cyber-green/20" />
          <div className="absolute inset-16 rounded-full border border-cyber-green/10" />
          <div className="absolute inset-0 rounded-full border-t border-cyber-green animate-radar origin-center" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-heading">
            Get In <span>Touch</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a question or want to collaborate? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Contact Information</h3>
            
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                className="flex items-center gap-4 glass-card p-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="p-3 rounded-lg bg-cyber-green/10 text-cyber-green">
                  {info.icon}
                </div>
                <div>
                  <p className="text-gray-500 text-sm">{info.label}</p>
                  <p className="text-white">{info.value}</p>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div
              className="pt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-gray-500 text-sm mb-4">Connect with me</p>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/muhammed-shaijal-ak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="cyber-input"
                  placeholder="Your name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-400 text-sm mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="cyber-input"
                  placeholder="your@email.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-400 text-sm mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="cyber-input min-h-[120px] resize-none"
                  placeholder="Your message..."
                  required
                />
              </div>
              
              <motion.button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-2"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <motion.div
                    className="w-5 h-5 border-2 border-cyber-black border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                ) : isSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-cyber-gray/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-2xl font-semibold text-cyber-green mb-2">
              Muhammed Shaijal AK
            </p>
            <p className="text-gray-500 text-sm">
              Cybersecurity Analyst | Ethical Hacking Enthusiast
            </p>
          </div>
          
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
          
          <motion.button
            onClick={scrollToTop}
            className="p-3 rounded-lg bg-cyber-dark border border-cyber-gray text-cyber-green hover:shadow-glow transition-all duration-300"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

// Main App
function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-cyber-black">
      <AnimatePresence>
        {isLoading && (
          <PageLoadAnimation onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <MatrixBackground />
          <CursorGlow />
          <ScrollProgress />
          <Navigation />
          
          <main>
            <Hero />
            <About />
            <Skills />
            <Certifications />
            <Projects />
            <Contact />
          </main>
          
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
