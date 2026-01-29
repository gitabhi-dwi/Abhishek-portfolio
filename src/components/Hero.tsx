import { ArrowDown } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1640963269654-3fe248c5fba6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3Njk0ODEwODl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/90"></div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6">
          <span className="inline-block px-4 py-1 bg-gray-100 text-gray-700 rounded-full text-sm mb-4">
            Available for hire
          </span>
        </div>
        <h1 className="mb-6">
          Hi, I'm Abhishek Dwivedi
        </h1>
        <h2 className="text-3xl md:text-4xl mb-6 text-gray-600">
          Full Stack Developer
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          I craft beautiful, functional web experiences that help businesses grow. 
          Specializing in React, TypeScript, and modern web technologies.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" onClick={scrollToProjects}>
            View My Work
          </Button>
          <Button size="lg" variant="outline">
            Get In Touch
          </Button>
        </div>
        <div className="mt-16 animate-bounce">
          <ArrowDown className="mx-auto text-gray-400" size={24} />
        </div>
      </div>
    </section>
  );
}