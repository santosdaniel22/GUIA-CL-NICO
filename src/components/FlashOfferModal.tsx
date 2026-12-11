import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Clock, X } from 'lucide-react';
import {
  BASICO_PRICE_DISPLAY,
  CHECKOUT_BASICO,
  CHECKOUT_COMPLETO,
  CHECKOUT_PREMIUM_RELAMPAGO_BASICO,
  CHECKOUT_PREMIUM_RELAMPAGO_COMPLETO,
  COMPLETO_PRICE_DISPLAY,
  PREMIUM_MATERIALS,
  PREMIUM_PRICE_DISPLAY,
  PREMIUM_RELAMPAGO_BASICO_DISPLAY,
  PREMIUM_RELAMPAGO_BASICO_PRICE,
  PREMIUM_RELAMPAGO_COMPLETO_DISPLAY,
  PREMIUM_RELAMPAGO_COMPLETO_PRICE,
} from '../config/product';
import { trackInitiateCheckout } from '../utils/pixel';
import { PremiumBookMockup } from './ProductMockups';

export type FlashOriginPlan = 'basico' | 'completo' | null;

interface FlashOfferModalProps {
  selectedPlan: FlashOriginPlan;
  onClose: () => void;
}

const FLASH_DURATION_SECONDS = 5 * 60;

export function FlashOfferModal({ selectedPlan, onClose }: FlashOfferModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(FLASH_DURATION_SECONDS);
  const closeTimeoutRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!selectedPlan) return;
    setSecondsLeft(FLASH_DURATION_SECONDS);

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
    };
  }, [selectedPlan]);

  const scheduleCloseAfterNavigation = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      onCloseRef.current();
    }, 450);
  };

  if (!selectedPlan) return null;

  const isBasico = selectedPlan === 'basico';
  const discountPercent = isBasico ? 34 : 13;
  const flashPriceDisplay = isBasico
    ? PREMIUM_RELAMPAGO_BASICO_DISPLAY
    : PREMIUM_RELAMPAGO_COMPLETO_DISPLAY;
  const flashPriceValue = isBasico
    ? PREMIUM_RELAMPAGO_BASICO_PRICE
    : PREMIUM_RELAMPAGO_COMPLETO_PRICE;
  const flashCheckoutUrl = isBasico
    ? CHECKOUT_PREMIUM_RELAMPAGO_BASICO
    : CHECKOUT_PREMIUM_RELAMPAGO_COMPLETO;

  const originalPlanLabel = isBasico ? 'Plano Básico' : 'Plano Completo';
  const originalPlanPriceDisplay = isBasico ? BASICO_PRICE_DISPLAY : COMPLETO_PRICE_DISPLAY;
  const originalPlanPriceValue = isBasico ? 17.9 : 27.9;
  const originalCheckoutUrl = isBasico ? CHECKOUT_BASICO : CHECKOUT_COMPLETO;

  const diffDisplay = isBasico ? '+R$ 7,00' : '+R$ 5,00';
  const savingsDisplay = isBasico ? 'R$ 13,00' : 'R$ 5,00';
  const resourceJump = isBasico ? 'de 276 para 944 recursos' : 'de 423 para 944 recursos';

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  const extraItems = [
    ...(isBasico ? ['147 Técnicas para as Feridas da Infância'] : []),
    '47 Mecanismos de Defesa Baseados na Psicanálise de Freud',
    'Kit de Primeiros Socorros Emocionais (30 protocolos)',
    '444 Perguntas que Nenhum Paciente Consegue Ignorar',
    'Guia Anti-Burnout para Terapeutas',
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="flash-offer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292525]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] border border-[#C5A36B]/70 rounded-md shadow-2xl text-[#292525]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho escuro de última chance */}
        <div className="bg-[#35151C] text-[#F7F1E7] px-6 py-5 sm:px-8 border-b border-[#C5A36B]/30">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A36B]">
              <span>Oferta relâmpago · Última chance</span>
              <span aria-hidden="true" className="text-[#F7F1E7]/35">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-[#F7F1E7] tabular-nums">
                <Clock aria-hidden="true" className="w-3.5 h-3.5 text-[#C5A36B]" />
                {minutes}:{seconds}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar oferta relâmpago"
              className="p-2 -mr-2 -my-1 text-[#F7F1E7]/75 hover:text-[#FFFFFF] rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C5A36B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3
            id="flash-offer-title"
            className="mt-3 font-editorial text-2xl sm:text-[30px] font-semibold leading-[1.16] text-[#FFFFFF] [text-wrap:balance]"
          >
            Antes de seguir para o {originalPlanLabel}, desbloqueie o Pacote Premium com{' '}
            <span className="text-[#C5A36B]">{discountPercent}% OFF</span>.
          </h3>
          <p className="mt-2 text-sm text-[#F7F1E7]/85 leading-relaxed">
            Condição exclusiva liberada apenas nesta etapa: passe {resourceJump} práticos para usar
            já na sua próxima sessão.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Bloco de Preço com Ancoragem */}
          <div className="bg-[#FBF8F3] border border-[#C5A36B]/60 rounded-md p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 tabular-nums">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="text-[#524848] line-through">
                  Pacote Premium de {PREMIUM_PRICE_DISPLAY}
                </span>
                <span className="font-semibold uppercase tracking-wider text-[#672A32]">
                  · {discountPercent}% OFF
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-medium text-[#524848]">Por apenas</span>
                <span className="font-editorial text-4xl font-semibold text-[#35151C] whitespace-nowrap">
                  {flashPriceDisplay}
                </span>
              </div>
              <p className="text-xs font-medium text-[#672A32]">
                Apenas {diffDisplay} sobre o {originalPlanLabel} · Economize {savingsDisplay}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-1.5 sm:w-48 shrink-0">
              {PREMIUM_MATERIALS.map((mat) => (
                <PremiumBookMockup key={mat.key} material={mat} compact />
              ))}
            </div>
          </div>

          {/* Lista objetiva do que entra a mais */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#35151C]">
              Tudo o que você desbloqueia a mais no Pacote Premium (10 materiais · 944 recursos):
            </p>
            <ul className="space-y-2 text-sm text-[#292525]">
              {extraItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check aria-hidden="true" className="w-4 h-4 text-[#672A32] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ações */}
          <div className="pt-2 space-y-3">
            <a
              href={flashCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackInitiateCheckout(
                  `Pacote Premium (Oferta Relâmpago ${discountPercent}% OFF - via ${originalPlanLabel})`,
                  flashPriceValue,
                );
                scheduleCloseAfterNavigation();
              }}
              className="w-full min-h-[54px] px-5 py-3.5 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold tracking-wide text-[#35151C] bg-[#C5A36B] hover:bg-[#D4B682] rounded-md shadow-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
            >
              <span>
                QUERO O PREMIUM COM {discountPercent}% OFF ({flashPriceDisplay})
              </span>
              <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={originalCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackInitiateCheckout(
                  `${originalPlanLabel} - Guia Clínico das 5 Feridas Emocionais`,
                  originalPlanPriceValue,
                );
                scheduleCloseAfterNavigation();
              }}
              className="w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center text-center text-xs sm:text-sm font-medium text-[#524848] hover:text-[#35151C] hover:underline underline-offset-4 rounded-md transition-colors duration-200"
            >
              Não, obrigado. Quero seguir apenas com o {originalPlanLabel} ({originalPlanPriceDisplay})
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
