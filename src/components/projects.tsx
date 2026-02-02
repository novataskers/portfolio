"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const projects = [
    {
      title: "Video Editing, VFx, AI Videos, Ads",
      description: "A high-octane compilation of my best work in cinematography, professional editing, and motion graphics. This showreel highlights my ability to blend visual effects with compelling storytelling.",
      video: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/Portfolio-full-1769984328419.mp4",
      isShowing: true,
      tags: ["Video Editing", "VFX", "AI Videos", "Ads"]
    },
        {
          title: "Motion Graphics, UI/UX Design & Animations",
          description: "Dynamic motion designs and animations that bring brands to life. From logo reveals to complex kinetic typography, focusing on fluid transitions and impactful timing.",
          video: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/PORTFOLIO-1-1770025986409.mp4",
          isShowing: true,
          tags: ["Animation", "Branding", "After Effects"]
        },
    {
      title: "AI Agents, SaaS, AI Software, Apps",
      description: "Custom AI solutions, autonomous agents, and scalable SaaS platforms. Specializing in integrating LLMs, building intuitive user interfaces, and developing high-performance applications.",
        images: [
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/438shots_so-1770043049159.png?width=8000&height=8000&resize=contain",
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/520shots_so-1770043104138.png?width=8000&height=8000&resize=contain",
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/550shots_so-1770043115911.png?width=8000&height=8000&resize=contain",
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/182shots_so-1770044025859.png?width=8000&height=8000&resize=contain",
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/779shots_so-1770044041534.png?width=8000&height=8000&resize=contain",
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/92e43c98-db2e-4e2b-aa10-175b994a78d3/602shots_so-1770044054124.png?width=8000&height=8000&resize=contain"
        ],
      tags: ["AI Agents", "SaaS", "Software", "Apps"]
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
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null);

  return (
    <section id="works" className="py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-8 text-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold font-space tracking-tight">My Portfolio</h2>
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
                {"video" in project && project.video ? (
                  <ProjectVideo 
                    src={project.video} 
                    autoPlay={project.isShowing} 
                  />
                ) : (
                  <AutoSlideshow images={project.images || []} />
                )}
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
        <DialogContent className="max-w-5xl p-0 overflow-hidden bg-background border-muted rounded-2xl">
          {selectedProject && (
            <div className="flex flex-col">
              <div className="relative aspect-video w-full bg-black">
                {"video" in selectedProject && selectedProject.video ? (
                  <video 
                    key={selectedProject.video}
                    src={selectedProject.video}
                    autoPlay 
                    muted
                    controls 
                    loop 
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ModalSlideshow images={selectedProject.images || []} />
                )}
              </div>
              <div className="p-6 md:p-10 space-y-4">
                <DialogHeader>
                  <DialogTitle className="text-2xl md:text-4xl font-bold font-space text-center">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>
                <p className="text-muted-foreground text-center max-w-2xl mx-auto leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-muted/50 rounded-full text-xs font-medium border border-muted">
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
      src={src}
      autoPlay={autoPlay}
      muted 
      loop 
      playsInline
      preload="auto"
      onMouseEnter={(e) => e.currentTarget.play()}
      onMouseLeave={(e) => !autoPlay && e.currentTarget.pause()}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

function AutoSlideshow({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-muted/10">
      <AnimatePresence mode="wait">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt="Project preview"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </AnimatePresence>
    </div>
  );
}

function ModalSlideshow({ images }: { images: string[] }) {
  const [[page, direction], setPage] = useState([0, 0]);

  const imageIndex = ((page % images.length) + images.length) % images.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black group/modal">
      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={page}
          src={images[imageIndex]}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = Math.abs(offset.x) * velocity.x;
            if (swipe < -10000) {
              paginate(1);
            } else if (swipe > 10000) {
              paginate(-1);
            }
          }}
          className="absolute w-full h-full object-contain cursor-grab active:cursor-grabbing"
        />
      </AnimatePresence>

      <button
        className="absolute left-4 z-10 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover/modal:opacity-100 transition-opacity hover:bg-black/60"
        onClick={(e) => {
          e.stopPropagation();
          paginate(-1);
        }}
      >
        <ChevronLeft size={24} />
      </button>

      <button
        className="absolute right-4 z-10 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white opacity-0 group-hover/modal:opacity-100 transition-opacity hover:bg-black/60"
        onClick={(e) => {
          e.stopPropagation();
          paginate(1);
        }}
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              i === imageIndex ? "bg-white w-4" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
