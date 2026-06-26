"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  CalendarDays,
  Users,
} from "lucide-react";

const programs = [
  {
    title: "Under 10",
    age: "6 - 10 Years",
    duration: "3 Days / Week",
    fee: "₹1500 / Month",
    color: "from-amber-500 to-yellow-400",
  },
  {
    title: "Under 14",
    age: "11 - 14 Years",
    duration: "5 Days / Week",
    fee: "₹2200 / Month",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Under 16",
    age: "15 - 16 Years",
    duration: "6 Days / Week",
    fee: "₹2500 / Month",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Under 19",
    age: "17 - 19 Years",
    duration: "6 Days / Week",
    fee: "₹3000 / Month",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Girls Cricket",
    age: "All Ages",
    duration: "5 Days / Week",
    fee: "₹2200 / Month",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Weekend Batch",
    age: "All Ages",
    duration: "Saturday & Sunday",
    fee: "₹1800 / Month",
    color: "from-orange-500 to-red-500",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="bg-[#020617] py-28"
    >
      <div className="container mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-amber-500/10 px-5 py-2 text-sm text-amber-400">
            Training Programs
          </span>

          <h2 className="mt-6 text-5xl font-black">
            Cricket Coaching Programs
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Choose the perfect training program based on your
            age, experience, and cricket goals.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
            >
              {/* Gradient */}

              <div
                className={`h-2 bg-gradient-to-r ${program.color}`}
              />

              <div className="p-8">

                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/10 text-5xl">
                  🏏
                </div>

                <h3 className="text-3xl font-bold">
                  {program.title}
                </h3>

                <div className="mt-8 space-y-4">

                  <div className="flex items-center gap-3 text-slate-300">
                    <Users size={18} />
                    {program.age}
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <Clock3 size={18} />
                    {program.duration}
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <CalendarDays size={18} />
                    {program.fee}
                  </div>

                </div>

                <button
                  className="mt-10 flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 py-4 font-semibold text-black transition duration-300 hover:bg-amber-400"
                >
                  Enroll Now
                  <ArrowRight size={18} />
                </button>

              </div>

              {/* Hover Glow */}

              <div className="absolute inset-0 -z-10 scale-95 bg-amber-500/0 blur-3xl transition duration-500 group-hover:bg-amber-500/20" />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}