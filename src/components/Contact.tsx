import { Mail, Linkedin, Github, Twitter } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

export function Contact() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Let's Work Together</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
           I’m always open to new projects, fresh ideas, and opportunities where creativity and purpose come together to build something great.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2">Get in touch</h3>
              <a 
                href="mailto:dwi04abhi@gmail.com" 
                className="text-blue-600 hover:text-blue-800"
              >
                dwi04abhi@gmail.com
              </a>
            </div>

            <div className="flex justify-center gap-4 mb-8">
              <Button variant="outline" size="icon" asChild>
                <a href="https://www.linkedin.com/in/abhishek-dwivedi24?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="https://github.com/gitabhi-dwi" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              {/* <Button variant="outline" size="icon" asChild>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-5 h-5" />
                </a>
              </Button> */}
            </div>

            <div className="text-center">
              <Button size="lg" className="w-full sm:w-auto">
                Download Resume
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
