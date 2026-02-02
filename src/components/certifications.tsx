"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { FaMedal } from "react-icons/fa";

export function Certifications() {
  return (
    <section className="py-20 px-6 bg-muted/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Certificate Banner */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <div className="relative rounded-xl overflow-hidden border border-muted shadow-2xl">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/Untitled-design-1-1770046998003.png?width=8000&height=8000&resize=contain"
                alt="Professional Certificates"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Right: Medal Animation & Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold font-space text-primary">
                5-Star Rated Freelancer on PeoplePerHour
              </h3>
            </div>

            <div className="relative">
              {/* Medal Animation */}
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="relative z-10"
              >
                <div className="relative">
                  <FaMedal className="text-[120px] md:text-[160px] text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 flex flex-col items-center">
                    <div className="flex -space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className="text-white fill-white drop-shadow-md"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-muted/50 rounded-xl border border-muted/80 backdrop-blur-sm"
              >
                <span className="text-lg font-bold font-space text-foreground">
                  6+ Years of Experience
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
