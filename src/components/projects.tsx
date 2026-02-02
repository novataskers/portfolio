"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const projects = [
    {
      title: "Project Showreel",
      description: "A high-octane compilation of my best work in cinematography, professional editing, and motion graphics. This showreel highlights my ability to blend visual effects with compelling storytelling.",
      video: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/Portfolio-full-1769984328419.mp4",
      isShowing: true,
      tags: ["Cinematography", "Editing", "VFX"]
    },
  {
    title: "Professional Motion Graphics",
    description: "Dynamic motion designs and animations that bring brands to life. From logo reveals to complex kinetic typography, focusing on fluid transitions and impactful timing.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-data-processing-on-a-digital-screen-22646-large.mp4",
    tags: ["Animation", "Branding", "After Effects"]
  },
  {
    title: "Hollywood Level VFX & CGI",
    description: "Advanced visual effects and computer-generated imagery that push the boundaries of reality. Specializing in compositing, particle systems, and realistic environment creation.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-man-working-on-a-laptop-4481-large.mp4",
    tags: ["VFX", "CGI", "3D Rendering"]
  },
  {
    title: "High Quality Video Editing",
    description: "Precision editing for ads and creative content. I focus on rhythm, color grading, and sound design to ensure every frame contributes to the narrative flow.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-11604-large.mp4",
    tags: ["Editing", "Color Grading", "Sound Design"]
  },
  {
    title: "AI Video Generation",
    description: "Exploring the frontier of AI-driven content creation. Utilizing the latest stable diffusion and generative video models to create unique, surreal visual experiences.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-the-earth-2041-large.mp4",
    tags: ["AI", "Generative Art", "Innovation"]
  },
  {
    title: "AI Documentaries",
    description: "A new approach to storytelling, combining deep-dive documentary research with AI-enhanced visuals and archival restoration techniques.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-data-processing-on-a-digital-screen-22646-large.mp4",
    tags: ["Documentary", "AI", "Storytelling"]
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);

  return (
    <section id="works" className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold font-space tracking-tight">Selected Works</h2>
          <p className="text-muted-foreground text-lg">A showcase of cinematic digital experiences and high-impact design solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-muted/20 rounded-2xl overflow-hidden border border-muted transition-all hover:border-primary/50 cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden">
                <ProjectVideo 
                  src={project.video} 
                  autoPlay={project.isShowing} 
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-3 rounded-full bg-background/80 backdrop-blur-md border border-muted shadow-lg">
                    <Play size={20} className="text-primary" fill="currentColor" />
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold font-space group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-background border-muted rounded-2xl">
          {selectedProject && (
            <div className="flex flex-col">
              <div className="relative aspect-video w-full bg-black">
                  <video 
                    autoPlay 
                    controls 
                    loop 
                    playsInline
                    className="w-full h-full object-contain"
                  >
                  <source src={selectedProject.video} type="video/mp4" />
                </video>
              </div>
              <div className="p-6 md:p-10 space-y-4">
                <DialogHeader>
                  <DialogTitle className="text-2xl md:text-4xl font-bold font-space">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-base md:text-lg text-muted-foreground leading-relaxed pt-2">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>
                
                  <div className="flex flex-wrap gap-2 pt-2">
                     {selectedProject.tags.map((tag) => (
                       <span key={tag} className="px-3 py-1 rounded-full bg-muted text-xs font-medium">
                         {tag}
                       </span>
                     ))}
                  </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ProjectVideo({ src, autoPlay }: { src: string; autoPlay?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (autoPlay && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [autoPlay]);

  return (
    <video 
      ref={videoRef}
      autoPlay={autoPlay}
      muted 
      loop 
      playsInline
      onMouseEnter={(e) => e.currentTarget.play()}
      onMouseLeave={(e) => !autoPlay && e.currentTarget.pause()}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
