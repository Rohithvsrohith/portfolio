import { GraduationCap, MapPin, Calendar } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-center">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
            A driven learner passionate about AI and creating impactful solutions
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I'm a B.Tech student specializing in Artificial Intelligence & Machine Learning at 
                Bannari Amman Institute of Technology. My journey in tech has been driven by a deep 
                curiosity for how data can be transformed into meaningful insights.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Skilled in data analysis and passionate about UI/UX design, I aim to bridge the gap 
                between complex AI systems and user-friendly interfaces. I'm constantly learning and 
                eager to contribute to innovative projects.
              </p>
              
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Coimbatore, Tamil Nadu, India</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Education Card */}
              <div className="bg-gradient-card rounded-xl p-6 shadow-card border border-border">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      B.Tech in AI & Machine Learning
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Bannari Amman Institute of Technology
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-primary font-medium">CGPA: 7.00</span>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>Expected 2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* HSC Card */}
              <div className="bg-gradient-card rounded-xl p-6 shadow-card border border-border">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      Higher Secondary Education
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Sai Vidhya Nikethan Matric Hr Sec School
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-primary font-medium">HSC: 73.5%</span>
                      <span className="text-primary font-medium">SSLC: 91.6%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
