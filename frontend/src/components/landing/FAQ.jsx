import { useState } from 'react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    q: 'What is a credit?',
    a: 'A credit is a unit of generation. Text generation costs ~1 credit per 1,000 tokens; image generation costs 5 credits per image. You always see the cost before you generate.',
  },
  {
    q: 'Do unused credits roll over?',
    a: 'Pro and Max plans roll over up to one month of unused credits. Free plan credits reset monthly.',
  },
  {
    q: 'Can I bring my own model?',
    a: 'Yes. On the Max plan you can connect your own OpenAI, Anthropic or self-hosted endpoints and use ContentForge as the front-end studio.',
  },
  {
    q: 'Is my content private?',
    a: 'Always. We never train on your content, and all data is encrypted at rest and in transit. Enterprise customers can opt into zero-retention mode.',
  },
  {
    q: 'Do you offer a free trial?',
    a: 'The Free plan is free forever — no credit card required. The Pro plan includes a 14-day trial with full feature access.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel from your dashboard with a single click. You keep access until the end of your billing period.',
  },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Can't find what you're looking for?{' '}
            <a href="#" className="text-violet-300 hover:text-violet-200">
              Get in touch
            </a>
            .
          </p>
        </div>

        <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition hover:bg-white/[0.02]"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-white">
                    {item.q}
                  </span>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 border-violet-400/40 bg-violet-500/15 text-violet-200' : ''
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
