"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Singh",
    role: "State Level Player",
    image: "/images/testimonials/student1.jpg",
    review:
      "The coaches completely transformed my batting technique. The match practice and fitness sessions helped me perform at the district level.",
  },
  {
    name: "Priya Sharma",
    role: "Parent",
    image: "/images/testimonials/parent1.jpg",
    review:
      "The academy focuses on discipline, fitness, and skill development. My son has improved tremendously in just a few months.",
  },
  {
    name: "Aman Verma",
    role: "District Player",
    image: "/images/testimonials/student2.jpg",
    review:
      "Excellent facilities, experienced coaches, and regular tournaments make this the best cricket academy in Firozabad.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#020617] py-28"
    >
      <div className="container mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-amber-500/10 px-5 py-2 text-sm text-amber-400">
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl font-black">
            What Our Players Say
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Our students and parents trust us because we focus
            on real cricket development and long-term success.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <Quote className="mb-6 text-amber-400" size={40} />

              <p className="leading-8 text-slate-300">
                "{item.review}"
              </p>

              <div className="mt-8 flex">

                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}

              </div>

              <div className="mt-8 flex items-center gap-4">

                <Image
                  src={item.image}
                  alt={item.name}
                  width={70}
                  height={70}
                  className="rounded-full border-2 border-amber-400"
                />

                <div>

                  <h3 className="text-xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-amber-400">
                    {item.role}
                  </p>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}