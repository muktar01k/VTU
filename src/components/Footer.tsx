import { motion } from 'framer-motion'

const footerLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#pricing', label: 'Pricing' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <a href="#" className="inline-block">
            <span className="text-2xl font-bold">
              Terrabyte<span className="text-sky-400">VTU</span>
            </span>
          </a>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Your one-stop platform for airtime, data bundles, and social media boost. Fast, secure, and available 24/7.
          </p>
        </motion.div>

        <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Terrabyte VTU. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
