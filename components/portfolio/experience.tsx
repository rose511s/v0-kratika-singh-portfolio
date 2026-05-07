"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    role: "Network Engineer",
    company: "APS Telco",
    period: "Recent",
    description: "Performed L1 troubleshooting and network diagnostics for enterprise clients. Led switch replacement projects ensuring minimal downtime. Managed NOC operations including monitoring, incident response, and escalation procedures.",
    skills: ["L1 Troubleshooting", "Switch Replacement", "NOC Operations", "Cisco"],
  },
]

const certifications = [
  {
    title: "Accenture Data Analytics Simulation",
    issuer: "Accenture",
    type: "Virtual Experience",
  },
  {
    title: "J.P. Morgan Software Engineering",
    issuer: "J.P. Morgan",
    type: "Virtual Experience",
  },
  {
    title: "Google Cloud Ultimate Milestone+",
    issuer: "Google Cloud",
    type: "Certification",
  },
]

const achievements = [
  {
    title: "#1 Rank in IT",
    description: "Top performer in Information Technology department",
  },
  {
    "title": "Literary Club President",
    "description": "Led the club with strategic direction and team engagement"
  },
  {
    "title": "Infosys Springboard - Pragati",
    "description": "Enhanced skills in AI, cloud (AWS, Azure), and data analytics (Python, TensorFlow)"
  },
  {
    "title": "Google Cloud Skills Boost",
    "description": "Achieved Ultimate Milestone+ demonstrating advanced cloud proficiency"
  },
]

export function Experience() {
  return (
    <section id="experience" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="font-mono text-primary text-sm tracking-wide block mb-2">
            {"// Experience"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Work & Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Experience Timeline */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Work Experience
            </h3>
            {experiences.map((exp) => (
              <Card key={exp.role} className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg text-foreground">{exp.role}</CardTitle>
                      <CardDescription className="text-primary">{exp.company}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {exp.period}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="text-xs border-border text-muted-foreground"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Achievements */}
            <h3 className="text-xl font-semibold text-foreground mb-6 mt-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Achievements
            </h3>
            <div className="space-y-4">
            {achievements.map((achievement) => (
              <Card key={achievement.title} className="bg-card border-border">
                <CardContent className="pt-6">
                  <p className="font-semibold text-foreground">{achievement.title}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <Card key={cert.title} className="bg-card border-border hover:border-primary/50 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{cert.title}</p>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {cert.type}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
