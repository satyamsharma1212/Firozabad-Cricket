"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Trophy,
  Users,
  Dumbbell,
  Target,
  ShieldCheck,
  Award,
} from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "Professional Coaching",
    description:
      "Experienced coaches helping every player improve batting, bowling, fielding, and match awareness.",
  },
  {
    icon: Target,
    title: "Match Practice",
    description:
      "Regular practice matches to build confidence and real-game experience.",
  },
  {
    icon: Dumbbell,
    title: "Fitness Training",
    description:
      "Strength, endurance, agility, and injury prevention programs.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Environment",
    description:
      "Professional training with discipline, safety, and player development.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-slate-950 py-24"
    >
      <div className="container mx-auto px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">

              <Image
                src="/images/about.jpg"
                alt="Cricket Coaching in Firozabad"
                width={650}
                height={700}
                className="rounded-3xl"
              />

              <div className="absolute bottom-6 left-6 rounded-3xl bg-amber-500 p-6 text-black shadow-xl">

                <Award className="mb-2 h-8 w-8" />

                <h3 className="text-4xl font-bold">
                  15+
                </h3>

                <p>Years of Excellence</p>

              </div>

            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <span className="rounded-full bg-amber-500/10 px-4 py-2 text-sm text-amber-400">
              About Our Academy
            </span>

            <h2 className="mt-6 text-5xl font-black leading-tight">

              Best Cricket Academy
              <br />

              in
              <span className="text-amber-400">
                {" "}Firozabad
              </span>

            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-300">

              We provide professional cricket coaching for
              beginners, school students, club players, and
              aspiring professionals. Our academy focuses on
              technical skills, fitness, discipline, and
              competitive match practice to help every player
              reach the next level.

            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">

              {features.map((item, index) => {

                const Icon = item.icon;

                return (

                  <div
                    key={index}
                    className="rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:border-amber-400 hover:shadow-lg"
                  >

                    <Icon className="mb-4 h-10 w-10 text-amber-400" />

                    <h3 className="mb-2 text-xl font-bold">
                      {item.title}
                    </h3>

                    <p className="text-gray-400">
                      {item.description}
                    </p>

                  </div>

                );

              })}

            </div>

          </motion.div>

        </div>

        {/* Statistics */}

        <div className="mt-24 grid gap-8 md:grid-cols-4">

          <div className="rounded-3xl bg-slate-900 p-8 text-center">

            <Users className="mx-auto mb-4 h-10 w-10 text-amber-400" />

            <h3 className="text-5xl font-bold">
              1000+
            </h3>

            <p className="mt-3 text-gray-400">
              Students Trained
            </p>

          </div>

          <div className="rounded-3xl bg-slate-900 p-8 text-center">

            <Trophy className="mx-auto mb-4 h-10 w-10 text-amber-400" />

            <h3 className="text-5xl font-bold">
              250+
            </h3>

            <p className="mt-3 text-gray-400">
              Tournament Wins
            </p>

          </div>

          <div className="rounded-3xl bg-slate-900 p-8 text-center">

            <Award className="mx-auto mb-4 h-10 w-10 text-amber-400" />

            <h3 className="text-5xl font-bold">
              60+
            </h3>

            <p className="mt-3 text-gray-400">
              State Players
            </p>

          </div>

          <div className="rounded-3xl bg-slate-900 p-8 text-center">

            <Target className="mx-auto mb-4 h-10 w-10 text-amber-400" />

            <h3 className="text-5xl font-bold">
              15+
            </h3>

            <p className="mt-3 text-gray-400">
              Years Experience
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}