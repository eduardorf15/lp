/**
 * Configuração central do site — Zelo Car Care.
 *
 * Este arquivo concentra TODO o conteúdo comercial editável: nome, WhatsApp,
 * mensagens, serviços, preços, horários, localização, imagens e FAQ.
 * Edite aqui em vez de procurar strings espalhadas pelos componentes.
 */

export const siteConfig = {
  business: {
    /** Nome provisório — troque quando o nome definitivo for definido. */
    name: "Zelo",
    fullName: "Zelo Car Care",
    tagline: "Lavagem automotiva dentro do seu condomínio",
    description:
      "Lavagem automotiva premium dentro do condomínio. Agende pelo WhatsApp, deixe o carro na vaga e receba o aviso quando estiver pronto.",
    locale: "pt-BR",
    /** URL definitiva do site — atualizar antes do deploy final. */
    url: "https://zelo-carcare.example.com",
  },

  /** Número usado em todos os CTAs. Formato E.164 sem "+". */
  whatsapp: {
    number: "5511969940100",
    messages: {
      main: "Olá! Vi o serviço de lavagem e gostaria de consultar os horários disponíveis.",
      service: (serviceName: string) =>
        `Olá! Tenho interesse na lavagem ${serviceName}. Poderia me passar os horários disponíveis?`,
      finalCta:
        "Olá! Vim pelo site e quero agendar uma lavagem no meu condomínio. Quais horários vocês têm disponíveis?",
      gallery:
        "Olá! Vi os resultados no site e gostaria de agendar uma lavagem. Quais horários vocês têm disponíveis?",
    },
  },

  /**
   * Horário de funcionamento — valor demonstrativo, editável.
   */
  hours: {
    display: "Segunda a sábado, das 8h às 18h",
    note: "Horários sujeitos a agenda — confirme a disponibilidade pelo WhatsApp.",
  },

  /**
   * Localização — não preenchida com dados fictícios de condomínio/endereço.
   * Defina `condoName` quando houver um condomínio confirmado; até lá, a
   * seção usa uma frase genérica.
   */
  location: {
    condoName: "",
    region: "",
    fallbackLabel: "Atendimento dentro de condomínios residenciais",
  },

  social: {
    instagram: "",
    whatsapp: "5511969940100",
  },

  services: [
    {
      id: "externa",
      name: "Lavagem Externa",
      description:
        "Carroceria, rodas e vidros higienizados com cuidado, sem sair do condomínio.",
      duration: "≈ 30–40 min",
      price: "Consulte",
      image: "washFoam",
      featured: false,
    },
    {
      id: "completa",
      name: "Lavagem Completa",
      description:
        "Externa e interna: o carro impecável por fora e por dentro em uma única visita.",
      duration: "≈ 50–70 min",
      price: "Consulte",
      image: "interiorBlack",
      featured: true,
    },
    {
      id: "interna",
      name: "Limpeza Interna",
      description:
        "Aspiração, painel e bancos com atenção aos detalhes do uso do dia a dia.",
      duration: "≈ 30–45 min",
      price: "Consulte",
      image: "steeringWheel",
      featured: false,
    },
    {
      id: "premium",
      name: "Acabamento Premium",
      description:
        "Cuidado extra na lataria, com foco em brilho e proteção que duram mais.",
      duration: "≈ 60–90 min",
      price: "Consulte",
      image: "microfiberRed",
      featured: false,
    },
  ],

  differentials: [
    {
      id: "no-condominio",
      title: "Atendimento dentro do condomínio",
      description:
        "O profissional vai até a vaga do seu carro. Você não perde tempo saindo para lavar o carro em outro lugar.",
      icon: "home",
    },
    {
      id: "agendamento",
      title: "Agendamento pelo WhatsApp",
      description:
        "Sem aplicativo, sem ligação. Você marca o horário em poucas mensagens.",
      icon: "message",
    },
    {
      id: "aviso-pronto",
      title: "Aviso quando o carro está pronto",
      description:
        "Você recebe uma mensagem assim que pode buscar o veículo, sem precisar ficar de olho.",
      icon: "bell",
    },
    {
      id: "cuidado-individual",
      title: "Cuidado individual em cada carro",
      description:
        "Cada veículo é tratado com atenção própria, sem pressa e sem lavagem em série.",
      icon: "sparkles",
    },
    {
      id: "comunicacao",
      title: "Comunicação direta, sem burocracia",
      description:
        "Dúvidas, alterações de horário ou pedidos especiais resolvidos numa conversa só.",
      icon: "clock",
    },
  ],

  process: [
    {
      step: "01",
      title: "Agende",
      description: "Chame no WhatsApp e escolha o horário que funciona para você.",
    },
    {
      step: "02",
      title: "Deixe o carro",
      description: "Deixe o veículo na vaga combinada, dentro do próprio condomínio.",
    },
    {
      step: "03",
      title: "Acompanhe",
      description: "Receba atualizações simples pelo WhatsApp enquanto cuidamos do seu carro.",
    },
    {
      step: "04",
      title: "Retire pronto",
      description: "Busque o carro limpo, sem sair da sua rotina.",
    },
  ],

  faq: [
    {
      question: "Como agendo uma lavagem?",
      answer:
        "Chame no WhatsApp, combine o melhor dia e horário e pronto — sem aplicativo, sem cadastro.",
    },
    {
      question: "Onde o carro é lavado?",
      answer:
        "Dentro do próprio condomínio, na vaga ou área destinada para isso. Você não precisa sair de casa.",
    },
    {
      question: "Quanto tempo leva o serviço?",
      answer:
        "Depende da lavagem escolhida — em geral, entre 30 minutos e 1h30. O tempo estimado é combinado antes de começar.",
    },
    {
      question: "Como vou saber que o carro ficou pronto?",
      answer:
        "Você recebe um aviso pelo WhatsApp assim que o carro estiver pronto para retirada.",
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer:
        "A forma de pagamento é combinada diretamente pelo WhatsApp no momento do agendamento.",
    },
    {
      question: "Preciso ficar no local durante a lavagem?",
      answer:
        "Não. Deixe o carro no horário combinado e siga sua rotina — o aviso chega quando estiver pronto.",
    },
  ],

  /**
   * Depoimentos: estrutura pronta para avaliações reais de moradores.
   * Mantenha este array vazio até existirem depoimentos verdadeiros —
   * a seção exibe um estado de "em breve" enquanto `testimonials` estiver
   * vazio, para nunca publicar avaliações falsas como se fossem reais.
   *
   * Ao adicionar uma avaliação real, use o formato:
   * { name: "Nome do morador", detail: "Bloco / Condomínio", quote: "...", rating: 5 }
   */
  testimonials: [] as Array<{
    name: string;
    detail: string;
    quote: string;
    rating: number;
  }>,

  /**
   * Banco central de imagens. Troque cada URL pela foto real do
   * profissional quando disponível — mantenha as chaves para não
   * precisar alterar os componentes.
   *
   * Todas as imagens abaixo são do Unsplash (uso livre), verificadas
   * uma a uma para garantir coerência com o universo de lavagem e
   * detalhamento automotivo.
   */
  images: {
    // Abertura cinematográfica — profissional lavando carro escuro com espuma.
    hero: {
      src: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9",
      alt: "Profissional lavando um carro escuro com espuma em uma vaga de garagem",
    },
    // Antes / depois
    beforeDirty: {
      src: "https://images.unsplash.com/photo-1770935883781-a2f5a52b69da",
      alt: "Carro sujo de lama antes da lavagem",
    },
    afterClean: {
      src: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785",
      alt: "Carro limpo e brilhando depois da lavagem",
    },
    // Galeria — detalhes e resultados
    washFoam: {
      src: "https://images.unsplash.com/photo-1716650819763-92f25f8ecc58",
      alt: "Carro coberto de espuma ativa durante a lavagem",
    },
    wheelSpray: {
      src: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f",
      alt: "Água em alta pressão enxaguando a roda de um carro",
    },
    mirrorFoam: {
      src: "https://images.unsplash.com/photo-1703609437109-8544f6bd54bd",
      alt: "Espuma escorrendo pelo retrovisor de um carro escuro",
    },
    microfiberBlack: {
      src: "https://images.unsplash.com/photo-1761934657948-708146148588",
      alt: "Pano de microfibra sobre o capô de um carro preto polido",
    },
    microfiberRed: {
      src: "https://images.unsplash.com/photo-1761934658331-2e00b20dc6c6",
      alt: "Pano de microfibra sobre a lataria vermelha de um carro",
    },
    microfiberBlue: {
      src: "https://images.unsplash.com/photo-1761934658038-d0e6792378b1",
      alt: "Pano dourado sobre o capô azul metálico de um carro",
    },
    reflectionBuilding: {
      src: "https://images.unsplash.com/photo-1657778413025-677fbf280e04",
      alt: "Reflexo de um prédio na lataria polida de um carro",
    },
    reflectionAbstract: {
      src: "https://images.unsplash.com/photo-1696332221524-5916ceecfff5",
      alt: "Reflexo abstrato de luz na lataria de um carro em preto e branco",
    },
    steeringWheel: {
      src: "https://images.unsplash.com/photo-1732357624591-f2137085659b",
      alt: "Mão limpando o volante com um pano de microfibra laranja",
    },
    interiorBlack: {
      src: "https://images.unsplash.com/photo-1605437241278-c1806d14a4d9",
      alt: "Interior de couro preto de um carro perfeitamente limpo",
    },
    interiorCleaning: {
      src: "https://images.unsplash.com/photo-1608259243654-70c070e0f6ed",
      alt: "Profissional higienizando o interior de um carro",
    },
    wheelDetail: {
      src: "https://images.unsplash.com/photo-1658058765831-a3211ac9e023",
      alt: "Detalhe da roda de um carro esportivo recém-lavado",
    },
    doorHandle: {
      src: "https://images.unsplash.com/photo-1647844870489-1966c5000382",
      alt: "Detalhe da maçaneta e lataria de um carro preto em uma garagem",
    },
    waterDroplets: {
      src: "https://images.unsplash.com/photo-1716366936159-b01e9504634f",
      alt: "Gotas de água sobre o vidro e a lataria de um carro",
    },
    // Ambiência de garagem / condomínio
    garageMoody: {
      src: "https://images.unsplash.com/photo-1578859695220-856a4f5edd39",
      alt: "Garagem subterrânea com carros estacionados, iluminação ambiente",
    },
    garageEmpty: {
      src: "https://images.unsplash.com/photo-1619335680796-54f13b88c6ba",
      alt: "Corredor de uma garagem de condomínio vazia",
    },
    cleanResult: {
      src: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8",
      alt: "Carro esportivo cinza limpo e brilhando à luz do dia",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
export type Service = SiteConfig["services"][number];
export type Differential = SiteConfig["differentials"][number];
export type ProcessStep = SiteConfig["process"][number];
export type FaqItem = SiteConfig["faq"][number];
export type ImageKey = keyof SiteConfig["images"];
