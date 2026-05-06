"use client"

import Image from "next/image"
import { Github, Linkedin, Mail, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { icon: Github, href: "https://www.github.com/rose511s", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/kratikasinghaligarh", label: "LinkedIn" },
  { icon: Mail, href: "mailto:kratikasingh397@gmail.com", label: "Email" },
  { icon: FileText, href: "https://drive.google.com/file/d/1DPtQEecm835tF35-g4Eeg294YRHs3rIZ/view?usp=drivesdk", label: "Resume" },
]

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-5xl">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
          <div className="flex-1">
            <div className="mb-6">
              <span className="font-mono text-primary text-sm tracking-wide">
                {"// Hello, I'm"}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
              <span className="text-foreground">Kratika Singh</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-muted-foreground mb-8">
              Network Engineer & Developer
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
              I bridge the gap between <span className="text-primary">physical infrastructure</span> and 
              <span className="text-primary"> intelligent software</span>. From managing Cisco networks and 
              NOC operations to building ML models and React applications, I craft solutions 
              that connect the hardware and software worlds.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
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
                    <span className="hidden sm:inline">{link.label}</span>
                  </a>
                </Button>
              ))}
            </div>

            <div className="font-mono text-sm text-muted-foreground">
              <span className="text-primary">const</span> status = <span className="text-primary">{'"'}</span>Open to opportunities<span className="text-primary">{'"'}</span>;
            </div>
          </div>

          <div className="flex-shrink-0 flex justify-center md:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/40 via-primary/20 to-transparent rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2 border-primary/30 ring-1 ring-primary/10 ring-offset-4 ring-offset-background">
                <Image
                  src="/images/profile.jpg"
                  alt="Kratika Singh"
                  fill
                  className="object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
