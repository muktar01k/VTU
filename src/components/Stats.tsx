import { motion } from 'framer-motion'

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '5+', label: 'Years Experience' },
  { value: '99%', label: 'Customer Satisfaction' },
]

export default function Stats() {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-r from-sky-600 to-blue-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center text-white"
            >
              <p className="text-4xl sm:text-5xl font-bold mb-2">{stat.value}</p>
              <p className="text-sky-100 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
