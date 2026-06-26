"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Trophy, Users, Medal, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#030712]">

      {/* Background */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/images/cricket-stadium.jpg')",
        }}
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/75" />

      {/* Gradient */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/70 to-transparent" />

      {/* Glow */}

      <div className="absolute left-20 top-40 h-72 w-72 rounded-full bg-amber-500/20 blur-[120px]" />

<div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .6 }}
              className="rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm text-amber-400"
            >
              🏏 Best Cricket Academy in Firozabad
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .2 }}
              className="mt-8 text-5xl font-black leading-tight md:text-7xl"
            >
              Train Like a
              <br />

              <span className="text-amber-400">
                Champion
              </span>

              <br />

              Play Like a
              <br />

              Legend
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .4 }}
              className="mt-8 max-w-xl text-lg leading-8 text-gray-300"
            >
              Join the best cricket coaching academy in
              Firozabad. Learn batting, bowling, fielding,
              fitness and match strategies from experienced
              coaches.
            </motion.p>

            {/* Buttons */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .6 }}
              className="mt-10 flex flex-wrap gap-5"
            >
              <button className="flex items-center gap-2 rounded-full bg-amber-500 px-8 py-4 font-semibold text-black transition hover:scale-105">
                Join Academy

                <ArrowRight size={18} />
              </button>

              <button className="flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 transition hover:border-amber-500">
                <Play size={18} />

                Watch Video
              </button>
            </motion.div>

          </div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative hidden lg:block"
          >

            <motion.img
              animate={{
                y: [-15, 15, -15],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              src="/images/player.png"
              alt="Cricket Player"
              className="mx-auto w-[500px]"
            />

            {/* Floating Card */}

            <div className="glass absolute left-0 top-16 rounded-3xl p-6">

              <Users className="mb-3 text-amber-400" />

              <h3 className="text-4xl font-bold">
                1000+
              </h3>

              <p className="text-gray-400">
                Students
              </p>

            </div>

            <div className="glass absolute bottom-12 right-0 rounded-3xl p-6">

              <Trophy className="mb-3 text-amber-400" />

              <h3 className="text-4xl font-bold">
                250+
              </h3>

              <p className="text-gray-400">
                Tournament Wins
              </p>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Bottom Stats */}

      <div className="absolute bottom-10 left-1/2 hidden w-full max-w-6xl -translate-x-1/2 lg:block">

        <div className="glass grid grid-cols-4 rounded-3xl p-8">

          <div className="text-center">
            <Medal className="mx-auto mb-3 text-amber-400" />
            <h3 className="text-4xl font-bold">
              15+
            </h3>
            <p className="text-gray-400">
              Years Experience
            </p>
          </div>

          <div className="text-center">
            <Users className="mx-auto mb-3 text-amber-400" />
            <h3 className="text-4xl font-bold">
              1000+
            </h3>
            <p className="text-gray-400">
              Students
            </p>
          </div>

          <div className="text-center">
            <Trophy className="mx-auto mb-3 text-amber-400" />
            <h3 className="text-4xl font-bold">
              300+
            </h3>
            <p className="text-gray-400">
              District Players
            </p>
          </div>

          <div className="text-center">
            <Star className="mx-auto mb-3 text-amber-400" />
            <h3 className="text-4xl font-bold">
              50+
            </h3>
            <p className="text-gray-400">
              State Players
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}