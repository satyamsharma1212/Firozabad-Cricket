"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Lightbulb,
  Car,
  Coffee,
  ShieldCheck,
  Trophy,
} from "lucide-react";

const facilities = [
  {
    title: "International Turf Wickets",
    image: "/images/facilities/turf.jpg",
    icon: Trophy,
    description:
      "Professional turf wickets designed to simulate real match conditions.",
  },
  {
    title: "Indoor Practice Nets",
    image: "/images/facilities/nets.jpg",
    icon: ShieldCheck,
    description:
      "Train throughout the year with covered practice nets.",
  },
  {
    title: "Modern Fitness Gym",
    image: "/images/facilities/gym.jpg",
    icon: Dumbbell,
    description:
      "Strength, conditioning and injury prevention programs.",
  },
  {
    title: "Flood Light Practice",
    image: "/images/facilities/floodlight.jpg",
    icon: Lightbulb,
    description:
      "Evening coaching sessions under professional floodlights.",
  },
  {
    title: "Players Lounge",
    image: "/images/facilities/lounge.jpg",
    icon: Coffee,
    description:
      "Comfortable waiting area with refreshments for players and parents.",
  },
  {
    title: "Parking Facility",
    image: "/images/facilities/parking.jpg",
    icon: Car,
    description:
      "Safe and spacious parking inside the academy campus.",
  },
];

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="bg-slate-950 py-28"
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
            Academy Facilities
          </span>

          <h2 className="mt-6 text-5xl font-black">
            World-Class Cricket Infrastructure
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Our cricket academy in Firozabad provides modern
            training facilities to help players perform at
            their best.
          </p>
        </motion.div>

        {/* Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {facilities.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .1 }}
                viewport={{ once: true }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
              >

                <div className="relative h-64 overflow-hidden">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  <div className="absolute left-6 top-6 rounded-full bg-amber-500 p-4">

                    <Icon className="text-black" />

                  </div>

                </div>

                <div className="p-8">

                  <h3 className="text-2xl font-bold">

                    {item.title}

                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">

                    {item.description}

                  </p>

                </div>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}