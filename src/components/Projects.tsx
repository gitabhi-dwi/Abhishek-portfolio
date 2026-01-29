import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Sim Management Microservice",
    description: "Develop a SIM Management microservice that enables users to perform various SIM-related operations, including activation, deactivation, plan management, balance inquiry, and other relevant tasks in a secure and efficient manner.",
    image: "https://cmp.sourcingbrains.com/static/media/sb-logo-transparent.5d3c3e443baefb664349.png",
    tags: ["Java","Springboot", "Payment Gateway","API Integration","Feign Client"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart management, payment integration, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlfGVufDF8fHx8MTc2OTQ4MTk0OHww&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React","Tailwind","Java","Springboot"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Ticket Booking Service",
    description: "Develop a backend-only, full-featured online ticket booking system similar to IRCTC, providing APIs for booking, cancellation, payments, and transaction management.",
    image: "https://images.unsplash.com/photo-1676799910963-3932099f67e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3Njk0ODc1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["SpringBot","Java","Liquibase"],
    liveUrl: "#",
    githubUrl: "#"
  }
  // ,
  // {
  //   id: 3,
  //   title: "Mobile Fitness Tracker",
  //   description: "Cross-platform mobile app for tracking workouts, nutrition, and fitness goals.",
  //   image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzY5NDg1NDIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  //   tags: ["React Native", "Express", "PostgreSQL"],
  //   liveUrl: "#",
  //   githubUrl: "#"
  // }
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Featured Projects</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent works that showcase my skills and passion for creating exceptional digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden bg-gray-100">
                <ImageWithFallback 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={project.liveUrl} 
                    className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a 
                    href={project.githubUrl} 
                    className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
