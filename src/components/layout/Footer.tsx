import Link from "next/link";
import {
  Trophy,
  MapPin,
  Phone,
  Mail,
  Clock,
  
  ChevronRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020617] text-white">
      <div className="container mx-auto px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Academy Info */}

          <div>

            <div className="mb-6 flex items-center gap-3">

              <div className="rounded-full bg-amber-500 p-3">
                <Trophy className="text-black" />
              </div>

              <div>

                <h2 className="text-2xl font-bold">
                  Firozabad Cricket Academy
                </h2>

                <p className="text-sm text-slate-400">
                  Train • Perform • Achieve
                </p>

              </div>

            </div>

            <p className="leading-7 text-slate-400">
              Join the best cricket academy in Firozabad for
              professional coaching, fitness training,
              tournaments, and player development.
            </p>

            <div className="mt-8 flex gap-4">

           

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-xl font-bold">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {[
                "Home",
                "About",
                "Programs",
                "Facilities",
                "Coaches",
                "Gallery",
                "Contact",
              ].map((item) => (
                <li key={item}>

                  <Link
                    href="#"
                    className="flex items-center gap-2 text-slate-400 transition hover:text-amber-400"
                  >
                    <ChevronRight size={16} />
                    {item}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Programs */}

          <div>

            <h3 className="mb-6 text-xl font-bold">
              Training Programs
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li>Under 10 Coaching</li>

              <li>Under 14 Coaching</li>

              <li>Under 16 Coaching</li>

              <li>Girls Cricket</li>

              <li>Weekend Batch</li>

              <li>Elite Coaching</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-xl font-bold">
              Contact Us
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <MapPin className="mt-1 text-amber-400" />

                <p className="text-slate-400">
                  Firozabad, Uttar Pradesh,
                  India
                </p>

              </div>

              <div className="flex items-center gap-3">

                <Phone className="text-amber-400" />

                <a
                  href="tel:+919999999999"
                  className="text-slate-400 hover:text-amber-400"
                >
                  +91 99999 99999
                </a>

              </div>

              <div className="flex items-center gap-3">

                <Mail className="text-amber-400" />

                <a
                  href="mailto:info@firozabadcricketacademy.com"
                  className="text-slate-400 hover:text-amber-400"
                >
                  info@firozabadcricketacademy.com
                </a>

              </div>

              <div className="flex items-center gap-3">

                <Clock className="text-amber-400" />

                <p className="text-slate-400">
                  Mon - Sun : 6:00 AM - 8:00 PM
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Newsletter */}

        {/* <div className="mt-16 rounded-3xl border border-white/10 bg-slate-900 p-8">

          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row"> */}

            {/* <div>

              <h3 className="text-2xl font-bold">
                Subscribe to Our Newsletter
              </h3>

              <p className="mt-2 text-slate-400">
                Get updates about admissions,
                tournaments, and coaching camps.
              </p>

            </div> */}

            {/* <form className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">

              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-full border border-white/10 bg-slate-800 px-6 py-4 outline-none focus:border-amber-400"
              />

              <button
                className="rounded-full bg-amber-500 px-8 py-4 font-semibold text-black transition hover:bg-amber-400"
              >
                Subscribe
              </button>

            </form> */}
{/* 
          </div>

        </div> */}

        {/* Bottom */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center lg:flex-row">

          <p className="text-slate-500">
            © {new Date().getFullYear()} Firozabad Cricket Academy.
            All Rights Reserved.
          </p>

          <div className="flex gap-6 text-slate-500">

            <Link href="#">
              Privacy Policy
            </Link>

            <Link href="#">
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
}