"use client"

import type React from "react"

import { Linkedin, Facebook } from "lucide-react"

export default function Hero() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const contactSection = document.getElementById("contact")
    contactSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="md:ml-72 pt-12 md:pt-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto pb-12 md:pb-20">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start md:items-center">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Md. Tohibur <span className="text-primary">Mandol</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6">EEE Graduate | Researcher | PhD Aspirant</p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              I have expertise in semiconductor device modeling, nanoelectronics, solid-state physics, and micro/nano
              scale biosensor technology. I am seeking research collaboration opportunities focused on the development
              of novel semiconductor devices, compact modeling approaches, and advanced biosensing or computational
              architectures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="px-6 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-medium text-sm text-center"
              >
                Get In Touch
              </a>
              <a
                href="https://drive.google.com/file/d/1p1rTjAl9QAVpw45nqk2JEa-5Dvv-VnWy/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors font-medium text-sm text-center"
              >
                Curriculum Vitae
              </a>
            </div>

            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border border-primary/20 text-primary hover:bg-primary/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/Tohibur.923"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border border-primary/20 text-primary hover:bg-primary/10 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
