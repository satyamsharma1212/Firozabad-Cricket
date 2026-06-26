"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface JoinNowModalProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function JoinNowModal({
  open,
  setOpen,
}: JoinNowModalProps) {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    age: "",
    program: "",
    batch: "Morning",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(formData);

    alert("Admission request submitted successfully!");

    setOpen(false);

    setFormData({
      studentName: "",
      parentName: "",
      phone: "",
      email: "",
      age: "",
      program: "",
      batch: "Morning",
      message: "",
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            {/* Overlay */}

            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            {/* Modal */}

            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 60 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="fixed left-1/2 top-1/2 z-50 w-[95%] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl"
              >
                {/* Close */}

                <Dialog.Close asChild>
                  <button className="absolute right-5 top-5 rounded-full bg-slate-800 p-2 hover:bg-red-500">
                    <X size={20} />
                  </button>
                </Dialog.Close>

                {/* Header */}

                <div className="mb-8 text-center">

                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500">

                    <Trophy className="h-10 w-10 text-black" />

                  </div>

                  <h2 className="text-4xl font-bold text-white">
                    Join Our Academy
                  </h2>

                  <p className="mt-2 text-slate-400">
                    Fill the admission form and our team will
                    contact you shortly.
                  </p>

                </div>

                {/* Form */}

                <form
                  onSubmit={handleSubmit}
                  className="grid gap-5 md:grid-cols-2"
                >
                  <input
                    name="studentName"
                    placeholder="Student Name"
                    value={formData.studentName}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400"
                  />

                  <input
                    name="parentName"
                    placeholder="Parent Name"
                    value={formData.parentName}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400"
                  />

                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400"
                  />

                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400"
                  />

                  <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400"
                  />

                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400"
                  >
                    <option value="">Select Program</option>
                    <option>Under 10</option>
                    <option>Under 14</option>
                    <option>Under 16</option>
                    <option>Under 19</option>
                    <option>Girls Cricket</option>
                    <option>Weekend Batch</option>
                  </select>

                  <select
                    name="batch"
                    value={formData.batch}
                    onChange={handleChange}
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400 md:col-span-2"
                  >
                    <option>Morning Batch</option>
                    <option>Evening Batch</option>
                  </select>

                  <textarea
                    rows={4}
                    name="message"
                    placeholder="Additional Message"
                    value={formData.message}
                    onChange={handleChange}
                    className="rounded-xl border border-white/10 bg-slate-800 px-4 py-3 outline-none focus:border-amber-400 md:col-span-2"
                  />

                  <button
                    type="submit"
                    className="mt-3 rounded-full bg-amber-500 py-4 text-lg font-semibold text-black transition hover:bg-amber-400 md:col-span-2"
                  >
                    Submit Admission
                  </button>
                </form>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}