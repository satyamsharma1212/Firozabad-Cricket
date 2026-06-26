"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
 
 
  Award,
  Trophy,
} from "lucide-react";

const coaches = [
  {
    name: "Rahul Sharma",
    role: "Head Cricket Coach",
    experience: "15+ Years Experience",
    image: "/images/coaches/coach1.jpg",
    about:
      "Specialist batting coach with experience coaching district and state-level players.",
  },
  {
    name: "Amit Verma",
    role: "Fast Bowling Coach",
    experience: "10+ Years Experience",
    image: "/images/coaches/coach2.jpg",
    about:
      "Professional bowling coach focusing on pace, swing, and match strategy.",
  },
  {
    name: "Vikram Singh",
    role: "Fitness & Fielding Coach",
    experience: "8+ Years Experience",
    image: "/images/coaches/coach3.jpg",
    about:
      "Certified strength and conditioning trainer for young cricketers.",
  },
];

export default function Coaches() {
  return (
    <section
      id="coaches"
      className="bg-[#020617] py-28"
    >
      <div className="container mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-amber-500/10 px-5 py-2 text-sm text-amber-400">
            Meet Our Experts
          </span>

          <h2 className="mt-6 text-5xl font-black">
            Professional Cricket Coaches
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Learn from experienced coaches dedicated to helping
            every player achieve their cricketing goals.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">

          {coaches.map((coach, index) => (
            <motion.div
              key={coach.name}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
            >

              <div className="relative h-[420px] overflow-hidden">

                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full bg-amber-500 px-5 py-2 font-semibold text-black">

                  {coach.experience}

                </div>

              </div>

              <div className="p-8">

                <h3 className="text-3xl font-bold">

                  {coach.name}

                </h3>

                <p className="mt-2 text-amber-400">

                  {coach.role}

                </p>

                <p className="mt-6 leading-7 text-slate-400">

                  {coach.about}

                </p>

                <div className="mt-8 flex gap-4">

                  <button className="rounded-full bg-slate-800 p-3 transition hover:bg-amber-500 hover:text-black">

                 
                  </button>

                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">

                  <div className="flex items-center gap-2">

                    <Award className="text-amber-400" />

                    Certified Coach

                  </div>

                  <div className="flex items-center gap-2">

                    <Trophy className="text-amber-400" />

                    BCCI Level

                  </div>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}