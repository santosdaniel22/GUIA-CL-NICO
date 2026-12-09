import React from 'react';
import { Check, Minus } from 'lucide-react';
import {
  BASICO_OLD_PRICE_DISPLAY,
  BASICO_PRICE_DISPLAY,
  COMPARISON_ROWS,
  COMPLETO_OLD_PRICE_DISPLAY,
  COMPLETO_PRICE_DISPLAY,
  PREMIUM_OLD_PRICE_DISPLAY,
  PREMIUM_PRICE_DISPLAY,
} from '../config/product';

function CellIndicator({ included, label }: { included: boolean; label: string }) {
  if (included) {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-[#35151C] font-semibold">
        <Check aria-hidden="true" className="w-4 h-4 text-[#672A32]" />
        <span className="sr-only">{label}: Incluído</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center text-[#292525]/35">
      <Minus aria-hidden="true" className="w-4 h-4" />
      <span className="sr-only">{label}: Não incluído</span>
    </span>
  );
}

export function ComparisonSection() {
  // ALTERADO: Espaçamento múltiplo de 8px (py-24 sm:py-32) e bordas rounded-md
  return (
    <section
      id="comparativo"
      className="bg-[#F7F1E7] py-24 sm:py-32 border-b border-[#35151C]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
            Comparativo completo
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#35151C] [text-wrap:balance]">
            Compare o que acompanha cada plano
          </h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-[#FFFFFF] border border-[#35151C]/15 rounded-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#35151C]/15 bg-[#FFFFFF]">
                <th scope="col" className="py-5 px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#292525]/70">
                  Material incluído
                </th>
                <th scope="col" className="py-5 px-4 text-center w-36">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#35151C]">
                    Básico
                  </span>
                  <span className="block text-[11px] text-[#524848]/70 line-through mt-1 tabular-nums">
                    {BASICO_OLD_PRICE_DISPLAY}
                  </span>
                  <span className="block text-sm font-semibold text-[#672A32] tabular-nums">
                    {BASICO_PRICE_DISPLAY}
                  </span>
                  <span className="block text-[11px] text-[#524848] mt-0.5 tabular-nums">
                    276 recursos
                  </span>
                </th>
                <th scope="col" className="py-5 px-4 text-center w-36 bg-[#FBF8F3]">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#35151C]">
                    Completo
                  </span>
                  <span className="block text-[11px] text-[#524848]/70 line-through mt-1 tabular-nums">
                    {COMPLETO_OLD_PRICE_DISPLAY}
                  </span>
                  <span className="block text-sm font-semibold text-[#672A32] tabular-nums">
                    {COMPLETO_PRICE_DISPLAY}
                  </span>
                  <span className="block text-[11px] text-[#524848] mt-0.5 tabular-nums">
                    423 recursos (+53%)
                  </span>
                </th>
                <th scope="col" className="py-5 px-4 text-center w-44 bg-[#35151C] text-[#F7F1E7]">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#C5A36B]">
                    Melhor Oferta
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#FFFFFF] mt-0.5">
                    Premium
                  </span>
                  <span className="block text-[11px] text-[#F7F1E7]/60 line-through mt-1 tabular-nums">
                    {PREMIUM_OLD_PRICE_DISPLAY}
                  </span>
                  <span className="block text-sm font-semibold text-[#FFFFFF] tabular-nums">
                    {PREMIUM_PRICE_DISPLAY}
                  </span>
                  <span className="block text-[11px] text-[#C5A36B] mt-0.5 tabular-nums">
                    944 recursos (100%)
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#35151C]/10 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-[#F7F1E7]/45 transition-colors duration-100">
                  <th scope="row" className="py-4 px-6 font-medium text-[#292525]">
                    {row.feature}
                  </th>
                  <td className="py-4 px-4 text-center">
                    <CellIndicator included={row.basico} label="Plano Básico" />
                  </td>
                  <td className="py-4 px-4 text-center bg-[#FBF8F3]">
                    <CellIndicator included={row.completo} label="Plano Completo" />
                  </td>
                  <td className="py-4 px-4 text-center bg-[#35151C]/[0.04]">
                    <CellIndicator included={row.premium} label="Pacote Premium" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Responsive Comparison Cards */}
        <div className="md:hidden space-y-3">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="bg-[#FFFFFF] border border-[#35151C]/12 rounded-md p-4 space-y-3"
            >
              <p className="font-semibold text-sm text-[#35151C]">{row.feature}</p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#35151C]/10 text-center text-xs">
                <div className="space-y-1">
                  <span className="block text-[11px] font-semibold text-[#292525]/70">Básico</span>
                  <span className="inline-flex items-center justify-center gap-1">
                    {row.basico ? (
                      <>
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#672A32]" />
                        <span className="text-[#35151C] font-semibold">Sim</span>
                      </>
                    ) : (
                      <span className="text-[#292525]/45">—</span>
                    )}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[11px] font-semibold text-[#292525]/70">Completo</span>
                  <span className="inline-flex items-center justify-center gap-1">
                    {row.completo ? (
                      <>
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#672A32]" />
                        <span className="text-[#35151C] font-semibold">Sim</span>
                      </>
                    ) : (
                      <span className="text-[#292525]/45">—</span>
                    )}
                  </span>
                </div>
                <div className="space-y-1 bg-[#35151C]/5 rounded-xs py-0.5">
                  <span className="block text-[11px] font-bold text-[#35151C]">Premium</span>
                  <span className="inline-flex items-center justify-center gap-1">
                    {row.premium ? (
                      <>
                        <Check aria-hidden="true" className="w-3.5 h-3.5 text-[#672A32]" />
                        <span className="text-[#35151C] font-bold">Sim</span>
                      </>
                    ) : (
                      <span className="text-[#292525]/45">—</span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
