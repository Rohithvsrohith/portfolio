import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      </div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      <div className="container relative z-10 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in" style={{ animationDelay: '0.1s', opacity: 0 }}>
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              AI & Machine Learning Engineer
            </p>
          </div>
          
          <h1 className="animate-fade-in font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6" style={{ animationDelay: '0.2s', opacity: 0 }}>
            Hi, I'm{' '}
            <span className="text-gradient">Rohith VS</span>
          </h1>
          
          <p className="animate-fade-in text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed" style={{ animationDelay: '0.3s', opacity: 0 }}>
            A passionate AI/ML student focused on building innovative solutions that leverage 
            data analysis and machine learning to solve real-world problems.
          </p>
          
          <div className="animate-fade-in flex flex-wrap items-center justify-center gap-4 mb-12" style={{ animationDelay: '0.4s', opacity: 0 }}>
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity text-primary-foreground font-medium px-8">
              <a href="#projects" className="flex items-center gap-2">
                View Projects
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-secondary">
              <a href="#contact" className="flex items-center gap-2">
                Get In Touch
              </a>
            </Button>
          </div>
          
          <div className="animate-fade-in flex items-center justify-center gap-6" style={{ animationDelay: '0.5s', opacity: 0 }}>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors group"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors group"
            >
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="mailto:rohithsumathi725@gmail.com"
              className="p-3 rounded-full bg-secondary hover:bg-muted transition-colors group"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </a>
    </section>
  );
};

export default Hero;
