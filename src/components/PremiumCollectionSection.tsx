import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CHECKOUT_PREMIUM, PREMIUM_MATERIALS } from '../config/product';
import { trackInitiateCheckout } from '../utils/pixel';
import { PremiumBookMockup } from './ProductMockups';

export function PremiumCollectionSection() {
  // ALTERADO: Espaçamento múltiplo de 8px (py-24 sm:py-32), cards rounded-md com hover sutil e transição 200ms
  return (
    <section
      id="colecao-premium"
      className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#35151C]/8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-12 lg:mb-16">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
            Coleção adicional do Pacote Premium
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
            Os quatro materiais exclusivos do Pacote Premium
          </h2>
          <p className="text-base sm:text-lg text-[#524848] leading-relaxed">
            Recursos de apoio para diferentes momentos da sessão e para a rotina clínica.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PREMIUM_MATERIALS.map((material) => (
            <article
              key={material.key}
              className="border border-[#35151C]/10 rounded-md bg-[#FFFFFF] overflow-hidden flex flex-col card-hover-subtle"
            >
              <div className="wooden-desk-surface px-4 py-6 border-b border-[#35151C]/8 flex items-center justify-center">
                <PremiumBookMockup material={material} />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#672A32]">
                    {material.label}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold leading-snug text-[#35151C]">
                    {material.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#524848]">{material.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center space-y-2.5">
          <a
            href={CHECKOUT_PREMIUM}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackInitiateCheckout('Pacote Premium - Guia Clínico das 5 Feridas Emocionais', 37.9)
            }
            className="min-h-[52px] px-8 py-3.5 inline-flex items-center justify-center gap-2 text-base font-semibold tracking-wide text-[#FFFFFF] bg-[#35151C] hover:bg-[#672A32] rounded-md shadow-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
          >
            <span>QUERO O PACOTE PREMIUM</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
          </a>
          <p className="text-xs sm:text-sm text-[#524848]">Acesso imediato · Pagamento único</p>
        </div>
      </div>
    </section>
  );
}
