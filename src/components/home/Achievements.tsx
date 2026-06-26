"use client";

import { Trophy, Users, Medal, Star } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const stats = [
  {
    number: 1000,
    suffix: "+",
    title: "Students Trained",
    icon: Users,
  },
  {
    number: 250,
    suffix: "+",
    title: "Tournament Wins",
    icon: Trophy,
  },
  {
    number: 75,
    suffix: "+",
    title: "State Players",
    icon: Medal,
  },
  {
    number: 20,
    suffix: "+",
    title: "National Players",
    icon: Star,
  },
];

export default function Achievements() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      id="achievements"
      ref={ref}
      className="bg-slate-950 py-28"
    >
      <div className="container mx-auto px-6">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-amber-500/10 px-5 py-2 text-sm text-amber-400">
            Academy Achievements
          </span>

          <h2 className="mt-6 text-5xl font-black">
            Building Future Cricket Champions
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Our achievements reflect years of dedication,
            discipline, and excellence in cricket coaching.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-slate-900 p-10 text-center transition hover:-translate-y-2 hover:border-amber-400"
              >

                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/10">

                  <Icon className="h-10 w-10 text-amber-400" />

                </div>

                <h3 className="text-5xl font-black text-white">

                  {inView && (
                    <CountUp
                      end={item.number}
                      duration={2}
                    />
                  )}

                  {item.suffix}

                </h3>

                <p className="mt-4 text-lg text-slate-400">

                  {item.title}

                </p>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}