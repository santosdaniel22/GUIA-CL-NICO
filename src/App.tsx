import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  EyeOff,
  Lock,
  Scale,
  ShieldAlert,
  ShieldCheck,
  UserMinus,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import {
  BASICO_OLD_PRICE_DISPLAY,
  BASICO_PRICE_DISPLAY,
  BONUS_ITEMS,
  CHECKOUT_PREMIUM,
  COMPLETO_OLD_PRICE_DISPLAY,
  COMPLETO_PRICE_DISPLAY,
  INTERVENTION_ELEMENTS,
  PREMIUM_OLD_PRICE_DISPLAY,
  PREMIUM_PRICE_DISPLAY,
  SUPPORT_CONTACT,
  WOUND_MODULES,
  WoundIconKey,
} from './config/product';
import { Header } from './components/Header';
import { BrandMark } from './components/BrandMark';
import { BonusMockup, HeroBookMockup } from './components/ProductMockups';
import { OfferSection } from './components/OfferSection';
import { PremiumCollectionSection } from './components/PremiumCollectionSection';
import { ComparisonSection } from './components/ComparisonSection';
import { FaqSection } from './components/FaqSection';
import { LegalPage } from './components/LegalPage';
import { FlashOfferModal, FlashOriginPlan } from './components/FlashOfferModal';
import { trackInitiateCheckout } from './utils/pixel';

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
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [flashPlan, setFlashPlan] = useState<FlashOriginPlan>(null);
  const closeFlashModal = useCallback(() => setFlashPlan(null), []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (currentPath === '/politica-de-privacidade') {
    return <LegalPage type="privacidade" onNavigate={navigateTo} />;
  }

  if (currentPath === '/termos-de-uso') {
    return <LegalPage type="termos" onNavigate={navigateTo} />;
  }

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
                    Acesso imediato · +135 intervenções estruturadas
                  </p>
                  <h1 className="font-editorial text-[36px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.08] tracking-tight text-[#35151C] [text-wrap:balance]">
                    Conduza sessões mais profundas, seguras e estruturadas.
                  </h1>
                  <p className="text-base sm:text-lg leading-relaxed text-[#524848] max-w-2xl">
                    Para psicólogos e terapeutas prepararem atendimentos em poucos minutos com 5
                    jornadas claras para rejeição, abandono, humilhação, traição e injustiça.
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
                      Acesso imediato · De{' '}
                      <span className="line-through text-[#524848]/75">
                        {BASICO_OLD_PRICE_DISPLAY}
                      </span>{' '}
                      por{' '}
                      <strong className="font-semibold text-[#35151C]">
                        {BASICO_PRICE_DISPLAY}
                      </strong>{' '}
                      · Pagamento único e vitalício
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

              <div className="mt-12 pt-10 border-t border-[#35151C]/10 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="space-y-1.5">
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#35151C] tabular-nums">
                    Até 944 recursos
                  </p>
                  <p className="text-base text-[#524848]">
                    Entre intervenções, perguntas, cards e protocolos práticos na coleção completa.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#35151C] tabular-nums">
                    Menos de 2 min
                  </p>
                  <p className="text-base text-[#524848]">
                    Para localizar a intervenção ideal antes de iniciar qualquer atendimento.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#35151C] tabular-nums">
                    100% prático
                  </p>
                  <p className="text-base text-[#524848]">
                    Acesso vitalício para consultar quando quiser e aplicar já na próxima sessão.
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
          <OfferSection onSelectPlan={setFlashPlan} />

          {/* 7.5 SEÇÃO DE GARANTIA (7 DIAS) */}
          <section
            id="garantia"
            className="bg-[#FBF8F3] py-20 sm:py-24 border-b border-[#35151C]/8"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#FFFFFF] border border-[#C5A36B]/70 rounded-md p-8 sm:p-10 shadow-[0_12px_30px_-18px_rgba(53,21,28,0.12)] flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
                <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-md bg-[#35151C] text-[#F7F1E7] border border-[#C5A36B]/80 flex flex-col items-center justify-center text-center p-3">
                  <ShieldCheck aria-hidden="true" className="w-6 h-6 text-[#C5A36B] mb-1" />
                  <span className="font-editorial text-2xl font-semibold leading-none text-[#FFFFFF]">
                    7 dias
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C5A36B] mt-1 leading-tight">
                    Garantia total
                  </span>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                    7 dias de garantia incondicional
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold leading-snug text-[#35151C]">
                    Acesse o material sem risco por 7 dias
                  </h2>
                  <p className="text-base leading-relaxed text-[#524848]">
                    Você tem 7 dias para acessar o material. Se não for o que você esperava,
                    devolvemos 100% do valor, sem perguntas e sem burocracia. Basta enviar um e-mail
                    para{' '}
                    <a
                      href={`mailto:${SUPPORT_CONTACT}`}
                      className="font-semibold text-[#35151C] underline underline-offset-4 hover:text-[#672A32]"
                    >
                      {SUPPORT_CONTACT}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. APRESENTAÇÃO VISUAL DOS MOCKUPS PREMIUM */}
          <PremiumCollectionSection />

          {/* 9. SEÇÃO COMPARATIVA DOS PLANOS */}
          <ComparisonSection />

          {/* 9.5 SOBRE O AUTOR */}
          <section
            id="sobre-autor"
            className="bg-[#FBF8F3] py-24 sm:py-32 border-b border-[#35151C]/8"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#FFFFFF] border border-[#35151C]/12 rounded-md p-8 sm:p-12 shadow-[0_12px_30px_-18px_rgba(53,21,28,0.12)] space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                    Sobre o autor
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#35151C] [text-wrap:balance]">
                    Augusto Mendes — Psicólogo Clínico
                  </h2>
                  <div className="w-12 h-px bg-[#C5A36B]" aria-hidden="true" />
                </div>

                <p className="text-base sm:text-lg leading-relaxed text-[#524848]">
                  Sou psicólogo clínico e criador do Guia Clínico das 5 Feridas Emocionais. Nos
                  primeiros anos de consultório, eu vivi na pele o que todo psicólogo conhece: o
                  paciente que senta, fala duas frases e cala — e a sensação de não saber qual
                  pergunta fazer. Foi estudando as feridas de rejeição, abandono, humilhação, traição
                  e injustiça que eu percebi que o problema não era falta de escuta, e sim falta de
                  um mapa: quando a ferida ativa é identificada, a sessão ganha direção. A partir
                  disso, organizei 135 intervenções em um passo a passo clínico, com perguntas-chave
                  e frases prontas, para que nenhum psicólogo precise improvisar na sessão. Hoje, meu
                  guia acompanha psicólogos em todo o Brasil que querem conduzir sessões mais
                  seguras, profundas e estruturadas.
                </p>

                <div className="pt-2 border-t border-[#35151C]/10 flex items-center justify-between text-sm text-[#524848]">
                  <span className="font-editorial italic text-xl font-medium text-[#35151C]">
                    Augusto Mendes
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#672A32] font-semibold">
                    Criador do Guia Clínico
                  </span>
                </div>
              </div>
            </div>
          </section>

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
                  Condição especial por tempo limitado · Acesso imediato
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.14] text-[#35151C] [text-wrap:balance]">
                  Leve mais clareza e direção já para a sua próxima sessão.
                </h2>
                <p className="text-base sm:text-lg text-[#524848] leading-relaxed">
                  Garanta acesso vitalício a até 944 recursos práticos e comece a aplicar em menos
                  de 2 minutos.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch text-left">
                {/* Card Final Básico */}
                <div className="bg-[#FFFFFF] border border-[#35151C]/12 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6 card-hover-subtle">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#672A32]">
                      Plano Básico · 5 materiais
                    </p>
                    <div className="mt-3 space-y-0.5 tabular-nums">
                      <p className="text-xs text-[#524848]/75">
                        <span className="line-through">De {BASICO_OLD_PRICE_DISPLAY}</span>{' '}
                        <span className="font-semibold text-[#672A32]">· 74% OFF</span>
                      </p>
                      <p className="font-editorial text-3xl font-semibold text-[#35151C]">
                        <span className="font-sans text-sm font-normal text-[#524848] mr-1.5">
                          Por
                        </span>
                        {BASICO_PRICE_DISPLAY}
                      </p>
                    </div>
                    <p className="text-base text-[#524848] mt-2 leading-relaxed">
                      276 recursos: Guia das 5 Feridas + 4 bônus principais
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setFlashPlan('basico')}
                      className="w-full min-h-[48px] px-4 py-3 inline-flex items-center justify-center text-sm font-semibold tracking-wide text-[#35151C] bg-[#F7F1E7] hover:bg-[#EDE2D0] border border-[#35151C]/25 rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
                    >
                      QUERO O BÁSICO
                    </button>
                    <p className="text-center text-xs text-[#524848]">
                      Acesso imediato · Economize R$ 50,00
                    </p>
                  </div>
                </div>

                {/* Card Final Completo */}
                <div className="bg-[#FFFFFF] border border-[#672A32]/45 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6 card-hover-subtle">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#672A32]">
                      Plano Completo · +53% recursos
                    </p>
                    <div className="mt-3 space-y-0.5 tabular-nums">
                      <p className="text-xs text-[#524848]/75">
                        <span className="line-through">De {COMPLETO_OLD_PRICE_DISPLAY}</span>{' '}
                        <span className="font-semibold text-[#672A32]">· 72% OFF</span>
                      </p>
                      <p className="font-editorial text-3xl font-semibold text-[#35151C]">
                        <span className="font-sans text-sm font-normal text-[#524848] mr-1.5">
                          Por
                        </span>
                        {COMPLETO_PRICE_DISPLAY}
                      </p>
                    </div>
                    <p className="text-base text-[#524848] mt-2 leading-relaxed">
                      423 recursos em 6 materiais (+147 Técnicas da Infância)
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setFlashPlan('completo')}
                      className="w-full min-h-[48px] px-4 py-3 inline-flex items-center justify-center text-sm font-semibold tracking-wide text-[#FFFFFF] bg-[#672A32] hover:bg-[#35151C] rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
                    >
                      QUERO O COMPLETO
                    </button>
                    <p className="text-center text-xs text-[#524848]">
                      Acesso imediato · Economize R$ 70,00
                    </p>
                  </div>
                </div>

                {/* Card Final Premium */}
                <div className="bg-[#35151C] text-[#F7F1E7] border border-[#C5A36B]/80 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_18px_36px_-16px_rgba(53,21,28,0.38)] card-hover-subtle">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A36B]">
                      Melhor oferta · Pacote Premium
                    </p>
                    <div className="mt-3 space-y-0.5 tabular-nums">
                      <p className="text-xs text-[#F7F1E7]/65">
                        <span className="line-through">De {PREMIUM_OLD_PRICE_DISPLAY}</span>{' '}
                        <span className="font-semibold text-[#C5A36B]">· 74% OFF</span>
                      </p>
                      <p className="font-editorial text-3xl font-semibold text-[#FFFFFF]">
                        <span className="font-sans text-sm font-normal text-[#F7F1E7]/80 mr-1.5">
                          Por
                        </span>
                        {PREMIUM_PRICE_DISPLAY}
                      </p>
                    </div>
                    <p className="text-base text-[#F7F1E7]/85 mt-2 leading-relaxed">
                      944 recursos práticos em 10 materiais completos
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href={CHECKOUT_PREMIUM}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackInitiateCheckout(
                          'Pacote Premium - Guia Clínico das 5 Feridas Emocionais',
                          37.9,
                        )
                      }
                      className="w-full min-h-[50px] px-4 py-3 inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#35151C] bg-[#C5A36B] hover:bg-[#D4B682] rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A36B]"
                    >
                      <span>QUERO O PREMIUM</span>
                      <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                    </a>
                    <p className="text-center text-xs text-[#F7F1E7]/80">
                      Acesso imediato · Economize R$ 110,00
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#524848]">
                Acesso imediato e vitalício após confirmação · Pagamento único · Sem mensalidades
              </p>
            </div>
          </section>
        </main>

        {/* 12. RODAPÉ */}
        <footer className="bg-[#35151C] text-[#F7F1E7]/85 border-t border-[#C5A36B]/25 py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-2 font-editorial text-lg font-semibold text-[#FFFFFF]">
                  <BrandMark variant="dark" className="w-6 h-6 shrink-0" />
                  <span>Guia Clínico das 5 Feridas Emocionais</span>
                </p>
                <p className="text-xs sm:text-sm text-[#F7F1E7]/75">
                  Por Augusto Mendes · Suporte:{' '}
                  <a
                    href={`mailto:${SUPPORT_CONTACT}`}
                    className="text-[#C5A36B] hover:underline underline-offset-4"
                  >
                    {SUPPORT_CONTACT}
                  </a>
                </p>
              </div>

              <div className="flex items-center gap-6 text-xs sm:text-sm">
                <a
                  href="/politica-de-privacidade"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigateTo('/politica-de-privacidade');
                  }}
                  className="text-[#F7F1E7]/80 hover:text-[#FFFFFF] hover:underline underline-offset-4 transition-colors duration-150"
                >
                  Política de privacidade
                </a>
                <a
                  href="/termos-de-uso"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigateTo('/termos-de-uso');
                  }}
                  className="text-[#F7F1E7]/80 hover:text-[#FFFFFF] hover:underline underline-offset-4 transition-colors duration-150"
                >
                  Termos de uso
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-[#C5A36B]/15 text-xs text-[#F7F1E7]/60">
              © 2026 Guia Clínico das 5 Feridas Emocionais · Augusto Mendes. Todos os direitos
              reservados.
            </div>
          </div>
        </footer>

        <FlashOfferModal selectedPlan={flashPlan} onClose={closeFlashModal} />
      </div>
    </MotionConfig>
  );
}
