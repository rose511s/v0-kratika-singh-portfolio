"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, FileText, Code2 } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://www.github.com/rose511s", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/kratikasinghaligarh", label: "LinkedIn" },
  { icon: Mail, href: "mailto:kratikasingh397@gmail.com", label: "Email" },
  { icon: Code2, href: "#", label: "LeetCode" },
  { icon: FileText, href: "https://drive.google.com/file/d/1DPtQEecm835tF35-g4Eeg294YRHs3rIZ/view?usp=drivesdk", label: "Resume" },
]

export function Contact() {
  return (
    <section id="contact" className="px-6 md:px-12 lg:px-24 py-20 bg-secondary/30">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <span className="font-mono text-primary text-sm tracking-wide block mb-2">
            {"// Contact"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {"Let's Connect"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {"I'm currently open to new opportunities. Whether you have a question or just want to say hi, feel free to reach out!"}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {socialLinks.map((link) => (
            <Button
              key={link.label}
              variant="outline"
              size="lg"
              className="gap-2 border-border hover:border-primary hover:text-primary transition-colors"
              asChild
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <link.icon className="w-4 h-4" />
                {link.label}
              </a>
            </Button>
          ))}
        </div>

        <div className="font-mono text-sm text-muted-foreground pt-8 border-t border-border">
          <p>Designed & Built by Kratika Singh</p>
          <p className="mt-2">
            <span className="text-primary">{">"}</span> rose511s.github.io
          </p>
        </div>
      </div>
    </section>
  )
}
