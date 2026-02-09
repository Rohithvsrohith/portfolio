const skills = {
  technical: [
    { name: "Python", level: 75 },
    { name: "Java", level: 65 },
    { name: "SQL", level: 80 },
    { name: "MongoDB", level: 70 },
    { name: "Power BI", level: 75 },
    { name: "Git", level: 70 },
    { name: "Figma", level: 85 },
    { name: "UI/UX Design", level: 80 },
  ],
  soft: [
    "Leadership",
    "Communication",
    "Time Management",
    "Problem Solving",
    "Critical Thinking",
    "Decision Making",
  ],
  interests: [
    "Database Management",
    "UI/UX Designing",
    "Data Visualization",
    "Data Analytics",
  ],
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-center">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
            Technologies and tools I work with
          </p>

          {/* Technical Skills */}
          <div className="mb-16">
            <h3 className="font-display text-xl font-semibold mb-8 text-center">
              Technical Skills
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.technical.map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-foreground">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${skill.level}%`,
                        animationDelay: `${index * 100}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Soft Skills */}
            <div>
              <h3 className="font-display text-xl font-semibold mb-6 text-center">
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {skills.soft.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-secondary border border-border rounded-full text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Areas of Interest */}
            <div>
              <h3 className="font-display text-xl font-semibold mb-6 text-center">
                Areas of Interest
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {skills.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
