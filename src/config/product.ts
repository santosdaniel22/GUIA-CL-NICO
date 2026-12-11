/**
 * URLs de checkout independentes para os três planos (compatíveis com Cakto).
 * Substitua pelos links reais antes de publicar.
 */
export const CHECKOUT_BASICO = 'https://pay.cakto.com.br/mjv7knz_1437705';
export const CHECKOUT_COMPLETO = 'https://pay.cakto.com.br/3569f3t';
export const CHECKOUT_PREMIUM = 'https://pay.cakto.com.br/pjskrhv';

/**
 * URLs da oferta relâmpago do Pacote Premium (34% OFF ao escolher o Básico / 13% OFF ao escolher o Completo).
 */
export const CHECKOUT_PREMIUM_RELAMPAGO_BASICO = 'https://pay.cakto.com.br/y5r2jdp';
export const CHECKOUT_PREMIUM_RELAMPAGO_COMPLETO = 'https://pay.cakto.com.br/4vg6wmp';

/**
 * Preço configurável dos planos.
 * Substitua caso deseje atualizar os valores da oferta.
 */
export const BASICO_OLD_PRICE_DISPLAY = 'R$ 67,90';
export const BASICO_PRICE_DISPLAY = 'R$ 17,90';
export const COMPLETO_OLD_PRICE_DISPLAY = 'R$ 97,90';
export const COMPLETO_PRICE_DISPLAY = 'R$ 27,90';
export const PREMIUM_OLD_PRICE_DISPLAY = 'R$ 147,90';
export const PREMIUM_PRICE_DISPLAY = 'R$ 37,90';

export const PREMIUM_RELAMPAGO_BASICO_PRICE = 24.9;
export const PREMIUM_RELAMPAGO_BASICO_DISPLAY = 'R$ 24,90';
export const PREMIUM_RELAMPAGO_COMPLETO_PRICE = 32.9;
export const PREMIUM_RELAMPAGO_COMPLETO_DISPLAY = 'R$ 32,90';

/**
 * Canal de suporte exibido no rodapé.
 */
export const SUPPORT_CONTACT = 'psico.mendes@hotmail.com';

/**
 * Caminhos opcionais para as imagens originais das capas enviadas pelo usuário.
 * Exemplo: '/capa-guia.jpg' (adicione os arquivos na pasta /public).
 * Quando null, exibe os mockups editoriais fiéis da mesma coleção.
 */
export const CUSTOM_COVER_IMAGE_URL: string | null = '/assets/aistudio/image_a10b6b16.png';
export const COVER_47_MECANISMOS_URL: string | null = '/assets/aistudio/image_e361a4aa.png';
export const COVER_KIT_SOCORROS_URL: string | null = '/assets/aistudio/image_68727fc3.png';
export const COVER_444_PERGUNTAS_URL: string | null = '/assets/aistudio/image_baef6ac2.png';
export const COVER_ANTI_BURNOUT_URL: string | null = '/assets/aistudio/image_cb8b5713.png';

export type WoundIconKey = 'rejeicao' | 'abandono' | 'humilhacao' | 'traicao' | 'injustica';

/* ALTERADO: Cores suaves de mesma saturação, frase de reconhecimento em 1 linha e texto direto por ferida */
export interface WoundModule {
  id: WoundIconKey;
  number: string;
  title: string;
  count: string;
  accentColor: string;
  softTint: string;
  recognition: string;
  coverImage: string;
}

export const WOUND_MODULES: WoundModule[] = [
  {
    id: 'rejeicao',
    number: '01',
    title: 'REJEIÇÃO',
    count: '27 passos',
    accentColor: '#7A4254',
    softTint: '#FAF3F5',
    recognition: 'Quando o medo de não ser aceito gera fuga, silêncio e autodesvalorização.',
    coverImage: '/assets/aistudio/Captura_de_tela_2026-12-08_223044_c2b1255c.png',
  },
  {
    id: 'abandono',
    number: '02',
    title: 'ABANDONO',
    count: '27 passos',
    accentColor: '#465D78',
    softTint: '#F2F6FA',
    recognition: 'Quando o receio da solidão alimenta dependência e busca por validação.',
    coverImage: '/assets/aistudio/Captura_de_tela_2026-12-08_223103_fa0d8a0b.png',
  },
  {
    id: 'humilhacao',
    number: '03',
    title: 'HUMILHAÇÃO',
    count: '27 passos',
    accentColor: '#785B3F',
    softTint: '#FAF6F1',
    recognition: 'Quando a vergonha internalizada leva à sobrecarga e à anulação pessoal.',
    coverImage: '/assets/aistudio/Captura_de_tela_2026-12-08_223121_64f3a7c8.png',
  },
  {
    id: 'traicao',
    number: '04',
    title: 'TRAIÇÃO',
    count: '27 passos',
    accentColor: '#4A6857',
    softTint: '#F3F7F5',
    recognition: 'Quando a necessidade de controle surge para evitar novas rupturas de confiança.',
    coverImage: '/assets/aistudio/Captura_de_tela_2026-12-08_223139_12d8ce78.png',
  },
  {
    id: 'injustica',
    number: '05',
    title: 'INJUSTIÇA',
    count: '27 passos',
    accentColor: '#875442',
    softTint: '#FBF4F2',
    recognition: 'Quando a rigidez e o perfeccionismo tentam proteger contra a vulnerabilidade.',
    coverImage: '/assets/aistudio/Captura_de_tela_2026-12-08_223154_0d33a8d6.png',
  },
];

export interface InterventionElement {
  number: string;
  title: string;
  description: string;
}

/* ALTERADO: Descrições mais diretas e objetivas (máx. 2 linhas) */
export const INTERVENTION_ELEMENTS: InterventionElement[] = [
  {
    number: '01',
    title: 'Objetivo clínico',
    description: 'Mostra com clareza o que trabalhar antes de iniciar a intervenção.',
  },
  {
    number: '02',
    title: 'Passo a passo',
    description: 'Traz uma sequência simples para guiar a conversa com segurança.',
  },
  {
    number: '03',
    title: 'Perguntas-chave',
    description: 'Reúne perguntas diretas que ajudam o paciente a enxergar padrões.',
  },
  {
    number: '04',
    title: 'Frase pronta',
    description: 'Entrega uma formulação acolhedora pronta para usar na sessão.',
  },
];

export type BonusVisualType = 'perguntas' | 'intervencoes' | 'roteiro' | 'cards';

export interface BonusItem {
  id: string;
  visualType: BonusVisualType;
  imageUrl: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const BONUS_ITEMS: BonusItem[] = [
  {
    id: '75-perguntas',
    visualType: 'perguntas',
    imageUrl: '/assets/aistudio/bonus_1_editorial.png',
    number: 'Bônus 1',
    title: '75 Perguntas que Revelam Padrões Emocionais',
    subtitle: 'Repertório investigativo',
    description:
      'Perguntas direcionadas para ajudar o paciente a reconhecer repetições em sua história.',
  },
  {
    id: '33-intervencoes-trava',
    visualType: 'intervencoes',
    imageUrl: '/assets/aistudio/bonus_2_editorial.png',
    number: 'Bônus 2',
    title: '33 Intervenções Para Quando o Paciente Trava',
    subtitle: 'Manejo de bloqueios em sessão',
    description:
      'Apoio prático para destravar momentos de silêncio ou dificuldade de fala na sessão.',
  },
  {
    id: 'roteiro-encerramento',
    visualType: 'roteiro',
    imageUrl: '/assets/aistudio/bonus_3_editorial.png',
    number: 'Bônus 3',
    title: 'Roteiro de Encerramento de Sessão',
    subtitle: 'Estrutura de fechamento',
    description:
      'Guia objetivo para organizar os minutos finais com síntese e continuidade cuidadosa.',
  },
  {
    id: '33-cards-crise',
    visualType: 'cards',
    imageUrl: '/assets/aistudio/bonus_4_editorial.png',
    number: 'Bônus 4',
    title: '33 Cards para Crise Emocional',
    subtitle: 'Apoio imediato e estruturado',
    description:
      'Cards práticos para orientar sua condução em momentos de intensa ativação emocional.',
  },
];

export const BASIC_PLAN_INCLUDE_ITEMS: string[] = [
  'Guia Clínico das 5 Feridas Emocionais',
  '135 intervenções prontas',
  '27 intervenções por ferida',
  'Objetivo clínico',
  'Passo a passo',
  'Perguntas-chave',
  'Frases prontas para o paciente',
];

export const BASIC_PLAN_BONUS_ITEMS: string[] = [
  '75 Perguntas que Revelam Padrões Emocionais',
  '33 Intervenções Para Quando o Paciente Trava',
  'Roteiro de Encerramento de Sessão',
  '33 Cards para Crise Emocional',
];

export const PREMIUM_DEFENSE_TOPICS: string[] = [
  '47 mecanismos de defesa',
  'Negação',
  'Projeção',
  'Racionalização',
  'Dissociação',
  'E muitos outros',
  'Como cada mecanismo aparece em sessão',
  'Sinais e falas comuns do paciente',
  'O que está escondido por trás de cada defesa',
  'Perguntas prontas para intervir',
];

export type PremiumBookKey =
  | '47-mecanismos'
  | 'kit-socorros'
  | '444-perguntas'
  | 'anti-burnout';

export interface PremiumMaterial {
  key: PremiumBookKey;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  coverStyle: 'wine' | 'cream';
  imageUrl: string | null;
}

export const PREMIUM_MATERIALS: PremiumMaterial[] = [
  {
    key: '47-mecanismos',
    label: 'Material Principal Premium',
    title: '47 Mecanismos de Defesa Baseados na Psicanálise de Freud',
    subtitle: 'Mapeamento clínico em sessão',
    description:
      'Entenda como os mecanismos de defesa podem aparecer durante a sessão e tenha recursos para reconhecer sinais, compreender padrões e formular perguntas para explorar essas situações.',
    coverStyle: 'wine',
    imageUrl: COVER_47_MECANISMOS_URL,
  },
  {
    key: 'kit-socorros',
    label: 'Bônus Premium 1',
    title: 'Kit de Primeiros Socorros Emocionais',
    subtitle: 'Protocolos de bolso',
    description: '30 protocolos de bolso para quando a sessão sai do previsto.',
    coverStyle: 'cream',
    imageUrl: COVER_KIT_SOCORROS_URL,
  },
  {
    key: '444-perguntas',
    label: 'Bônus Premium 2',
    title: '444 Perguntas que Nenhum Paciente Consegue Ignorar',
    subtitle: 'Referência rápida',
    description:
      '34 páginas de referência rápida, com perguntas para diferentes momentos do atendimento.',
    coverStyle: 'wine',
    imageUrl: COVER_444_PERGUNTAS_URL,
  },
  {
    key: 'anti-burnout',
    label: 'Bônus Premium 3',
    title: 'Guia Anti-Burnout para Terapeutas',
    subtitle: 'Proteção emocional e limites',
    description:
      'Um material sobre limites, proteção emocional e autocuidado para profissionais que atendem casos emocionalmente exigentes.',
    coverStyle: 'cream',
    imageUrl: COVER_ANTI_BURNOUT_URL,
  },
];

export interface ComparisonRow {
  feature: string;
  basico: boolean;
  completo: boolean;
  premium: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Guia das 5 Feridas Emocionais',
    basico: true,
    completo: true,
    premium: true,
  },
  {
    feature: '135 intervenções',
    basico: true,
    completo: true,
    premium: true,
  },
  {
    feature: '4 bônus do guia principal',
    basico: true,
    completo: true,
    premium: true,
  },
  {
    feature: '147 Técnicas para as Feridas da Infância',
    basico: false,
    completo: true,
    premium: true,
  },
  {
    feature: '47 Mecanismos de Defesa',
    basico: false,
    completo: false,
    premium: true,
  },
  {
    feature: 'Kit de Primeiros Socorros Emocionais',
    basico: false,
    completo: false,
    premium: true,
  },
  {
    feature: '444 Perguntas Clínicas',
    basico: false,
    completo: false,
    premium: true,
  },
  {
    feature: 'Guia Anti-Burnout',
    basico: false,
    completo: false,
    premium: true,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'oque-recebo',
    question: 'O que vou receber após a compra?',
    answer:
      'Você receberá os materiais correspondentes ao plano selecionado no checkout. Todos os planos incluem o Guia Clínico das 5 Feridas Emocionais (135 intervenções prontas, sendo 27 para cada ferida) e os 4 materiais extras do guia principal. O Plano Completo adiciona o material 147 Técnicas para as Feridas da Infância, e o Pacote Premium inclui todo esse acervo mais 4 materiais adicionais voltados à prática clínica.',
  },
  {
    id: 'diferenca-tres-planos',
    question: 'Qual a diferença entre os três planos?',
    answer:
      'O Plano Básico (R$ 17,90) entrega o Guia Clínico das 5 Feridas Emocionais com 135 intervenções e os 4 bônus principais. O Plano Completo (R$ 27,90) inclui tudo do Básico mais o material 147 Técnicas para as Feridas da Infância, por R$ 10,00 de diferença. Já o Pacote Premium (R$ 37,90) inclui tudo do Completo mais 47 Mecanismos de Defesa Baseados na Psicanálise de Freud, Kit de Primeiros Socorros Emocionais, 444 Perguntas que Nenhum Paciente Consegue Ignorar e o Guia Anti-Burnout para Terapeutas.',
  },
  {
    id: 'incluido-premium',
    question: 'O que está incluído no Premium?',
    answer:
      'O Pacote Premium inclui integralmente todos os materiais do Plano Básico e do Plano Completo (Guia Clínico com 135 intervenções, os 4 bônus principais e as 147 Técnicas para as Feridas da Infância), além de 4 materiais exclusivos: 47 Mecanismos de Defesa Baseados na Psicanálise de Freud, Kit de Primeiros Socorros Emocionais (30 protocolos de bolso), 444 Perguntas que Nenhum Paciente Consegue Ignorar (34 páginas de referência rápida) e o Guia Anti-Burnout para Terapeutas.',
  },
  {
    id: 'materiais-digitais',
    question: 'Os materiais são digitais?',
    answer:
      'Sim. Todos os materiais desta página são 100% digitais, organizados para leitura e consulta prática durante a preparação e a condução dos seus atendimentos. Não há envio físico.',
  },
  {
    id: 'como-recebo',
    question: 'Como recebo meu acesso?',
    answer:
      'Após a confirmação do pagamento na página de checkout do plano escolhido, as instruções de acesso são encaminhadas para o e-mail informado no momento da compra.',
  },
  {
    id: 'pagamento-mensal',
    question: 'Existe pagamento mensal?',
    answer:
      'Não. Todos os planos funcionam por pagamento único, sem mensalidades ou cobranças recorrentes.',
  },
  {
    id: 'garantia-7-dias',
    question: 'E se eu não gostar do material?',
    answer:
      'Você tem 7 dias para acessar o material. Se não for o que você esperava, devolvemos 100% do valor, sem perguntas e sem burocracia. Basta enviar um e-mail para psico.mendes@hotmail.com.',
  },
];
