"use client";

import { useState, JSX } from "react";

// Types
type Category = "Product & Promos" | "Delivery" | "Refunds";
interface FAQItem {
  q: string;
  a: string;
}

export default function FAQSection(): JSX.Element {
  const categories: Category[] = ["Product & Promos", "Delivery", "Refunds"];
  const [activeCategory, setActiveCategory] =
    useState<Category>("Product & Promos");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: Record<Category, FAQItem[]> = {
    "Product & Promos": [
      {
        q: "Are candles safe for babies to toddlers?",
        a: "Absolutely, because we just use organic ingredients and do not use hazardous chemicals.",
      },
      {
        q: "After the smell runs out, will it pollute the environment?",
        a: "No, our candles are made from eco-friendly materials that naturally degrade without polluting.",
      },
      {
        q: "Are the materials used for the manufacture of chemicals?",
        a: "We ensure all materials are organic and chemical-free for safe usage.",
      },
      {
        q: "Can I resell wax products at a different price?",
        a: "Yes, you are free to resell with your own pricing policy.",
      },
    ],
    Delivery: [
      {
        q: "How long does delivery take?",
        a: "Standard delivery takes 3–5 business days depending on your location.",
      },
      {
        q: "Do you offer international shipping?",
        a: "Yes, we ship globally with additional charges based on region.",
      },
    ],
    Refunds: [
      {
        q: "What is your refund policy?",
        a: "We accept refunds within 14 days of purchase if the product is unused and in original condition.",
      },
      {
        q: "How long does it take to process a refund?",
        a: "Refunds are processed within 5–7 business days after approval.",
      },
    ],
  };

  return (
    <section className="w-full bg-[#f8f5ef] px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        {/* Sidebar */}
        <div>
          <h2 className="mb-4 font-bold uppercase tracking-wide">FAQs</h2>
          <div className="flex flex-col space-y-3">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenIndex(0); // reset to first question of the chosen category
                  }}
                  className={`cursor-pointer rounded-lg border px-4 py-2 text-left font-semibold transition ${
                    isActive
                      ? "bg-black text-white border-black"
                      : "bg-transparent border-gray-200 text-gray-800"
                  }`}
                  aria-pressed={isActive}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="md:col-span-2">
          <div className="space-y-4">
            {faqs[activeCategory].map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${activeCategory.replace(
                /\s+/g,
                "-"
              )}-panel-${idx}`;
              const buttonId = `${activeCategory.replace(
                /\s+/g,
                "-"
              )}-button-${idx}`;
              return (
                <div key={idx} className="border-b pb-3">
                  <button
                    id={buttonId}
                    className="flex cursor-pointer w-full items-center justify-between py-3 text-left font-medium text-gray-900"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    {faq.q}
                    <span className="ml-2 select-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <p className="min-h-0 pl-1 text-sm text-gray-600">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
