import React from 'react';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { SUPPORT_CONTACT } from '../config/product';
import { BrandMark } from './BrandMark';

export type LegalPageType = 'privacidade' | 'termos';

interface LegalPageProps {
  type: LegalPageType;
  onNavigate: (path: string) => void;
}

export function LegalPage({ type, onNavigate }: LegalPageProps) {
  const isPrivacy = type === 'privacidade';

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E7] text-[#292525]">
      <header className="bg-[#F7F1E7] border-b border-[#35151C]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-2.5 font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#35151C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35151C]"
          >
            <BrandMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <span>Guia Clínico</span>
          </a>

          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="min-h-[44px] px-4 py-2 inline-flex items-center gap-2 text-sm font-semibold text-[#35151C] hover:text-[#672A32] hover:underline underline-offset-4 rounded-md transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <ArrowLeft aria-hidden="true" className="w-4 h-4 shrink-0" />
            <span>Voltar para a página inicial</span>
          </a>
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] border border-[#35151C]/12 rounded-md p-8 sm:p-12 shadow-[0_12px_30px_-18px_rgba(53,21,28,0.14)] space-y-8">
            <header className="border-b border-[#35151C]/10 pb-6 space-y-3">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#672A32]">
                {isPrivacy ? 'LGPD e proteção de dados' : 'Condições de acesso e uso'}
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-[#35151C]">
                {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'}
              </h1>
              <p className="text-sm text-[#524848]">
                Guia Clínico das 5 Feridas Emocionais · Augusto Mendes
              </p>
            </header>

            {isPrivacy ? (
              <div className="space-y-6 text-base leading-relaxed text-[#524848]">
                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    1. Compromisso com a sua privacidade (LGPD)
                  </h2>
                  <p>
                    Eu, Augusto Mendes, responsável pelo <strong>Guia Clínico das 5 Feridas Emocionais</strong>,
                    respeito a sua privacidade e trato eventuais dados pessoais em conformidade com a
                    Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    2. Dados coletados e finalidade
                  </h2>
                  <p>
                    Esta página de apresentação não solicita cadastro direto nem armazena dados de
                    pacientes. Quando você decide adquirir um dos planos, o pagamento é processado
                    exclusivamente no ambiente seguro da plataforma de checkout (Cakto), onde são
                    solicitados apenas os dados necessários para processar a compra, emitir o
                    comprovante e liberar o acesso aos materiais digitais no seu e-mail.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    3. Cookies e mensuração de acessos
                  </h2>
                  <p>
                    Utilizo cookies essenciais e ferramentas de análise de tráfego (como o Pixel do
                    Meta) apenas para medir acessos à página, acompanhar cliques nos botões de
                    checkout e melhorar a comunicação dos anúncios. Você pode gerenciar ou bloquear
                    cookies diretamente nas configurações do seu navegador.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    4. Compartilhamento e segurança
                  </h2>
                  <p>
                    Não vendo, alugo ou compartilho suas informações pessoais com terceiros para fins
                    alheios à entrega do material adquirido e ao cumprimento de obrigações legais.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    5. Seus direitos e canal de contato
                  </h2>
                  <p>
                    Você pode solicitar a confirmação de tratamento, acesso, correção ou exclusão
                    dos seus dados a qualquer momento enviando um e-mail para{' '}
                    <a
                      href={`mailto:${SUPPORT_CONTACT}`}
                      className="font-semibold text-[#35151C] underline underline-offset-4 hover:text-[#672A32]"
                    >
                      {SUPPORT_CONTACT}
                    </a>
                    .
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-6 text-base leading-relaxed text-[#524848]">
                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    1. Produto digital e entrega do acesso
                  </h2>
                  <p>
                    O <strong>Guia Clínico das 5 Feridas Emocionais</strong> e todos os materiais
                    complementares descritos nos planos (Plano Básico, Plano Completo e Pacote
                    Premium) são produtos 100% digitais, disponibilizados em pagamento único, sem
                    envio físico e sem mensalidades. Após a confirmação do pagamento na Cakto, você
                    recebe as instruções de acesso diretamente no e-mail informado na compra.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    2. Licença de uso e propriedade intelectual
                  </h2>
                  <p>
                    Ao adquirir qualquer plano, você recebe uma licença de uso pessoal, individual e
                    intransferível para estudar e aplicar os conteúdos na preparação e condução dos
                    seus atendimentos. Não é permitida a reprodução, revenda, distribuição gratuita
                    ou compartilhamento público dos materiais sem autorização prévia por escrito.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    3. Garantia incondicional e reembolso em 7 dias
                  </h2>
                  <p>
                    Você tem 7 dias para acessar o material. Se não for o que você esperava,
                    devolvemos 100% do valor, sem perguntas e sem burocracia. Basta enviar um
                    e-mail para{' '}
                    <a
                      href={`mailto:${SUPPORT_CONTACT}`}
                      className="font-semibold text-[#35151C] underline underline-offset-4 hover:text-[#672A32]"
                    >
                      {SUPPORT_CONTACT}
                    </a>
                    .
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="font-editorial text-2xl font-semibold text-[#35151C]">
                    4. Suporte ao comprador
                  </h2>
                  <p>
                    Para qualquer dúvida sobre acesso, materiais ou solicitação de reembolso, fale
                    comigo pelo e-mail{' '}
                    <a
                      href={`mailto:${SUPPORT_CONTACT}`}
                      className="font-semibold text-[#35151C] underline underline-offset-4 hover:text-[#672A32]"
                    >
                      {SUPPORT_CONTACT}
                    </a>
                    .
                  </p>
                </section>
              </div>
            )}

            <div className="pt-6 border-t border-[#35151C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-[#524848]">
                <Mail aria-hidden="true" className="w-4 h-4 text-[#672A32] shrink-0" />
                <span>Contato: {SUPPORT_CONTACT}</span>
              </div>

              <div className="flex items-center gap-4 text-sm">
                {isPrivacy ? (
                  <a
                    href="/termos-de-uso"
                    onClick={(e) => handleLinkClick(e, '/termos-de-uso')}
                    className="font-medium text-[#672A32] hover:text-[#35151C] hover:underline underline-offset-4"
                  >
                    Ler Termos de uso
                  </a>
                ) : (
                  <a
                    href="/politica-de-privacidade"
                    onClick={(e) => handleLinkClick(e, '/politica-de-privacidade')}
                    className="font-medium text-[#672A32] hover:text-[#35151C] hover:underline underline-offset-4"
                  >
                    Ler Política de privacidade
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#524848]">
            <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#672A32]" />
            <span>Garantia incondicional de 7 dias · Augusto Mendes</span>
          </div>
        </article>
      </main>

      <footer className="bg-[#35151C] text-[#F7F1E7]/85 border-t border-[#C5A36B]/25 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm">
          <p>© 2026 Guia Clínico das 5 Feridas Emocionais · Augusto Mendes.</p>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="text-[#C5A36B] hover:underline underline-offset-4"
          >
            Voltar para a página principal
          </a>
        </div>
      </footer>
    </div>
  );
}
