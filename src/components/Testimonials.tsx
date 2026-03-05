import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: 'Terrabyte VTU is my go-to for airtime and data. Great rates, instant delivery, and the support team actually responds. Highly recommend!',
    name: 'Akande Samuel',
    role: 'Content Creator',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80',
  },
  {
    quote: 'Reliable and professional. Buying data and cable subscription has never been this easy. I run a business centre and Terrabyte saves me time every day.',
    name: 'Obi Victor',
    role: 'Business Centre Manager',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80',
  },
  {
    quote: 'The DSTv and data activation speed is unmatched. As an online creator I need things to work fast — Terrabyte delivers. Keep it up!',
    name: 'Sandra Okafor',
    role: 'Digital Creator',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sky-600 font-semibold uppercase tracking-wider text-sm mb-2">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
          <p className="text-slate-600 text-lg">
            Join thousands of satisfied users who recharge and grow with Terrabyte VTU.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/80 border border-slate-100 hover:shadow-xl hover:border-sky-100 transition-all duration-300"
            >
              <p className="text-slate-600 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-sky-100"
                />
                <div>
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-sm text-sky-600">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
