import { Trophy, Award } from "lucide-react";

const hackathons = [
  "HACK NODE INDIA - BLOCKSEBLOCK",
  "BITHACKS (Hardware Edition) - Conference Hall Security System",
  "DeepRacer 3.0 – Amazon",
];

const certifications = [
  { name: "UI/UX in Figma", provider: "Coursera" },
  { name: "SQL Fundamentals", provider: "Coursera" },
  { name: "Cloud Computing", provider: "Amazon" },
  { name: "Power BI", provider: "" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-secondary/30">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-center">
            Achievements & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
            Hackathons I've participated in and certifications earned
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Hackathons */}
            <div className="bg-gradient-card rounded-2xl p-8 border border-border shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold">Hackathons</h3>
              </div>
              <ul className="space-y-4">
                {hackathons.map((hackathon) => (
                  <li
                    key={hackathon}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <span className="w-2 h-2 mt-2 bg-primary rounded-full flex-shrink-0" />
                    <span>{hackathon}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div className="bg-gradient-card rounded-2xl p-8 border border-border shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold">Certifications</h3>
              </div>
              <ul className="space-y-4">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-start gap-3"
                  >
                    <span className="w-2 h-2 mt-2 bg-primary rounded-full flex-shrink-0" />
                    <div>
                      <span className="text-foreground">{cert.name}</span>
                      {cert.provider && (
                        <span className="text-muted-foreground text-sm ml-2">
                          – {cert.provider}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
