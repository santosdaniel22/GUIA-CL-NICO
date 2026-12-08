import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SUPPORT_CONTACT } from '../config/product';

export type LegalDocType = 'termos' | 'privacidade' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const isTerms = activeDoc === 'termos';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292525]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FFFFFF] border border-[#35151C]/15 rounded-sm shadow-xl p-6 sm:p-8 text-[#292525]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#35151C]/12 pb-4">
          <h3 id="legal-modal-title" className="font-editorial text-2xl font-semibold text-[#35151C]">
            {isTerms ? 'Termos de Uso' : 'Política de Privacidade'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="p-2 -mr-2 -mt-1 text-[#292525]/70 hover:text-[#35151C] rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#35151C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#292525]/85">
          {isTerms ? (
            <>
              <p>
                O <strong>Guia Clínico das 5 Feridas Emocionais</strong> e seus materiais complementares são produtos digitais destinados a uso pessoal e profissional individual.
              </p>
              <p>
                Não é permitida a reprodução, revenda, distribuição pública ou compartilhamento não autorizado dos materiais adquiridos.
              </p>
              <p>
                Em caso de dúvidas sobre o acesso aos materiais, entre em contato pelo canal de suporte:{' '}
                <span className="font-semibold text-[#35151C]">{SUPPORT_CONTACT}</span>.
              </p>
            </>
          ) : (
            <>
              <p>
                Respeitamos a privacidade dos visitantes e compradores. Esta página não coleta dados sensíveis de pacientes e direciona o pagamento exclusivamente para o ambiente seguro da plataforma de checkout configurada.
              </p>
              <p>
                Os dados informados no momento da compra são utilizados apenas para processamento do pedido e liberação do acesso ao material digital adquirido.
              </p>
              <p>
                Para solicitações relacionadas à privacidade ou suporte, utilize o contato:{' '}
                <span className="font-semibold text-[#35151C]">{SUPPORT_CONTACT}</span>.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#35151C]/12 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-bold text-white bg-[#35151C] hover:bg-[#672A32] rounded-sm transition-colors duration-150"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
