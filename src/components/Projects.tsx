import { Brain, Building, Mic } from "lucide-react";

const projects = [
  {
    title: "Early-Stage Detection of Autism Spectrum Disorder",
    description:
      "AI-based system for early ASD detection by analyzing behavioral and clinical data using machine learning techniques. Includes data preprocessing, feature selection, and model evaluation for enhanced prediction accuracy.",
    icon: Brain,
    tags: ["Machine Learning", "Healthcare", "Python", "Data Analysis"],
  },
  {
    title: "Apartment Management System",
    description:
      "Digital platform to manage apartment operations including tenant records, maintenance requests, and payments. Implemented user roles for admin, residents, and staff to streamline facility management.",
    icon: Building,
    tags: ["Full Stack", "Database", "UI/UX", "SQL"],
  },
  {
    title: "AI-Powered Voice Interface for Smart Tourism",
    description:
      "An AI-powered voice interface providing intelligent, real-time, and personalized assistance for smart tourism services. Enables tourists to access information, navigation, bookings through natural voice interactions.",
    icon: Mic,
    tags: ["AI", "Voice Recognition", "Tourism", "NLP"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-center">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
            Some of the projects I've worked on
          </p>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group relative bg-gradient-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-glow"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <project.icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl md:text-2xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs bg-secondary rounded-full text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
