"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, ArrowRight } from "lucide-react";

const gallery = [
  {
    image: "/images/gallery/gallery1.jpg",
    title: "Professional Batting Practice",
    size: "lg:col-span-2",
  },
  {
    image: "/images/gallery/gallery2.jpg",
    title: "Bowling Session",
    size: "",
  },
  {
    image: "/images/gallery/gallery3.jpg",
    title: "Fitness Training",
    size: "",
  },
  {
    image: "/images/gallery/gallery4.jpg",
    title: "Tournament Match",
    size: "lg:col-span-2",
  },
  {
    image: "/images/gallery/gallery5.jpg",
    title: "Fielding Practice",
    size: "",
  },
  {
    image: "/images/gallery/gallery6.jpg",
    title: "Team Celebration",
    size: "",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-slate-950 py-28"
    >
      <div className="container mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-amber-500/10 px-5 py-2 text-sm text-amber-400">
            Academy Gallery
          </span>

          <h2 className="mt-6 text-5xl font-black">
            Moments That Inspire Champions
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Explore our training sessions, tournaments,
            achievements and unforgettable memories from the
            best cricket academy in Firozabad.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">

          {gallery.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: .9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * .08 }}
              viewport={{ once: true }}
              className={`group relative h-80 overflow-hidden rounded-3xl ${item.size}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8">

                <Camera className="mb-4 text-amber-400" />

                <h3 className="text-2xl font-bold">

                  {item.title}

                </h3>

              </div>

            </motion.div>
          ))}

        </div>

        <div className="mt-16 text-center">

          <button className="inline-flex items-center gap-3 rounded-full bg-amber-500 px-8 py-4 font-semibold text-black transition hover:scale-105 hover:bg-amber-400">

            View Complete Gallery

            <ArrowRight size={18} />

          </button>

        </div>

      </div>
    </section>
  );
}