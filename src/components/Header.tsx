import React from 'react';
import { BrandMark } from './BrandMark';

export function Header() {
  return (
    <>
      {/* ALTERADO: Padronização de altura de toque (>=48px), raio rounded-md e transição de 200ms */}
      <header className="sticky top-0 z-40 bg-[#F7F1E7]/95 backdrop-blur-sm border-b border-[#35151C]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#35151C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35151C]"
        >
          <BrandMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span>Guia Clínico</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-base font-medium text-[#524848]"
        >
          <a
            href="#conteudo"
            className="hover:text-[#35151C] hover:underline underline-offset-4 transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Feridas e guia
          </a>
          <a
            href="#bonus"
            className="hover:text-[#35151C] hover:underline underline-offset-4 transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Bônus
          </a>
          <a
            href="#ofertas"
            className="hover:text-[#35151C] hover:underline underline-offset-4 transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Planos
          </a>
          <a
            href="#comparativo"
            className="hover:text-[#35151C] hover:underline underline-offset-4 transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Comparativo
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#ofertas"
            className="min-h-[48px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold tracking-wide text-white bg-[#35151C] hover:bg-[#672A32] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35151C]"
          >
            Ver planos
          </a>
        </div>
      </div>
      </header>
    </>
  );
}
