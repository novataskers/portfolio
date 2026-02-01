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
    description: "A comprehensive compilation of my best work in cinematography, editing, and creative production. This reel showcases my range across different styles and technologies.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-the-earth-2041-large.mp4",
    isShowing: true, // Always play this one
  },
  {
    title: "EcoSphere AI",
    description: "A sustainable intelligence platform designed to monitor and optimize environmental impact using advanced machine learning algorithms and real-time data visualization.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-data-processing-on-a-digital-screen-22646-large.mp4",
  },
  {
    title: "Nova Dashboard",
    description: "A high-performance analytics dashboard featuring real-time data streaming, customizable widgets, and seamless integration with multiple cloud services.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-man-working-on-a-laptop-4481-large.mp4",
  },
  {
    title: "Aura Lifestyle",
    description: "A premium lifestyle and wellness application focusing on mindfulness, balanced living, and community-driven health goals with an elegant user interface.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-11604-large.mp4",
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
                   {["Direction", "Production", "Design"].map((tag) => (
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
