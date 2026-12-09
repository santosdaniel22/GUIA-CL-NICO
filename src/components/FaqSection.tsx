import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/product';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // ALTERADO: Espaçamento múltiplo de 8px (py-24 sm:py-32), bordas rounded-md e texto >=16px
  return (
    <section id="faq" className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#35151C]/8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
            Perguntas frequentes
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#35151C] [text-wrap:balance]">
            Dúvidas sobre o acesso e os planos
          </h2>
        </div>

        <div className="divide-y divide-[#35151C]/10 border-y border-[#35151C]/10 bg-[#FBF8F3] rounded-md px-6 sm:px-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[56px] py-5 text-left flex items-center justify-between gap-4 text-[#292525] hover:text-[#35151C] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
                  >
                    <span className="font-editorial text-xl sm:text-[22px] font-semibold leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-[#672A32] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-8 text-base leading-relaxed text-[#524848]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
