import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  EyeOff,
  Lock,
  Scale,
  ShieldAlert,
  UserMinus,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import {
  BONUS_ITEMS,
  CHECKOUT_BASICO,
  CHECKOUT_COMPLETO,
  CHECKOUT_PREMIUM,
  INTERVENTION_ELEMENTS,
  PREMIUM_PRICE_DISPLAY,
  SUPPORT_CONTACT,
  WOUND_MODULES,
  WoundIconKey,
} from './config/product';
import { Header } from './components/Header';
import { BonusMockup, HeroBookMockup } from './components/ProductMockups';
import { OfferSection } from './components/OfferSection';
import { PremiumCollectionSection } from './components/PremiumCollectionSection';
import { ComparisonSection } from './components/ComparisonSection';
import { FaqSection } from './components/FaqSection';
import { LegalDocType, LegalModal } from './components/LegalModal';

/* ALTERADO: Benefícios diretos destacando as 5 jornadas e 27 passos cada */
const HERO_BENEFITS = [
  '5 jornadas, 27 passos cada.',
  '135 intervenções prontas para sessão.',
  'Objetivo clínico em cada etapa.',
  'Passo a passo simples e claro.',
  'Perguntas-chave direcionadas.',
  'Frases prontas para o paciente.',
];

function WoundIcon({ id, color }: { id: WoundIconKey; color: string }) {
  const props = {
    'aria-hidden': true as const,
    className: 'w-5 h-5 shrink-0',
    style: { color },
    strokeWidth: 1.5,
  };

  switch (id) {
    case 'rejeicao':
      return <EyeOff {...props} />;
    case 'abandono':
      return <UserMinus {...props} />;
    case 'humilhacao':
      return <ShieldAlert {...props} />;
    case 'traicao':
      return <Lock {...props} />;
    case 'injustica':
      return <Scale {...props} />;
  }
}

export default function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F1E7] text-[#292525] overflow-x-hidden">
        <Header />

        <main className="flex-1">
          {/* 2. PRIMEIRA DOBRA — HERO SECTION */}
          {/* ALTERADO: Headline <=10 palavras, subtítulo de 1 frase para quem é + benefício, 1 CTA com verbo de ação e texto >=16px */}
          <section
            id="hero"
            className="bg-[#F7F1E7] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-[#35151C]/8"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 lg:gap-y-8 items-center">
                {/* Headline + Subheadline (Mobile 1st, Desktop Left Top) */}
                <div className="lg:col-start-1 lg:col-span-7 lg:row-start-1 space-y-4">
                  <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#672A32]">
                    Guia Clínico das 5 Feridas Emocionais
                  </p>
                  <h1 className="font-editorial text-[36px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.08] tracking-tight text-[#35151C] [text-wrap:balance]">
                    Conduza sessões mais profundas, seguras e estruturadas.
                  </h1>
                  <p className="text-base sm:text-lg leading-relaxed text-[#524848] max-w-2xl">
                    Para psicólogos e terapeutas transformarem escuta em direção clara diante da
                    rejeição, abandono, humilhação, traição e injustiça.
                  </p>
                </div>

                {/* Mockup do Produto (Mobile 2nd right after subheadline, Desktop Right spanning both rows) */}
                <div className="lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-2 flex justify-center lg:justify-end">
                  <HeroBookMockup />
                </div>

                {/* Benefícios + CTA + Preço de entrada (Mobile 3rd, Desktop Left Bottom) */}
                <div className="lg:col-start-1 lg:col-span-7 lg:row-start-2 space-y-8">
                  <ul
                    aria-label="Principais benefícios do guia"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 max-w-xl border-y border-[#35151C]/10 py-6"
                  >
                    {HERO_BENEFITS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-base font-medium text-[#292525]"
                      >
                        <Check
                          aria-hidden="true"
                          className="w-4 h-4 text-[#672A32] shrink-0 mt-1"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <a
                        href="#ofertas"
                        className="min-h-[54px] px-8 py-4 inline-flex items-center justify-center gap-2.5 text-base font-semibold tracking-wide text-[#FFFFFF] bg-[#35151C] hover:bg-[#672A32] rounded-md shadow-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
                      >
                        <span>ACESSAR O GUIA AGORA</span>
                        <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                      </a>
                    </div>
                    <p className="text-sm sm:text-base text-[#524848] tabular-nums">
                      Acesso imediato · A partir de{' '}
                      <strong className="font-semibold text-[#35151C]">R$ 14,90</strong> · Pagamento
                      único
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. SEÇÃO DE IDENTIFICAÇÃO */}
          {/* ALTERADO: Espaçamento múltiplo de 8px (py-24 sm:py-32) e texto conciso (máx. 2 linhas) */}
          <section
            id="identificacao"
            className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#35151C]/8"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-6">
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#35151C] [text-wrap:balance]">
                    Não falta conhecimento. Falta um roteiro claro para conduzir o atendimento.
                  </h2>
                </div>
                <div className="lg:col-span-6 space-y-5 lg:pt-1">
                  <div className="w-12 h-px bg-[#C5A36B]" aria-hidden="true" />
                  <p className="text-base sm:text-lg leading-relaxed text-[#524848]">
                    Com perguntas direcionadas e passos claros em mãos, fica mais fácil aprofundar
                    cada sessão sem depender de improviso.
                  </p>
                </div>
              </div>
            </motion.div>
          </section>

          {/* 4. AS CINCO FERIDAS EMOCIONAIS */}
          {/* ALTERADO: Cards uniformes, cor suave por ferida com mesma saturação, 1 frase de reconhecimento e link de ação */}
          <section
            id="conteudo"
            className="bg-[#F7F1E7] py-24 sm:py-32 border-b border-[#35151C]/8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
            >
              <div className="max-w-3xl space-y-4">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                  As 5 feridas emocionais
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
                  5 jornadas claras para conduzir cada ferida na sessão.
                </h2>
              </div>

              <div className="flex flex-wrap justify-center items-stretch gap-6 lg:gap-8">
                {WOUND_MODULES.map((wound) => (
                  <article
                    key={wound.id}
                    className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.34rem)] bg-[#FFFFFF] border border-[#35151C]/10 rounded-md overflow-hidden flex flex-col card-hover-subtle"
                  >
                    <div
                      className="px-6 py-6 border-b border-[#35151C]/8 flex items-center justify-center"
                      style={{ backgroundColor: wound.softTint }}
                    >
                      <img
                        src={wound.coverImage}
                        alt={`Capa representativa da ferida ${wound.title}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="h-64 w-auto object-contain rounded-md shadow-[8px_12px_24px_-10px_rgba(53,21,28,0.24)] border border-[#35151C]/10"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between pb-3 border-b border-[#35151C]/8">
                          <span
                            className="text-xs font-semibold tracking-[0.14em] tabular-nums"
                            style={{ color: wound.accentColor }}
                          >
                            {wound.number} · {wound.count}
                          </span>
                          <WoundIcon id={wound.id} color={wound.accentColor} />
                        </div>
                        <h3 className="font-editorial text-2xl font-semibold tracking-wide text-[#35151C]">
                          {wound.number} — {wound.title}
                        </h3>
                        <p className="text-base leading-relaxed text-[#524848]">
                          {wound.recognition}
                        </p>
                      </div>

                      <div className="pt-2">
                        <a
                          href="#ofertas"
                          className="min-h-[48px] inline-flex items-center gap-2 text-sm font-semibold tracking-wide hover:underline underline-offset-4 transition-colors duration-200"
                          style={{ color: wound.accentColor }}
                        >
                          <span>Ver nos planos</span>
                          <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          </section>

          {/* 5. AS 135 INTERVENÇÕES */}
          {/* ALTERADO: Apresentação leve de "5 jornadas, 27 passos cada" e texto >=16px */}
          <section
            id="intervencoes"
            className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#35151C]/8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
            >
              <div className="max-w-3xl space-y-4">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                  Estrutura prática
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
                  5 jornadas, 27 passos cada — prontos para usar em sessão.
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#524848]">
                  São{' '}
                  <strong className="font-semibold text-[#35151C] tabular-nums">
                    135 intervenções estruturadas
                  </strong>{' '}
                  no total, todas organizadas com os mesmos quatro elementos simples:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {INTERVENTION_ELEMENTS.map((el) => (
                  <div
                    key={el.number}
                    className="bg-[#FBF8F3] border border-[#35151C]/10 rounded-md p-6 space-y-3 card-hover-subtle"
                  >
                    <span className="inline-block text-xs font-semibold tracking-[0.14em] text-[#C5A36B] tabular-nums">
                      {el.number}
                    </span>
                    <h3 className="font-editorial text-2xl font-semibold text-[#35151C]">
                      {el.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#524848]">{el.description}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#ofertas"
                  className="min-h-[50px] px-8 py-3.5 inline-flex items-center justify-center gap-2 text-base font-semibold tracking-wide text-[#FFFFFF] bg-[#35151C] hover:bg-[#672A32] rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
                >
                  <span>ESCOLHER MEU PLANO</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </motion.div>
          </section>

          {/* 6. OS QUATRO BÔNUS DO GUIA PRINCIPAL */}
          {/* ALTERADO: Espaçamento de 8px (py-24 sm:py-32), cards rounded-md com hover sutil e texto >=16px */}
          <section
            id="bonus"
            className="bg-[#F7F1E7] py-24 sm:py-32 border-b border-[#35151C]/8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <div className="max-w-2xl space-y-4 mb-12">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                  Bônus do guia principal
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
                  E ainda receba 4 materiais extras.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {BONUS_ITEMS.map((bonus) => (
                  <article
                    key={bonus.id}
                    className="border border-[#35151C]/10 rounded-md bg-[#FFFFFF] overflow-hidden flex flex-col card-hover-subtle"
                  >
                    <BonusMockup
                      type={bonus.visualType}
                      title={bonus.title}
                      imageUrl={bonus.imageUrl}
                    />
                    <div className="p-6 sm:p-8 space-y-2.5 flex-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#672A32]">
                        <span className="uppercase tracking-wider">{bonus.number}</span>
                        <span aria-hidden="true" className="text-[#C5A36B]">
                          ·
                        </span>
                        <span className="text-[#524848] font-medium">{bonus.subtitle}</span>
                      </div>
                      <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#35151C]">
                        {bonus.title}
                      </h3>
                      <p className="text-base leading-relaxed text-[#524848]">
                        {bonus.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          </section>

          {/* 7. SEÇÃO DE PLANOS — TRÊS OPÇÕES DE COMPRA */}
          <OfferSection />

          {/* 8. APRESENTAÇÃO VISUAL DOS MOCKUPS PREMIUM */}
          <PremiumCollectionSection />

          {/* 9. SEÇÃO COMPARATIVA DOS PLANOS */}
          <ComparisonSection />

          {/* 10. PERGUNTAS FREQUENTES */}
          <FaqSection />

          {/* 11. CTA FINAL */}
          {/* ALTERADO: Frase curta de fechamento, botões min-h-[48px] com 200ms e linha de acesso imediato abaixo */}
          <section
            id="cta-final"
            className="bg-[#F7F1E7] py-24 sm:py-32 border-b border-[#35151C]/8"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
              <div className="max-w-3xl mx-auto space-y-4">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                  Comece hoje mesmo
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
                  Leve mais clareza e direção já para a sua próxima sessão.
                </h2>
                <p className="text-base sm:text-lg text-[#524848] leading-relaxed">
                  Escolha o plano ideal para o seu momento profissional e acesse todo o material na
                  hora.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch text-left">
                {/* Card Final Básico */}
                <div className="bg-[#FFFFFF] border border-[#35151C]/12 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6 card-hover-subtle">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#672A32]">
                      Plano Básico
                    </p>
                    <p className="font-editorial text-3xl font-semibold text-[#35151C] mt-2 tabular-nums">
                      R$ 14,90
                    </p>
                    <p className="text-base text-[#524848] mt-2 leading-relaxed">
                      Guia das 5 Feridas + 4 bônus principais
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href={CHECKOUT_BASICO}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[48px] px-4 py-3 inline-flex items-center justify-center text-sm font-semibold tracking-wide text-[#35151C] bg-[#F7F1E7] hover:bg-[#EDE2D0] border border-[#35151C]/25 rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
                    >
                      QUERO O BÁSICO
                    </a>
                    <p className="text-center text-xs text-[#524848]">Acesso imediato</p>
                  </div>
                </div>

                {/* Card Final Completo */}
                <div className="bg-[#FFFFFF] border border-[#672A32]/45 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6 card-hover-subtle">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#672A32]">
                      Plano Completo
                    </p>
                    <p className="font-editorial text-3xl font-semibold text-[#35151C] mt-2 tabular-nums">
                      R$ 23,90
                    </p>
                    <p className="text-base text-[#524848] mt-2 leading-relaxed">
                      Tudo do Básico + 147 Técnicas para as Feridas da Infância
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href={CHECKOUT_COMPLETO}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[48px] px-4 py-3 inline-flex items-center justify-center text-sm font-semibold tracking-wide text-[#FFFFFF] bg-[#672A32] hover:bg-[#35151C] rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
                    >
                      QUERO O COMPLETO
                    </a>
                    <p className="text-center text-xs text-[#524848]">Acesso imediato</p>
                  </div>
                </div>

                {/* Card Final Premium */}
                <div className="bg-[#35151C] text-[#F7F1E7] border border-[#C5A36B]/80 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_18px_36px_-16px_rgba(53,21,28,0.38)] card-hover-subtle">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A36B]">
                      Pacote Premium
                    </p>
                    <p className="font-editorial text-3xl font-semibold text-[#FFFFFF] mt-2 tabular-nums">
                      {PREMIUM_PRICE_DISPLAY}
                    </p>
                    <p className="text-base text-[#F7F1E7]/85 mt-2 leading-relaxed">
                      Tudo do Completo + 47 Mecanismos, Primeiros Socorros, 444 Perguntas e Guia
                      Anti-Burnout
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href={CHECKOUT_PREMIUM}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[50px] px-4 py-3 inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#35151C] bg-[#C5A36B] hover:bg-[#D4B682] rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36B]"
                    >
                      <span>QUERO O PREMIUM</span>
                      <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                    </a>
                    <p className="text-center text-xs text-[#F7F1E7]/80">Acesso imediato</p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#524848]">
                Acesso imediato após confirmação · Pagamento único · Sem mensalidades
              </p>
            </div>
          </section>
        </main>

        {/* 12. RODAPÉ */}
        <footer className="bg-[#35151C] text-[#F7F1E7]/85 border-t border-[#C5A36B]/25 py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <p className="font-editorial text-lg font-semibold text-[#FFFFFF]">
                  Guia Clínico das 5 Feridas Emocionais
                </p>
                <p className="text-xs sm:text-sm text-[#F7F1E7]/75">
                  Suporte: <span className="text-[#C5A36B]">{SUPPORT_CONTACT}</span>
                </p>
              </div>

              <div className="flex items-center gap-6 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacidade')}
                  className="text-[#F7F1E7]/80 hover:text-[#FFFFFF] hover:underline underline-offset-4 transition-colors duration-150"
                >
                  Política de privacidade
                </button>
                <button
                  type="button"
                  onClick={() => setLegalDoc('termos')}
                  className="text-[#F7F1E7]/80 hover:text-[#FFFFFF] hover:underline underline-offset-4 transition-colors duration-150"
                >
                  Termos de uso
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-[#C5A36B]/15 text-xs text-[#F7F1E7]/60">
              © 2026 Guia Clínico das 5 Feridas Emocionais. Todos os direitos reservados.
            </div>
          </div>
        </footer>

        <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}
