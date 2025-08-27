import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need to know coding before joining?',
    answer: 'No prior coding is required! We start from the basics and gradually build up, with plenty of beginner-friendly resources.',
  },
  {
    question: 'What tools will I learn?',
    answer: 'You’ll learn to work with leading frameworks like LangChain, Rasa, Dialogflow, Microsoft Bot Framework, and more.',
  },
  {
    question: 'How long does it take to complete the program?',
    answer: 'Most students finish in 4–8 weeks, depending on how much time you invest weekly.',
  },
  {
    question: 'Will I get a certificate?',
    answer: 'Yes, you will receive a Certificate of Mastery upon successful completion of the course.',
  },
  {
    question: 'Can I build my own AI agent after this course?',
    answer: 'Absolutely! The course is designed so you can build, test, and deploy your own AI agents confidently.',
  },
  {
    question: 'What kind of support will I get?',
    answer: 'You get lifetime community access, dedicated instructor Q&A sessions, and a personal mentorship bonus.',
  },
  {
    question: 'What career opportunities can I explore after this?',
    answer: 'AI developer, chatbot designer, conversation designer, AI project manager, and freelance opportunities are all possible.',
  }
]


const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-center text-purple-400 mb-12"
      >
        Frequently Asked Questions
      </motion.h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg border border-purple-500/30 overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800/50 transition-colors"
            >
              <span className="text-white font-semibold">{faq.question}</span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-5 h-5 text-purple-400" />
              </motion.div>
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4"
                >
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;