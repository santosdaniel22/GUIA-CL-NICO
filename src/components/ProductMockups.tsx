import React, { useState } from 'react';
import { BonusVisualType, CUSTOM_COVER_IMAGE_URL, PremiumMaterial } from '../config/product';

export function HeroBookMockup() {
  const [imageFailed, setImageFailed] = useState(false);
  const showCustomCover = Boolean(CUSTOM_COVER_IMAGE_URL) && !imageFailed;

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[410px] select-none">
      {/* Plinth shadow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-5 left-8 right-6 h-8 rounded-full bg-[#35151C]/20 blur-xl"
      />

      {/* Companion digital sheet peeking behind right edge */}
      <div
        aria-hidden="true"
        className="hidden sm:flex flex-col justify-between absolute top-7 -right-5 bottom-5 w-44 rounded-r-sm bg-white border border-[#35151C]/15 shadow-md p-4 rotate-[2.5deg] z-0"
      >
        <div className="space-y-2.5 text-right">
          <div className="h-1 w-10 ml-auto bg-[#C5A36B]" />
          <p className="text-[9px] font-semibold tracking-[0.14em] uppercase text-[#672A32]">
            Estrutura
          </p>
          <div className="space-y-1.5 pt-1">
            <div className="h-1.5 w-full bg-[#35151C]/10 rounded-full" />
            <div className="h-1.5 w-4/5 ml-auto bg-[#35151C]/10 rounded-full" />
            <div className="h-1.5 w-5/6 ml-auto bg-[#35151C]/10 rounded-full" />
          </div>
        </div>
        <div className="border-t border-[#35151C]/10 pt-2 text-right">
          <span className="text-[9px] text-[#292525]/60 tabular-nums">135 intervenções</span>
        </div>
      </div>

      {/* Main Hardcover Book Mockup */}
      <div className="relative z-10 flex items-stretch">
        <div className="relative w-full rounded-r-md rounded-l-xs shadow-[16px_22px_40px_-14px_rgba(53,21,28,0.42)]">
          {/* Paper edges visible at bottom and right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 rounded-r-md bg-gradient-to-br from-[#F7F1E7] via-[#EDE3D2] to-[#DDD0BC] border border-[#35151C]/15"
          />

          {/* Main Cover Face */}
          <div className="relative overflow-hidden rounded-r-md rounded-l-[2px] aspect-[3/4] book-linen-surface border border-[#C5A36B]/30">
            {showCustomCover && CUSTOM_COVER_IMAGE_URL ? (
              <img
                src={CUSTOM_COVER_IMAGE_URL}
                alt="Capa original do Guia Clínico das 5 Feridas Emocionais"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="relative h-full w-full flex flex-col justify-between p-6 sm:p-8 pl-8 sm:pl-10 text-[#F7F1E7]">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-white/10 to-transparent border-r border-black/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 left-7 border border-[#C5A36B]/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[21px] left-[33px] border border-[#C5A36B]/20"
                />

                <div className="relative z-10 pt-3 text-center">
                  <p className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#C5A36B] font-medium">
                    Material Clínico Estruturado
                  </p>
                </div>

                <div className="relative z-10 text-center space-y-4 my-auto px-2">
                  <div className="mx-auto w-12 h-12 flex items-center justify-center">
                    <svg
                      viewBox="0 0 48 48"
                      fill="none"
                      aria-hidden="true"
                      className="w-11 h-11 text-[#C5A36B]"
                    >
                      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
                      <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
                      <path
                        d="M24 9V39M14 24H34"
                        stroke="currentColor"
                        strokeWidth="0.9"
                        strokeOpacity="0.6"
                      />
                      <circle cx="24" cy="24" r="3.5" stroke="currentColor" strokeWidth="1" />
                    </svg>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-[0.03em] leading-[1.12] uppercase text-[#F7F1E7]">
                      Guia Clínico
                      <span className="block text-lg sm:text-xl font-medium normal-case italic text-[#C5A36B] my-1">
                        das
                      </span>
                      5 Feridas Emocionais
                    </h2>
                  </div>

                  <div className="mx-auto w-14 h-px bg-[#C5A36B]/60" />

                  <p className="text-[11px] sm:text-xs text-[#F7F1E7]/85 leading-relaxed max-w-[220px] mx-auto">
                    Rejeição · Abandono · Humilhação · Traição · Injustiça
                  </p>
                </div>

                <div className="relative z-10 pb-2 text-center space-y-1">
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-[#C5A36B] tabular-nums">
                    135 Intervenções Prontas
                  </p>
                  <p className="text-[10px] text-[#F7F1E7]/65">
                    Objetivos · Passo a passo · Perguntas · Frases
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface BonusMockupProps {
  type: BonusVisualType;
  title: string;
}

export function BonusMockup({ type, title }: BonusMockupProps) {
  if (type === 'perguntas') {
    return (
      <div
        aria-label={`Apresentação visual do material ${title}`}
        className="relative h-52 w-full bg-[#FFFFFF] border-b border-[#35151C]/10 overflow-hidden flex items-center justify-center p-6"
      >
        <div className="relative w-52 h-38 bg-[#F7F1E7] rounded-sm shadow-[0_12px_28px_-10px_rgba(53,21,28,0.22)] border border-[#35151C]/15 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#35151C]/12 pb-2">
            <span className="text-[9px] uppercase tracking-[0.16em] text-[#672A32] font-semibold">
              Caderno Clínico
            </span>
            <span className="text-[10px] font-semibold text-[#C5A36B] tabular-nums">75</span>
          </div>
          <div className="space-y-1.5 my-auto">
            <p className="font-editorial text-sm font-semibold leading-tight text-[#35151C]">
              75 Perguntas que Revelam Padrões Emocionais
            </p>
            <div className="space-y-1 pt-1">
              <div className="h-1 w-full bg-[#35151C]/10 rounded-full" />
              <div className="h-1 w-11/12 bg-[#35151C]/10 rounded-full" />
              <div className="h-1 w-3/4 bg-[#35151C]/10 rounded-full" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-3 right-5 w-3.5 h-8 bg-[#35151C] shadow-sm"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
          />
        </div>
      </div>
    );
  }

  if (type === 'intervencoes') {
    return (
      <div
        aria-label={`Apresentação visual do material ${title}`}
        className="relative h-52 w-full bg-[#FFFFFF] border-b border-[#35151C]/10 overflow-hidden flex items-center justify-center p-6"
      >
        <div className="relative w-42 h-40 rounded-r-sm bordo-linen-surface shadow-[10px_16px_28px_-10px_rgba(53,21,28,0.38)] p-4 pl-6 flex flex-col justify-between text-[#F7F1E7]">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-2.5 bg-black/25 border-r border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 left-4 border border-[#C5A36B]/45"
          />
          <span className="relative z-10 text-[9px] uppercase tracking-[0.16em] text-[#C5A36B] tabular-nums">
            Protocolo · 33
          </span>
          <p className="relative z-10 font-editorial text-sm font-semibold leading-snug text-[#F7F1E7]">
            33 Intervenções Para Quando o Paciente Trava
          </p>
          <div className="relative z-10 flex items-center gap-1.5">
            <span className="h-px w-6 bg-[#C5A36B]/70" />
            <span className="text-[9px] text-[#F7F1E7]/75">Manejo clínico</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'roteiro') {
    return (
      <div
        aria-label={`Apresentação visual do material ${title}`}
        className="relative h-52 w-full bg-[#FFFFFF] border-b border-[#35151C]/10 overflow-hidden flex items-center justify-center p-6"
      >
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 bg-[#EFE6D8] border border-[#35151C]/15 rounded-xs"
          />
          <div className="relative w-48 h-38 bg-[#F7F1E7] border border-[#35151C]/20 rounded-xs shadow-sm p-3.5 flex flex-col justify-between">
            <div className="border border-[#35151C]/15 bg-white p-2.5 h-full flex flex-col justify-between">
              <span className="text-[8.5px] uppercase tracking-[0.18em] text-[#672A32] font-semibold">
                Guia de Sessão
              </span>
              <p className="font-editorial text-sm font-semibold leading-tight text-[#35151C]">
                Roteiro de Encerramento de Sessão
              </p>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#C5A36B]" />
                  <span className="h-1 w-24 bg-[#35151C]/12 rounded-full" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#C5A36B]" />
                  <span className="h-1 w-20 bg-[#35151C]/12 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`Apresentação visual do material ${title}`}
      className="relative h-52 w-full bg-[#FFFFFF] border-b border-[#35151C]/10 overflow-hidden flex items-center justify-center p-6"
    >
      <div className="relative w-56 h-38 flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute w-30 h-38 rounded-sm bg-[#35151C] border border-[#C5A36B]/50 shadow-md -rotate-12 -translate-x-10"
        />
        <div
          aria-hidden="true"
          className="absolute w-30 h-38 rounded-sm bg-[#672A32] border border-[#C5A36B]/50 shadow-md rotate-10 translate-x-10"
        />
        <div className="relative z-10 w-36 h-38 rounded-sm bg-[#F7F1E7] border border-[#C5A36B] shadow-[0_14px_26px_-10px_rgba(53,21,28,0.3)] p-3.5 flex flex-col justify-between text-center">
          <span className="text-[8.5px] uppercase tracking-[0.18em] text-[#672A32] font-semibold tabular-nums">
            Deck · 33 Cards
          </span>
          <p className="font-editorial text-sm font-semibold leading-snug text-[#35151C]">
            33 Cards para Crise Emocional
          </p>
          <div className="mx-auto w-8 h-px bg-[#C5A36B]" />
        </div>
      </div>
    </div>
  );
}

export function ExtraVolumeMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative w-14 h-20 shrink-0 rounded-r-xs bordo-linen-surface border border-[#C5A36B]/60 shadow-md p-2 pl-2.5 flex flex-col justify-between text-[#F7F1E7]"
    >
      <div className="absolute inset-y-0 left-0 w-1.5 bg-black/30" />
      <span className="text-[7px] uppercase tracking-wider text-[#C5A36B] tabular-nums">147</span>
      <p className="font-editorial text-[8.5px] leading-[1.1] font-semibold">
        Feridas da Infância
      </p>
      <div className="w-4 h-px bg-[#C5A36B]/60" />
    </div>
  );
}

interface PremiumBookMockupProps {
  material: PremiumMaterial;
  compact?: boolean;
}

export function PremiumBookMockup({ material, compact = false }: PremiumBookMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showCustom = Boolean(material.imageUrl) && !imgFailed;
  const isWine = material.coverStyle === 'wine';

  if (compact) {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full aspect-[3/4] rounded-r-xs shadow-sm border overflow-hidden flex flex-col justify-between p-2 pl-2.5 ${
          isWine
            ? 'book-linen-surface border-[#C5A36B]/55 text-[#F7F1E7]'
            : 'cream-paper-surface border-[#C5A36B]/70 text-[#35151C]'
        }`}
      >
        {showCustom && material.imageUrl ? (
          <img
            src={material.imageUrl}
            alt={material.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <div
              className={`absolute inset-y-0 left-0 w-1 ${
                isWine ? 'bg-black/35' : 'bg-[#35151C]/15'
              }`}
            />
            <div className="w-4 h-px bg-[#C5A36B]" />
            <p className="font-editorial text-[9px] sm:text-[10px] font-semibold leading-[1.1] line-clamp-4">
              {material.title}
            </p>
            <div className="w-3 h-px bg-[#C5A36B]/60" />
          </>
        )}
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[210px] select-none">
      {/* Paper block edge */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-r-sm bg-gradient-to-br from-[#F7F1E7] via-[#EAE0CE] to-[#D6C7B0] border border-[#35151C]/15"
      />

      <div
        className={`relative aspect-[3/4] rounded-r-sm rounded-l-[2px] shadow-[10px_16px_30px_-12px_rgba(53,21,28,0.38)] overflow-hidden border ${
          isWine
            ? 'book-linen-surface border-[#C5A36B]/40 text-[#F7F1E7]'
            : 'cream-paper-surface border-[#C5A36B]/65 text-[#35151C]'
        }`}
      >
        {showCustom && material.imageUrl ? (
          <img
            src={material.imageUrl}
            alt={`Capa de ${material.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="relative h-full w-full p-5 pl-6 flex flex-col justify-between text-center">
            {/* Spine crease */}
            <div
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-3 border-r ${
                isWine
                  ? 'bg-gradient-to-r from-black/35 to-transparent border-black/25'
                  : 'bg-gradient-to-r from-[#35151C]/12 to-transparent border-[#35151C]/12'
              }`}
            />
            {/* Gold foil inner frame */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-2.5 left-4 border ${
                isWine ? 'border-[#C5A36B]/45' : 'border-[#C5A36B]/60'
              }`}
            />

            <p
              className={`relative z-10 text-[8.5px] uppercase tracking-[0.18em] font-semibold pt-1 ${
                isWine ? 'text-[#C5A36B]' : 'text-[#672A32]'
              }`}
            >
              Coleção Clínica
            </p>

            <div className="relative z-10 space-y-2.5 my-auto px-1">
              <div className="mx-auto w-8 h-px bg-[#C5A36B]" />
              <h4 className="font-editorial text-base sm:text-lg font-semibold leading-tight">
                {material.title}
              </h4>
              <div className="mx-auto w-8 h-px bg-[#C5A36B]" />
            </div>

            <p
              className={`relative z-10 text-[9px] pb-1 ${
                isWine ? 'text-[#F7F1E7]/70' : 'text-[#292525]/65'
              }`}
            >
              {material.subtitle}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
