import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'How do I buy data?',
    answer: 'Register or log in to your account, fund your wallet using bank transfer, card, or airtime, then go to Data and select your network and plan. Your data is delivered within seconds.',
  },
  {
    question: 'What are the codes for checking data balance?',
    answer: 'MTN: *461*4# | Airtel: *140# | Glo: *127*0# | 9mobile (SME): *229*9# | 9mobile (Gifting): *228#',
  },
  {
    question: 'How do I fund my wallet?',
    answer: 'You can fund your wallet via bank transfer, card payment (Paystack), airtime transfer, or coupon codes. All options are available once you log in to your dashboard.',
  },
  {
    question: 'Do you offer social media services?',
    answer: 'Yes. We offer Instagram, TikTok, Facebook, and YouTube growth services — including likes, followers, and views — delivered quickly and securely.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sky-600 font-semibold uppercase tracking-wider text-sm mb-2">Support</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-lg">
              Quick answers to common questions. Our services are fast, secure, and automated with 24/7 support for registered users.
            </p>
            <div className="mt-10 hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&q=80"
                alt="Support"
                className="rounded-2xl shadow-xl object-cover aspect-square max-w-sm"
              />
            </div>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-slate-900 hover:bg-slate-100/80 transition-colors"
                >
                  <span>{faq.question}</span>
                  <motion.span
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    className="text-sky-600 shrink-0 ml-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-4 text-slate-600 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
