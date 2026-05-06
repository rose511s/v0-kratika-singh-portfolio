import { GraduationCap, School, Calendar, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const educationData = [
  {
    degree: "Bachelor of Technology",
    field: "Information Technology",
    institution: "Rajkiya Engineering College, Bijnor (AKTU)",
    percentage: "86%",
    duration: "Nov 2021 - Jun 2025",
    location: "Uttar Pradesh",
    icon: GraduationCap,
  },
  {
    degree: "Intermediate",
    field: "12th Standard",
    institution: "Wisdom Public School",
    percentage: "91.2%",
    duration: "Mar 2020",
    location: "Aligarh, UP",
    icon: School,
  },
  {
    degree: "High School",
    field: "10th Standard",
    institution: "Wisdom Public School",
    percentage: "91.2%",
    duration: "Mar 2018",
    location: "Aligarh, UP",
    icon: School,
  },
]

export function Education() {
  return (
    <section id="education" className="py-20 md:py-28 bg-card/50">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Education
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic journey and qualifications
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border hidden md:block" />

          <div className="space-y-8">
            {educationData.map((edu, index) => (
              <div
                key={edu.degree + edu.institution}
                className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full border-4 border-background hidden md:block" style={{ top: "2rem" }} />

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                  <Card className="bg-card border-border hover:border-primary/50 transition-colors">
                    <CardHeader className="pb-2">
                      <div className={`flex items-center gap-3 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <edu.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <CardTitle className="text-lg text-foreground">{edu.degree}</CardTitle>
                          <p className="text-sm text-primary font-medium">{edu.field}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground font-medium mb-2">{edu.institution}</p>
                      <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {edu.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {edu.location}
                        </span>
                      </div>
                      <div className={`mt-3 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                          {edu.percentage}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Spacer for timeline alignment */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
