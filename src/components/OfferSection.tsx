import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  BASIC_PLAN_BONUS_ITEMS,
  BASIC_PLAN_INCLUDE_ITEMS,
  CHECKOUT_BASICO,
  CHECKOUT_COMPLETO,
  CHECKOUT_PREMIUM,
  PREMIUM_DEFENSE_TOPICS,
  PREMIUM_MATERIALS,
  PREMIUM_PRICE_DISPLAY,
} from '../config/product';
import { ExtraVolumeMockup, PremiumBookMockup } from './ProductMockups';

export function OfferSection() {
  // ALTERADO: Espaçamento múltiplo de 8px (py-24 sm:py-32), bordas rounded-md e hover sutil nos cards
  return (
    <section
      id="ofertas"
      className="bg-[#F7F1E7] text-[#292525] py-24 sm:py-32 border-b border-[#35151C]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#672A32]">
            Pagamento único · Sem mensalidades
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
            Escolha o plano ideal para o seu momento profissional
          </h2>
          <p className="text-base text-[#524848] leading-relaxed">
            Compare as três opções e comece hoje mesmo com acesso imediato.
          </p>
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* PLANO 1 — BÁSICO */}
          <article className="bg-[#FFFFFF] text-[#292525] rounded-md border border-[#35151C]/12 shadow-[0_12px_30px_-18px_rgba(53,21,28,0.16)] p-8 flex flex-col justify-between card-hover-subtle">
            <div>
              <div className="border-b border-[#35151C]/10 pb-6">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                  PLANO BÁSICO
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-editorial text-4xl sm:text-[44px] font-semibold text-[#35151C] tabular-nums">
                    R$ 14,90
                  </span>
                </div>
                <p className="mt-2 text-base text-[#524848]">
                  Os materiais essenciais para começar.
                </p>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35151C] mb-3.5">
                    Inclui:
                  </p>
                  <ul className="space-y-2.5 text-sm leading-snug text-[#292525]">
                    {BASIC_PLAN_INCLUDE_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="w-4 h-4 text-[#672A32] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#35151C]/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35151C] mb-3.5">
                    Bônus:
                  </p>
                  <ul className="space-y-2.5 text-sm leading-snug text-[#292525]">
                    {BASIC_PLAN_BONUS_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="w-4 h-4 text-[#672A32] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#35151C]/10 space-y-2.5">
              <a
                href={CHECKOUT_BASICO}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] px-5 py-3.5 inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#35151C] bg-[#F7F1E7] hover:bg-[#EDE2D0] border border-[#35151C]/25 rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
              >
                <span>QUERO O PLANO BÁSICO</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
              </a>
              <p className="text-center text-xs text-[#524848]">Acesso imediato · Pagamento único</p>
            </div>
          </article>

          {/* PLANO 2 — COMPLETO */}
          <article className="bg-[#FFFFFF] text-[#292525] rounded-md border border-[#672A32]/45 shadow-[0_14px_34px_-18px_rgba(53,21,28,0.22)] p-8 flex flex-col justify-between card-hover-subtle">
            <div>
              <div className="mb-4 pb-2.5 border-b border-[#35151C]/10 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                  MAIS CONTEÚDO
                </span>
                <span className="text-xs font-medium text-[#524848] tabular-nums">
                  + R$ 9,00 vs Básico
                </span>
              </div>

              <div className="border-b border-[#35151C]/10 pb-6">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#35151C]">
                  PLANO COMPLETO
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-editorial text-4xl sm:text-[44px] font-semibold text-[#35151C] tabular-nums">
                    R$ 23,90
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#524848]">
                  Amplie seu repertório com um material adicional.
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#672A32]">
                  Tudo do Plano Básico, mais:
                </p>

                <div className="bg-[#FBF8F3] border border-[#C5A36B]/55 rounded-sm p-4 flex items-center gap-4">
                  <ExtraVolumeMockup />
                  <div className="space-y-1">
                    <div className="flex items-start gap-1.5">
                      <Check
                        aria-hidden="true"
                        className="w-4 h-4 text-[#672A32] shrink-0 mt-0.5"
                      />
                      <p className="font-editorial text-lg font-semibold leading-snug text-[#35151C]">
                        147 Técnicas para as Feridas da Infância
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#524848]">
                  Por apenas <strong className="font-semibold text-[#35151C] tabular-nums">R$ 9,00</strong> a
                  mais que o Básico, você recebe também{' '}
                  <strong className="font-semibold text-[#35151C]">
                    147 Técnicas para as Feridas da Infância
                  </strong>
                  .
                </p>

                <div className="pt-4 border-t border-[#35151C]/10 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35151C]">
                    Inclui integralmente:
                  </p>
                  <ul className="space-y-2 text-sm text-[#292525]">
                    <li className="flex items-start gap-2.5">
                      <Check aria-hidden="true" className="w-4 h-4 text-[#672A32] shrink-0 mt-0.5" />
                      <span>Guia Clínico das 5 Feridas Emocionais (135 intervenções)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check aria-hidden="true" className="w-4 h-4 text-[#672A32] shrink-0 mt-0.5" />
                      <span>Todos os 4 bônus do guia principal</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#35151C]/10 space-y-2.5">
              <a
                href={CHECKOUT_COMPLETO}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] px-5 py-3.5 inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#FFFFFF] bg-[#672A32] hover:bg-[#35151C] rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
              >
                <span>QUERO O PLANO COMPLETO</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
              </a>
              <p className="text-center text-xs text-[#524848]">Acesso imediato · Pagamento único</p>
            </div>
          </article>

          {/* PLANO 3 — PREMIUM */}
          <article className="bg-[#35151C] text-[#F7F1E7] rounded-md border border-[#C5A36B]/80 shadow-[0_24px_48px_-18px_rgba(53,21,28,0.42)] p-8 flex flex-col justify-between card-hover-subtle">
            <div>
              <div className="mb-4 pb-2.5 border-b border-[#C5A36B]/30 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C5A36B]">
                  ACESSO MAIS COMPLETO
                </span>
                <span className="text-xs font-medium text-[#F7F1E7]/75">Coleção completa</span>
              </div>

              <div className="border-b border-[#C5A36B]/20 pb-6">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A36B]">
                  PACOTE PREMIUM
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-editorial text-4xl sm:text-[44px] font-semibold text-[#FFFFFF] tabular-nums">
                    {PREMIUM_PRICE_DISPLAY}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#F7F1E7]/85 leading-relaxed">
                  Um pacote ampliado de recursos para aprofundar seu repertório profissional e ter
                  materiais de apoio para diferentes situações do atendimento.
                </p>
              </div>

              {/* Área especial creme + dourado com miniaturas dos materiais */}
              <div className="mt-6 bg-[#F7F1E7] text-[#292525] border border-[#C5A36B] rounded-md p-4 space-y-3">
                <div className="grid grid-cols-4 gap-2">
                  {PREMIUM_MATERIALS.map((mat) => (
                    <PremiumBookMockup key={mat.key} material={mat} compact />
                  ))}
                </div>
                <p className="text-xs font-medium leading-relaxed text-[#35151C] text-center">
                  Mais materiais. Mais possibilidades. Um pacote completo de recursos para sua
                  prática profissional.
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5A36B]">
                  Tudo do Plano Completo, mais os seguintes materiais:
                </p>

                {/* Material Principal Premium (tipografia limpa sem caixa aninhada) */}
                <div className="space-y-2.5 pb-4 border-b border-[#C5A36B]/20">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C5A36B]">
                    Material Principal Premium
                  </p>
                  <h3 className="font-editorial text-xl font-semibold leading-snug text-[#FFFFFF]">
                    47 Mecanismos de Defesa Baseados na Psicanálise de Freud
                  </h3>
                  <p className="text-xs leading-relaxed text-[#F7F1E7]/80">
                    Entenda como os mecanismos de defesa podem aparecer durante a sessão e tenha
                    recursos para reconhecer sinais, compreender padrões e formular perguntas para
                    explorar essas situações.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 pt-1 text-xs text-[#F7F1E7]/90">
                    {PREMIUM_DEFENSE_TOPICS.map((topic) => (
                      <li key={topic} className="flex items-start gap-1.5">
                        <Check
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#C5A36B] shrink-0 mt-0.5"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3 Bônus Premium com separação limpa por linha fina */}
                <ul className="space-y-3 text-xs sm:text-[13px] leading-snug">
                  <li className="border-b border-[#C5A36B]/15 pb-3">
                    <p className="font-semibold text-[#C5A36B] uppercase tracking-wider text-[10px]">
                      Bônus Premium 1
                    </p>
                    <p className="font-semibold text-[#FFFFFF] mt-0.5">
                      Kit de Primeiros Socorros Emocionais
                    </p>
                    <p className="text-[#F7F1E7]/80 mt-0.5">
                      30 protocolos de bolso para quando a sessão sai do previsto.
                    </p>
                  </li>
                  <li className="border-b border-[#C5A36B]/15 pb-3">
                    <p className="font-semibold text-[#C5A36B] uppercase tracking-wider text-[10px]">
                      Bônus Premium 2
                    </p>
                    <p className="font-semibold text-[#FFFFFF] mt-0.5">
                      444 Perguntas que Nenhum Paciente Consegue Ignorar
                    </p>
                    <p className="text-[#F7F1E7]/80 mt-0.5">
                      34 páginas de referência rápida, com perguntas para diferentes momentos do
                      atendimento.
                    </p>
                  </li>
                  <li>
                    <p className="font-semibold text-[#C5A36B] uppercase tracking-wider text-[10px]">
                      Bônus Premium 3
                    </p>
                    <p className="font-semibold text-[#FFFFFF] mt-0.5">
                      Guia Anti-Burnout para Terapeutas
                    </p>
                    <p className="text-[#F7F1E7]/80 mt-0.5">
                      Um material sobre limites, proteção emocional e autocuidado para profissionais
                      que atendem casos emocionalmente exigentes.
                    </p>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C5A36B]/25 space-y-2.5">
              <a
                href={CHECKOUT_PREMIUM}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] px-5 py-4 inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#35151C] bg-[#C5A36B] hover:bg-[#D4B682] rounded-md shadow-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36B]"
              >
                <span>QUERO O PACOTE PREMIUM</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
              </a>
              <p className="text-center text-xs text-[#F7F1E7]/75">
                Acesso imediato · Inclui todos os materiais do Básico e Completo
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
