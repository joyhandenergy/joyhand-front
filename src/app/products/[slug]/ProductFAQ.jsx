"use client";

import { useState } from "react";
import { PiQuestion, PiCaretDown, PiCaretUp } from "react-icons/pi";
import { buildProductFaqs } from "@/lib/seoSanitizer";

export default function ProductFAQ({ product, uniqueName = "", displayModel = "" }) {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = buildProductFaqs(product, uniqueName, displayModel);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="product-details__faq">
      <h3 className="product-details__faq-heading">Frequently Asked Questions</h3>
      <div className="product-details__faq-list">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="product-details__faq-item">
              <button
                type="button"
                className="product-details__faq-question"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
              >
                <div className="product-details__faq-question-content">
                  <div className="product-details__faq-icon-wrapper">
                    <PiQuestion size={22} className="product-details__faq-icon" />
                  </div>
                  <span>{faq.question}</span>
                </div>
                {isOpen ? (
                  <PiCaretUp size={20} className="product-details__faq-caret" />
                ) : (
                  <PiCaretDown size={20} className="product-details__faq-caret" />
                )}
              </button>
              <div
                className={`product-details__faq-answer ${isOpen ? "" : "product-details__faq-answer--collapsed"}`}
              >
                <p className="product-details__faq-answer-text">{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
