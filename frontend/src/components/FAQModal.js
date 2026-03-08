import { useState } from "react";
import { X, ChevronDown } from "lucide-react";

export default function FAQModal({ open, onClose }) {

  const [active, setActive] = useState(null);

  if (!open) return null;

  const faqs = [
    {
      q: "Hogyan regisztrálhatok?",
      a: "A regisztrációhoz kattints a regisztráció gombra és töltsd ki az adatokat."
    },
    {
      q: "Hogyan hozhatok létre eseményt?",
      a: "Az események menüpont alatt hozhatsz létre új találkozót."
    },
    {
      q: "Mi az admin jóváhagyás?",
      a: "Az admin ellenőrzi az eseményeket publikálás előtt."
    },
    {
      q: "Hogyan jelölhetek ismerősöket?",
      a: "Nyisd meg a profiljukat és kattints az ismerős jelölés gombra."
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-zinc-900 w-full max-w-lg rounded-xl p-6">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white text-lg font-semibold">GYIK</h2>

          <button onClick={onClose}>
            <X className="text-zinc-400 hover:text-white"/>
          </button>
        </div>

        <div className="space-y-3">

          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/10 rounded-lg">

              <button
                onClick={() => setActive(active === i ? null : i)}
                className="w-full flex justify-between px-4 py-3 text-white text-sm hover:bg-zinc-800"
              >
                {faq.q}
                <ChevronDown className={`${active === i ? "rotate-180" : ""}`} />
              </button>

              {active === i && (
                <div className="px-4 pb-3 text-zinc-400 text-sm">
                  {faq.a}
                </div>
              )}

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}