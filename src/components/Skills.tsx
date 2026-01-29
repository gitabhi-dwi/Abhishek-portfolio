import { Code2, Palette, Database, Smartphone, Cloud, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface Skill {
  id: number;
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const skills: Skill[] = [

   {
    id: 1,
    title: "Backend Development",
    icon: <Database className="w-8 h-8" />,
    skills: ["Java","Springboot","MySQL,","Spring Security"]
  },
  {
    id: 2,
    title: "UI/UX Design",
    icon: <Palette className="w-8 h-8" />,
    skills: ["Figma"]
  },
  {
    id: 3,
    title: "Frontend Development",
    icon: <Code2 className="w-8 h-8" />,
    skills: ["HTML","CSS","Javascript","React", "Tailwind CSS"]
  },
  // {
  //   id: 4,
  //   title: "Mobile Development",
  //   icon: <Smartphone className="w-8 h-8" />,
  //   skills: ["React Native", "Flutter", "iOS", "Android", "Responsive Design"]
  // },
  {
    id: 5,
    title: "Cloud & DevOps",
    icon: <Cloud className="w-8 h-8" />,
    skills: ["Docker", "CI/CD", "Git", "Linux"] //"AWS",
  },
  {
    id: 6,
    title: "Performance",
    icon: <Zap className="w-8 h-8" />,
    skills: [
  "JVM Performance Tuning",
  "Spring Boot Optimization",
  "Async & Reactive Programming",
  "Distributed Caching",
  "High-Throughput Systems",
  "Profiling (JProfiler, VisualVM)"
]
  }
];

export function Skills() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Skills & Expertise</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications from design to deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <Card key={skill.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mb-4 text-blue-600">
                  {skill.icon}
                </div>
                <CardTitle className="text-xl">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {skill.skills.map((item) => (
                    <li key={item} className="text-gray-600 flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
