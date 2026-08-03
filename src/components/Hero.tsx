
import { ArrowRight, Terminal } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="section hero-section">
      <div className="container hero-content animate-fade-in">
        <div className="hero-badge glass">
          <Terminal size={16} className="text-accent" />
          <span>Fullstack Developer</span>
        </div>
        
        <h1 className="hero-title">
          Building Digital <br />
          <span className="gradient-text">Experiences</span>
        </h1>
        
        <p className="hero-subtitle">
          I specialize in building scalable web applications using modern technologies like React, Next.js, and Node.js.
        </p>
        
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            View My Work <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn btn-secondary glass">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
