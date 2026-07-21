"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import type { YoutubeVideo } from "@/types/youtube";

interface LatestVideosProps {
  videos: YoutubeVideo[];
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function LatestVideos({ videos }: LatestVideosProps) {
  if (videos.length === 0) {
    return null;
  }

  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="section-title text-white">Últimos videos</h2>
          <p className="section-subtitle">
            Nuevas reparaciones, diagnósticos y soluciones explicadas paso a
            paso.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.article
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="card overflow-hidden p-0"
            >
              <Link href={video.url} target="_blank" className="block">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover hover:scale-105 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                    <div className="w-16 h-16 rounded-full bg-danger flex items-center justify-center">
                      <Play size={28} fill="white" className="text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <span className="flex items-center gap-2 text-secondary text-sm font-bold">
                    <Calendar size={14} />
                    {formatDate(video.publishedAt)}
                  </span>

                  <h3 className="text-xl text-white font-bold mt-3 line-clamp-2">
                    {video.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
