"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import type { YoutubeVideo } from "@/types/youtube";

interface FeaturedVideoProps {
  video: YoutubeVideo;
}

export default function FeaturedVideo({ video }: FeaturedVideoProps) {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Imagen video */}
          <div className="relative group overflow-hidden rounded-3xl">
            <Image
              src={video.thumbnail}
              alt={video.title}
              width={900}
              height={600}
              className="object-cover w-full aspect-video group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Link
                href={video.url}
                target="_blank"
                className="w-20 h-20 rounded-full bg-danger flex items-center justify-center hover:scale-110 transition"
              >
                <Play size={35} fill="white" className="text-white ml-1" />
              </Link>
            </div>
          </div>

          {/* Texto */}
          <div>
            <div className="flex items-center gap-3 text-secondary font-bold mb-5">
              <Youtube size={24} />
              VIDEO DESTACADO
            </div>

            <h2 className="text-4xl md:text-5xl text-white mb-6">
              {video.title}
            </h2>

            <p className="text-lg mb-8 line-clamp-4">{video.description}</p>

            <Link href={video.url} target="_blank" className="btn-primary">
              Ver reparación completa
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
