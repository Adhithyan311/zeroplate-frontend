import "./Faq.css";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faq = [
  {
    q: "Who can donate food?",
    a: "Restaurants, hotels, bakeries, events and individuals.",
  },
  {
    q: "Is food quality verified?",
    a: "Yes. NGOs verify food before accepting donations.",
  },
  {
    q: "How are rewards earned?",
    a: "Every successful donation earns Kindness Points.",
  },
];

function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="faq">

      <div className="faq-container">

        <h2 className="faq-title">
          Frequently Asked Questions
        </h2>

        <div className="faq-list">

          {faq.map((item, index) => (

            <div
              key={index}
              className="faq-item"
              onClick={() => setOpen(open === index ? null : index)}
            >

              <div className="faq-question">

                <h3>{item.q}</h3>

                <FaChevronDown
                  className={`faq-icon ${
                    open === index ? "rotate" : ""
                  }`}
                />

              </div>

              {open === index && (

                <p className="faq-answer">
                  {item.a}
                </p>

              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Faq;