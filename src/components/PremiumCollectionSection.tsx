import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CHECKOUT_PREMIUM, PREMIUM_MATERIALS } from '../config/product';
import { PremiumBookMockup } from './ProductMockups';

export function PremiumCollectionSection() {
  return (
    <section
      id="colecao-premium"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-b border-[#35151C]/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 mb-12 lg:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
            Coleção adicional do Pacote Premium
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
            Conheça os quatro materiais exclusivos incluídos no Pacote Premium
          </h2>
          <p className="text-base text-[#292525]/80 leading-relaxed">
            Desenvolvidos para compor uma biblioteca clínica coesa, com recursos de apoio para
            diferentes momentos da sessão e para a rotina do profissional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PREMIUM_MATERIALS.map((material) => (
            <article
              key={material.key}
              className="border border-[#35151C]/12 rounded-sm bg-[#FFFFFF] overflow-hidden flex flex-col"
            >
              {/* Wooden desk editorial stage */}
              <div className="wooden-desk-surface px-6 py-8 border-b border-[#35151C]/10 flex items-center justify-center">
                <PremiumBookMockup material={material} />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#672A32]">
                    {material.label}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold leading-snug text-[#35151C]">
                    {material.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#292525]/80">
                    {material.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={CHECKOUT_PREMIUM}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[52px] px-7 py-3.5 inline-flex items-center justify-center gap-2 text-sm font-bold tracking-wide text-[#FFFFFF] bg-[#35151C] hover:bg-[#672A32] rounded-sm shadow-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
          >
            <span>QUERO O PACOTE PREMIUM</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
