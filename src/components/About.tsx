import { motion } from 'framer-motion'

// Local image: group laugh — About section
const aboutImage = '/img/group-laugh.jpg'

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-blue-900/90 to-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/10">
              <img
                src={aboutImage}
                alt="Happy customers — we make the internet faster for you"
                className="w-full h-full object-cover aspect-[4/5] object-top"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sky-500/30 rounded-2xl blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <p className="text-sky-400 font-semibold uppercase tracking-wider text-sm mb-4">About us</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              We Make the Internet Faster for You
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Terrabyte VTU is a digital services platform built to help you buy airtime, data, and social media boost without the stress. We offer instant delivery, competitive rates, and round-the-clock support so you can focus on what matters — staying connected.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Whether you're a student, entrepreneur, or content creator, we've got the right plans and packages for you. Join thousands of satisfied users who recharge smarter and browse faster every day.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#register"
                className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-slate-100 transition-colors"
              >
                Get Started
              </a>
              <a
                href="#services"
                className="inline-flex items-center px-6 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
