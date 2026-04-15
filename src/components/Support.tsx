import React from 'react';
import { HelpCircle, Mail, Phone, MessageCircle, ExternalLink, Book, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function Support() {
  const supportOptions = [
    {
      title: "Direct Support",
      description: "Get in touch with our technical team for immediate assistance.",
      icon: <Phone className="text-emerald-500" />,
      action: "Call Us",
      link: "tel:+1234567890",
      color: "bg-emerald-50"
    },
    {
      title: "Email Support",
      description: "Send us your queries and we'll get back to you within 24 hours.",
      icon: <Mail className="text-blue-500" />,
      action: "Email Us",
      link: "mailto:support@alkhairdental.com",
      color: "bg-blue-50"
    },
    {
      title: "WhatsApp Help",
      description: "Quick chat support for appointment and prescription queries.",
      icon: <MessageCircle className="text-green-500" />,
      action: "Chat Now",
      link: "https://wa.me/1234567890",
      color: "bg-green-50"
    }
  ];

  const faqs = [
    {
      q: "How do I access my Patient ID?",
      a: "Your Patient ID is printed at the top of every prescription issued by Alkhair Dental. You can also find it on your digital ID card in the portal."
    },
    {
      q: "Can I book appointments online?",
      a: "Yes! Once logged into your patient portal, go to the 'Appointments' tab to see available slots and book your next visit."
    },
    {
      q: "Is my medical data secure?",
      a: "Absolutely. We use industry-standard encryption and Firebase security protocols to ensure only you and your doctor can access your history."
    }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Help & Support</h1>
          <p className="text-slate-500 mt-1">We're here to help you make the most of your portal.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold border border-emerald-100">
          <ShieldCheck size={16} />
          Verified Support Channel
        </div>
      </div>

      {/* Support Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {supportOptions.map((option, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${option.color} rounded-3xl p-8 border border-white/50 shadow-sm hover:shadow-md transition-all group`}
          >
            <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
              {option.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{option.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">{option.description}</p>
            <a
              href={option.link}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors"
            >
              {option.action}
              <ExternalLink size={14} />
            </a>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* FAQ Section */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-slate-100 rounded-2xl">
              <Book className="w-6 h-6 text-slate-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-2">
                <h4 className="font-bold text-slate-900 flex items-start gap-2">
                  <span className="text-emerald-500">Q:</span> {faq.q}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Hosting/Deployment Info */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                <HelpCircle className="w-6 h-6 text-emerald-400" />
              </div>
              <h2 className="text-2xl font-bold">Hosting & Deployment</h2>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              This application is built with React and Vite. To deploy it on your own hosting (like Hostinger), follow these simple steps:
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">1</div>
                <p className="text-sm">Run <code className="bg-white/10 px-2 py-1 rounded">npm run build</code> in your terminal.</p>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">2</div>
                <p className="text-sm">Locate the <code className="bg-white/10 px-2 py-1 rounded">dist</code> folder in your project root.</p>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">3</div>
                <p className="text-sm">Upload all contents of <code className="bg-white/10 px-2 py-1 rounded">dist</code> to your Hostinger <code className="bg-white/10 px-2 py-1 rounded">public_html</code> folder.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
