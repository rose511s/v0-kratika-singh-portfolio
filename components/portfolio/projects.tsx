"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Link2, Brain, Home } from "lucide-react"

const projects = [
  {
    title: "Prompt Companion",
    description: "It is an open-source library of structured prompts for software development and DevOps workflows,helps engineers accelerate tasks like CI/CD setup, debugging, code reviews, documentation, testing, and security audits using frameworks such as CO-STAR and Chain-of-Thought. Built for collaboration and continuous improvement by the developer community. ",
    icon: Link2,
    tech: ["Python", "Django", "REST", "Terraform", "PRompt Engineering"],
    highlight: "Boosted developer productivity by 40%",
    link: "https://prompt-companion-app.lovable.app",
  },
  {
    title: "URL Shortener",
    description: "A full-stack URL shortening service with analytics tracking that increased user engagement by 30%. Features include custom short URLs, click tracking, and comprehensive analytics dashboard.",
    icon: Link2,
    tech: ["Python", "Django", "React", "PostgreSQL"],
    highlight: "30% engagement boost",
    link: "https://github.com/rose511s/URL-Shortener-",
  },
  {
    title: "Multiple Disease Prediction",
    description: "Machine learning system achieving 78% accuracy in predicting multiple diseases. Utilizes various ML algorithms including Random Forest, SVM, and Neural Networks for medical diagnosis assistance.",
    icon: Brain,
    tech: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
    highlight: "78% accuracy",
    link: "https://github.com/rose511s/Multiple-disease-prediction-system",
  },
  {
    title: "IoT Home Automation",
    description: "Smart home automation system that reduced energy consumption by 30%. Built with Arduino and Blynk platform for remote monitoring and control of home appliances.",
    icon: Home,
    tech: ["Arduino", "Blynk", "IoT", "C++"],
    highlight: "30% energy reduction",
    link: "https://github.com/rose511s/IoT-Based-Home-Automation-Solution",
  },
]

export function Projects() {
  return (
    <section id="projects" className="px-6 md:px-12 lg:px-24 py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="font-mono text-primary text-sm tracking-wide block mb-2">
            {"// Projects"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured Work
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="bg-card border-border hover:border-primary/50 transition-all hover:-translate-y-1 group"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <project.icon className="w-10 h-10 text-primary mb-4" />
                  <a
                    href={project.link}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground hover:text-primary" />
                  </a>
                </div>
                <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                <Badge variant="outline" className="w-fit border-primary/50 text-primary">
                  {project.highlight}
                </Badge>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-xs text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
