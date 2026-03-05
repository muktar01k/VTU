import { motion } from 'framer-motion'

const services = [
  {
    title: 'Data Bundles',
    description: 'Affordable data plans for MTN, Airtel, Glo, and 9mobile. Browse, stream, and work without breaking the bank.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580c7c3e?w=600&q=80',
    gradient: 'from-blue-500 to-sky-600',
  },
  {
    title: 'Airtime Top-up',
    description: 'Instant airtime for all networks. Recharge your line or send airtime to family and friends in seconds.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
    gradient: 'from-sky-500 to-cyan-600',
  },
  {
    title: 'Social Media Boost',
    description: 'Grow your Instagram, TikTok, Facebook, and YouTube with real engagement. Likes, followers, and views delivered fast.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'Cable TV',
    description: 'DSTv, GOtv, Startimes — pay your subscription instantly and enjoy your favourite channels without delay.',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80',
    gradient: 'from-indigo-500 to-blue-600',
  },
  {
    title: 'Utility Bills',
    description: 'Electricity (PHCN), and other bills paid in one place. Quick, secure, and hassle-free.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    gradient: 'from-slate-600 to-blue-700',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sky-600 font-semibold uppercase tracking-wider text-sm mb-2">What we offer</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-slate-600 text-lg">
            Everything you need to stay connected and run your digital life — all from one platform.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.a
              key={service.title}
              href="#register"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group block rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-300"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-60`} />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white drop-shadow-lg">{service.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-600 group-hover:text-slate-800">{service.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
