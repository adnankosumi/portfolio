"use client";

import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-[80vh] bg-gradient-to-br from-gray-50 via-white to-blue-50 text-gray-900">
      <Navbar />

      <section className="flex min-h-screen items-center px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">

          <motion.div
            initial={{ opacity: 0, y: 65 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-3 font-medium text-blue-600">
              Frontend Developer
            </p>

            <h1 className="text-5xl font-bold leading-tight">
              Pershendetje, jam Adnan Kosumi
            </h1>

            <p className="mt-6 max-w-xl text-lg text-gray-600">
              Krijoj faqe moderne dhe responsive duke perdorur
              React, Next.js, TypeScript dhe teknologji moderne te web-it.
            </p>

            <a
              href="#projects"
              className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
            >
              Shiko projektin
            </a>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 65 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl border bg-white p-8 shadow-sm"
          >
            <h3 className="text-2xl font-bold">
              Frontend Skills
            </h3>

            <div className="mt-6 space-y-3 text-gray-600">
              <p>⚛ React</p>
              <p>▲ Next.js</p>
              <p>TS TypeScript</p>
              <p>JS JavaScript</p>
              <p>🎨 HTML & CSS</p>
            </div>

          </motion.div>

        </div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}