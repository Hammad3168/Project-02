import React, { useState } from "react";

import {
  FaRocket,
  FaShoppingCart,
  FaRegBuilding,
  FaCheck,
} from "react-icons/fa";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";

const PricingPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const plans = [
    {
      title: "STARTUP PLAN",
      price: "Rs. 1,500",
      icon: <FaRocket className="w-6 h-6 text-teal-600" />,
      features: [
        "Up to 50 Products",
        "Basic Theme",
        "E-mail Support",
        "Custom Domain",
      ],
      buttonText: "Get Started",
      isPopular: false,
    },
    {
      title: "BUSINESS PLAN",
      price: "Rs. 3,500",
      icon: <FaShoppingCart className="w-6 h-6 text-white" />,
      features: [
        "Up to 500 Products",
        "Custom Theme",
        "Priority Support",
        "Payment Gateway Integration",
        "Advanced SEO Tools",
      ],
      buttonText: "Choose Plan",
      isPopular: true,
    },
    {
      title: "ENTERPRISE PLAN",
      price: "Contact Us",
      subPrice: "Custom Pricing",
      icon: <FaRegBuilding className="w-6 h-6 text-amber-600" />,
      features: [
        "Unlimited Products",
        "Custom Solutions",
        "24/7 Dedicated Manager",
        "Advanced Analytics",
        "API Access",
      ],
      buttonText: "Consult Now",
      isPopular: false,
    },
  ];

  const faqs = [
    {
      q: "Can I change my plan later?",
      a: "Yes, you can upgrade or downgrade your plan at any time from your dashboard settings instantly.",
    },
    {
      q: "How do I upgrade my plan?",
      a: "Simply navigate to the billing section in your profile, select your new desired plan, and proceed with the payment.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "We accept all major credit/debit cards, JazzCash, EasyPaisa, and direct bank transfers.",
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Absolutely. There are no lock-in contracts, and you can cancel your subscription whenever you want.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-teal-50 via-slate-50 to-cyan-50 font-sans text-slate-800 flex flex-col justify-between relative overflow-hidden">
      {/* Decorative Background Shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 border-[30px] border-teal-100/40 rounded-full -translate-x-1/2 -translate-y-1/2 rotate-45 pointer-events-none hidden md:block" />
      <div className="absolute bottom-0 right-0 w-80 h-80 border-[40px] border-cyan-100/40 rounded-3xl translate-x-1/3 translate-y-1/3 rotate-12 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto mt-5 sm:px-6 lg:px-8 w-full z-10">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
            OFFERS AND PRICING PLANS
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Choose the best plan for your e-commerce journey
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between overflow-hidden bg-white
                ${plan.isPopular ? "border-2 border-teal-500 scale-105 z-10 md:my-0 my-4" : "border border-slate-100 md:my-4"}`}
            >
              {plan.isPopular && (
                <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-xs font-bold uppercase tracking-widest text-center py-2 w-full">
                  Most Popular
                </div>
              )}

              <div
                className={`p-6 ${plan.isPopular ? "bg-gradient-to-b from-teal-600 to-cyan-700 text-white" : "bg-slate-50"}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-sm font-extrabold uppercase tracking-wider ${plan.isPopular ? "text-teal-100" : "text-slate-500"}`}
                  >
                    {plan.title}
                  </span>
                  <div
                    className={`p-2.5 rounded-xl ${plan.isPopular ? "bg-white/10" : "bg-teal-50"}`}
                  >
                    {plan.icon}
                  </div>
                </div>

                <div className="mt-4">
                  <span
                    className={`text-xs block ${plan.isPopular ? "text-teal-100" : "text-slate-400"}`}
                  >
                    Monthly:
                  </span>
                  <div className="flex items-baseline font-black">
                    <span className="text-3xl md:text-4xl tracking-tight">
                      {plan.price}
                    </span>
                  </div>
                  {plan.subPrice && (
                    <span className="text-xs text-slate-400 block mt-1 font-semibold">
                      {plan.subPrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3 flex-grow bg-white">
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div
                        className={`flex-shrink-0 p-1 rounded-full ${plan.isPopular ? "bg-teal-50 text-teal-600" : "bg-slate-100 text-slate-600"}`}
                      >
                        <FaCheck className="w-3 h-3" />
                      </div>
                      <span className="ml-3 text-sm text-slate-600 font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-white pt-0">
                <button
                  className={`w-full py-3 px-4 rounded-xl font-bold transition-all duration-200 shadow-md
                    ${
                      plan.isPopular
                        ? "bg-white text-teal-700 border-2 border-teal-600 hover:bg-teal-50"
                        : "bg-teal-700 hover:bg-teal-800 text-white"
                    }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center text-slate-900 mb-8 tracking-tight">
            FAQ's: Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-slate-200 bg-white/60 rounded-xl px-4 py-3 shadow-sm"
              >
                <button
                  className="w-full flex justify-between items-center text-left py-2 text-slate-800 font-semibold text-sm md:text-base focus:outline-none"
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.q}</span>
                  {openFaq === index ? (
                    <BiChevronUp className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  ) : (
                    <BiChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 max-h-0 ${openFaq === index ? "max-h-40 mt-2" : ""}`}
                >
                  <p className="text-xs md:text-sm text-slate-500 pb-2 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full bg-white/80 backdrop-blur-sm border-t border-slate-200/60 mt-16 py-4 px-6 text-xs md:text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4 z-10">
        <div className="flex gap-4 text-slate-400 text-lg">
          <span className="hover:text-teal-600 cursor-pointer">🌐</span>
          <span className="hover:text-teal-600 cursor-pointer">📸</span>
          <span className="hover:text-teal-600 cursor-pointer">💼</span>
          <span className="hover:text-teal-600 cursor-pointer">🎥</span>
        </div>
        <div>© 2026 UrbanWear. All Rights Reserved.</div>
      </footer>
    </div>
  );
};

export default PricingPage;
