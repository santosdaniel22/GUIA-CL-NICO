import React, { useState } from 'react';
import { BonusVisualType, CUSTOM_COVER_IMAGE_URL, PremiumMaterial } from '../config/product';

export function HeroBookMockup() {
  const [imageFailed, setImageFailed] = useState(false);
  const imageSrc = CUSTOM_COVER_IMAGE_URL || '/assets/aistudio/image_a10b6b16.png';

  // ALTERADO: Raio padronizado rounded-md e carregamento imediato da dobra principal
  return (
    <div className="relative mx-auto w-full max-w-[430px] lg:max-w-[460px] select-none">
      <div className="relative overflow-hidden rounded-md border border-[#35151C]/12 bg-[#EFE6D8] shadow-[0_22px_46px_-16px_rgba(53,21,28,0.28)] aspect-square">
        {!imageFailed ? (
          <img
            src={imageSrc}
            alt="Guia Clínico das 5 Feridas Emocionais — livro em apresentação editorial"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="h-full w-full book-linen-surface flex flex-col items-center justify-center p-8 text-center text-[#F7F1E7] space-y-3">
            <div className="w-10 h-px bg-[#C5A36B]" />
            <p className="font-editorial text-2xl font-semibold">
              Guia Clínico das 5 Feridas Emocionais
            </p>
            <div className="w-10 h-px bg-[#C5A36B]" />
          </div>
        )}
      </div>
    </div>
  );
}

interface BonusMockupProps {
  type: BonusVisualType;
  title: string;
  imageUrl?: string;
}

export function BonusMockup({ type, title, imageUrl }: BonusMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className="relative h-56 sm:h-60 w-full bg-[#EFE6D8] border-b border-[#35151C]/10 overflow-hidden">
        <img
          src={imageUrl}
          alt={`Ilustração editorial do material ${title}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      </div>
    );
  }

  if (type === 'perguntas') {
    return (
      <div
        aria-label={`Apresentação visual do material ${title}`}
        className="relative h-64 sm:h-68 w-full bg-[#FFFFFF] border-b border-[#35151C]/10 overflow-hidden flex items-center justify-center p-6"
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
    if (showCustom && material.imageUrl) {
      return (
        <div
          aria-hidden="true"
          className="relative w-full aspect-[3/4] rounded-xs shadow-sm border border-[#C5A36B]/55 overflow-hidden bg-[#EFE6D8]"
        >
          <img
            src={material.imageUrl}
            alt={material.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        </div>
      );
    }

    return (
      <div
        aria-hidden="true"
        className={`relative w-full aspect-[3/4] rounded-r-xs shadow-sm border overflow-hidden flex flex-col justify-between p-2 pl-2.5 ${
          isWine
            ? 'book-linen-surface border-[#C5A36B]/55 text-[#F7F1E7]'
            : 'cream-paper-surface border-[#C5A36B]/70 text-[#35151C]'
        }`}
      >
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
      </div>
    );
  }

  if (showCustom && material.imageUrl) {
    return (
      <div className="relative h-72 w-full flex items-center justify-center select-none">
        <img
          src={material.imageUrl}
          alt={`Capa de ${material.title}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-auto max-w-full object-contain rounded-xs shadow-[0_14px_28px_-12px_rgba(53,21,28,0.32)] border border-[#35151C]/10"
        />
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
      </div>
    </div>
  );
}
