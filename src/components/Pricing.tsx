import { motion } from 'framer-motion'

const networks = [
  {
    name: 'MTN',
    color: 'yellow',
    plans: [
      { size: '1GB', price: '₦300', validity: '30 days' },
      { size: '2GB', price: '₦600', validity: '30 days' },
      { size: '5GB', price: '₦1,400', validity: '30 days' },
      { size: '10GB', price: '₦2,800', validity: '30 days' },
    ],
  },
  {
    name: 'Airtel',
    color: 'red',
    plans: [
      { size: '1GB', price: '₦320', validity: '30 days' },
      { size: '2GB', price: '₦620', validity: '30 days' },
      { size: '5GB', price: '₦1,450', validity: '30 days' },
      { size: '10GB', price: '₦2,850', validity: '30 days' },
    ],
  },
  {
    name: 'Glo',
    color: 'green',
    plans: [
      { size: '1GB', price: '₦280', validity: '30 days' },
      { size: '2GB', price: '₦550', validity: '30 days' },
      { size: '5GB', price: '₦1,350', validity: '30 days' },
      { size: '10GB', price: '₦2,700', validity: '30 days' },
    ],
  },
  {
    name: '9mobile',
    color: 'green',
    plans: [
      { size: '1GB', price: '₦290', validity: '30 days' },
      { size: '2GB', price: '₦580', validity: '30 days' },
      { size: '5GB', price: '₦1,380', validity: '30 days' },
      { size: '10GB', price: '₦2,750', validity: '30 days' },
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sky-600 font-semibold uppercase tracking-wider text-sm mb-2">Data plans</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Our Pricing</h2>
          <p className="text-slate-600 text-lg">
            Competitive data bundle prices. Create an account to see full plans and buy instantly.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {networks.map((network, i) => (
            <motion.div
              key={network.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl shadow-lg shadow-slate-200/80 border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-sky-100/50 hover:border-sky-200 transition-all duration-300"
            >
              <div className="bg-gradient-to-br from-sky-500 to-blue-600 px-6 py-6 text-center">
                <h3 className="text-xl font-bold text-white">{network.name} Data</h3>
              </div>
              <div className="p-4">
                <ul className="space-y-3">
                  {network.plans.map((plan) => (
                    <li key={plan.size} className="flex justify-between items-center text-sm">
                      <span className="font-medium text-slate-700">{plan.size}</span>
                      <span className="text-sky-600 font-bold">{plan.price}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#register"
                  className="mt-6 block w-full py-3 rounded-xl bg-slate-900 text-white font-semibold text-center hover:bg-slate-800 transition-colors"
                >
                  Buy Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
