"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Network, Brain, Cloud } from "lucide-react"

const techCategories = [
  {
    title: "Development",
    icon: Code,
    skills: ["Python", "JavaScript", "React", "Django", "HTML/CSS"],
    color: "text-primary",
  },
  {
    title: "Networking",
    icon: Network,
    skills: ["VLANs", "OSPF", "Static Routes", "Telnet/SSH", "Cisco"],
    color: "text-primary",
  },
  {
    title: "Data Science",
    icon: Brain,
    skills: ["Scikit-Learn", "Pandas", "NumPy", "Machine Learning", "Data Analytics"],
    color: "text-primary",
  },
  {
    title: "Cloud & Tools",
    icon: Cloud,
    skills: ["AWS", "Azure", "Google Cloud", "Docker", "Git"],
    color: "text-primary",
  },
]

export function TechStack() {
  return (
    <section id="skills" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="font-mono text-primary text-sm tracking-wide block mb-2">
            {"// Tech Stack"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Skills & Technologies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techCategories.map((category) => (
            <Card
              key={category.title}
              className="bg-card border-border hover:border-primary/50 transition-colors"
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <category.icon className={`w-5 h-5 ${category.color}`} />
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-secondary text-secondary-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                    >
                      {skill}
                    </Badge>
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
