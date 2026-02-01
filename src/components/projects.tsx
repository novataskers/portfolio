"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const projects = [
  {
    title: "EcoSphere AI",
    description: "A sustainable intelligence platform designed to monitor and optimize environmental impact using advanced machine learning algorithms and real-time data visualization.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-the-earth-2041-large.mp4",
  },
  {
    title: "Nova Dashboard",
    description: "A high-performance analytics dashboard featuring real-time data streaming, customizable widgets, and seamless integration with multiple cloud services.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-data-processing-on-a-digital-screen-22646-large.mp4",
  },
  {
    title: "Aura Lifestyle",
    description: "A premium lifestyle and wellness application focusing on mindfulness, balanced living, and community-driven health goals with an elegant user interface.",
    video: "https://assets.mixkit.co/videos/preview/mixkit-man-working-on-a-laptop-4481-large.mp4",
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);

  return (
    <section id="works" className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold font-space tracking-tight">Selected Works</h2>
            <p className="text-muted-foreground text-lg">A showcase of cinematic digital experiences and high-impact design solutions.</p>
          </div>
        </div>

        {/* Main Showreel / Featured Video */}
        <div className="relative aspect-[21/9] w-full rounded-[2.5rem] overflow-hidden border border-muted/30 bg-muted/20 group cursor-pointer shadow-2xl">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-the-earth-2041-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-white uppercase tracking-widest">Featured Showreel</span>
              <h3 className="text-2xl md:text-4xl font-bold text-white font-space">Production Reel 2026</h3>
            </div>
            <div className="hidden md:flex items-center gap-4 text-white/60">
              <span className="text-sm font-medium uppercase tracking-tighter">Play Reel</span>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md">
                <Play size={20} fill="currentColor" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-muted/30 rounded-[2rem] overflow-hidden border border-muted/50 transition-all hover:border-primary/30 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              {/* Media Container */}
              <div className="relative aspect-video overflow-hidden">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                >
                  <source src={project.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />

                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="p-3 rounded-full bg-background/90 backdrop-blur-md border border-muted shadow-lg">
                    <Play size={18} className="text-primary" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold font-space group-hover:text-primary transition-colors flex items-center justify-between">
                  {project.title}
                  <span className="text-xs font-normal text-muted-foreground uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View Project</span>
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden bg-background/95 backdrop-blur-xl border-muted/50 rounded-[2.5rem]">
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
              <div className="p-8 md:p-12 space-y-6">
                <DialogHeader className="space-y-4">
                  <DialogTitle className="text-3xl md:text-5xl font-bold font-space">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="flex flex-wrap gap-4 pt-4">
                   <div className="px-4 py-2 rounded-xl bg-muted/50 border border-muted text-sm font-medium">Direction</div>
                   <div className="px-4 py-2 rounded-xl bg-muted/50 border border-muted text-sm font-medium">CGI Animation</div>
                   <div className="px-4 py-2 rounded-xl bg-muted/50 border border-muted text-sm font-medium">Post-Production</div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
