/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  subject: string;
  tutorId?: string;
  isStreaming?: boolean;
}

export interface SubjectConfig {
  id: string;
  name: string;
  emoji: string;
  color: string; // Tailwind color class e.g., 'indigo'
  description: string;
  questions: string[];
}

export interface AccessibilitySettings {
  highContrast: boolean;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  autoReadAloud: boolean;
  soundFeedback: boolean;
}

export interface Tutor {
  id: string;
  name: string;
  role: string;
  emoji: string;
  personality: string;
  gender: 'male' | 'female';
  color: string; // Tailwind gradient/color e.g., 'from-purple-600 to-indigo-600'
  greeting: string;
}

export interface EnemSubjectTrend {
  subject: string;
  emoji: string;
  importance: 'Máxima ⭐⭐⭐' | 'Alta ⭐⭐' | 'Média ⭐';
  topics: { name: string; occurrence: string }[];
  strategicTip: string;
}

export const TUTORS: Tutor[] = [
  {
    id: 'helena',
    name: 'Prof.ª Helena',
    role: 'Tutora de Humanas e Linguagens',
    emoji: '👩‍🏫',
    personality: 'Calma, atenciosa e muito paciente. Ama usar metáforas históricas e literatura para explicar ideias.',
    gender: 'female',
    color: 'from-fuchsia-600 to-pink-700',
    greeting: 'Olá! Sou a professora Helena. Estou aqui para te guiar nas disciplinas de humanas e linguagens com calma e dedicação!'
  },
  {
    id: 'amanda',
    name: 'Prof.ª Amanda',
    role: 'Tutora de Matemática e Física',
    emoji: '👩‍🔬',
    personality: 'Dinâmica, enérgica e muito prática. Adora propor joguinhos e dividir problemas gigantes em pedaços simples.',
    gender: 'female',
    color: 'from-amber-500 to-orange-600',
    greeting: 'Oi! Sou a Amanda. Vamos desmistificar a matemática e a física juntos? Prometo que não é nenhum bicho de sete cabeças!'
  },
  {
    id: 'lucas',
    name: 'Prof. Lucas',
    role: 'Tutor de Ciências e Biologia',
    emoji: '👨‍⚕️',
    personality: 'Descontraído, divertido e muito curioso. Explica coisas complexas usando analogias engraçadas do cotidiano.',
    gender: 'male',
    color: 'from-teal-600 to-emerald-700',
    greeting: 'Fala, estudante! Aqui é o Lucas. Curioso para entender como o mundo vivo e a química ao nosso redor funcionam hoje?'
  },
  {
    id: 'rodrigo',
    name: 'Prof. Rodrigo',
    role: 'Tutor Especialista em ENEM',
    emoji: '👨‍🎓',
    personality: 'Muito focado, motivador e estratégico. Dá ótimos conselhos de organização mental e técnicas de prova.',
    gender: 'male',
    color: 'from-purple-700 to-indigo-800',
    greeting: 'Olá! Sou o professor Rodrigo. Meu foco é te dar o mapa da mina para o ENEM, ajudando você a raciocinar sobre os conteúdos que mais caem!'
  }
];

export const SUBJECTS: SubjectConfig[] = [
  {
    id: 'matematica',
    name: 'Matemática',
    emoji: '📐',
    color: 'from-purple-500 to-indigo-600',
    description: 'Álgebra, geometria, equações, funções e estatística aplicada ao dia a dia.',
    questions: [
      'Como funciona uma função simples do primeiro grau?',
      'Qual a diferença entre média e mediana em estatística?',
      'Por que a soma dos ângulos de um triângulo é sempre 180°?',
      'Como calculo o aumento ou desconto de uma porcentagem?'
    ]
  },
  {
    id: 'portugues',
    name: 'Português',
    emoji: '📖',
    color: 'from-blue-500 to-indigo-500',
    description: 'Gramática, interpretação de texto, redação para o ENEM e escolas literárias.',
    questions: [
      'Quando devo usar a crase de maneira prática?',
      'Como posso diferenciar adjunto adnominal de complemento nominal?',
      'Quais são as principais características do Romantismo no Brasil?'
    ]
  },
  {
    id: 'redacao',
    name: 'Redação',
    emoji: '✍️',
    color: 'from-rose-500 to-pink-600',
    description: 'Técnicas de estruturação e produção de texto dissertativo-argumentativo nota 1000.',
    questions: [
      'Como criar um bom repertório sociocultural na introdução?',
      'Qual a diferença realista entre o Tema e a Tese?',
      'Como usar conectivos para garantir boa nota de coesão?',
      'O que não pode faltar em uma Proposta de Intervenção Nota 1000?'
    ]
  },
  {
    id: 'fisica',
    name: 'Física',
    emoji: '⚙️',
    color: 'from-amber-500 to-orange-600',
    description: 'Mecânica, cinemática, ondas, eletricidade, magnetismo e termodinâmica.',
    questions: [
      'Qual a diferença prática entre velocidade média e instantânea?',
      'Como as forças agem sobre um carro fazendo uma curva?',
      'Por que as coisas parecem mais leves dentro da água?',
      'De onde vem a eletricidade da tomada da nossa casa?'
    ]
  },
  {
    id: 'quimica',
    name: 'Química',
    emoji: '🧪',
    color: 'from-teal-500 to-emerald-600',
    description: 'Átomos, reações químicas, química orgânica, soluções e ligações atômicas.',
    questions: [
      'Como posso entender a organização da tabela periódica?',
      'Qual a importância prática das ligações covalentes no dia a dia?',
      'Por que o sabão consegue limpar a gordura?',
      'O que acontece quimicamente quando uma maçã fica escura ao ar livre?'
    ]
  },
  {
    id: 'biologia',
    name: 'Biologia',
    emoji: '🧬',
    color: 'from-green-500 to-teal-400',
    description: 'Genética, ecologia, corpo humano, evolução, botânica e zoologia.',
    questions: [
      'Como funciona a herança genética (Leis de Mendel)?',
      'Qual a importância dos decompositores em uma cadeia alimentar?',
      'Como nossa vacina ajuda o corpo a combater vírus ou bactérias?',
      'Por que as plantas precisam da luz solar para produzir alimento?'
    ]
  },
  {
    id: 'historia',
    name: 'História',
    emoji: '📜',
    color: 'from-red-500 to-rose-600',
    description: 'História do Brasil, história geral, revoluções e grandes acontecimentos.',
    questions: [
      'Por que a Revolução Industrial mudou a forma de viver das pessoas?',
      'Quais foram as causas fundamentais para a Primeira Guerra Mundial?',
      'O que foi o período da Ditadura Militar no Brasil de forma simples?',
      'Como se organizava a sociedade no modelo Feudal?'
    ]
  },
  {
    id: 'geografia',
    name: 'Geografia',
    emoji: '🗺️',
    color: 'from-cyan-500 to-blue-600',
    description: 'Cartografia, geopolítica, clima, urbanização e demografia.',
    questions: [
      'De que forma o relevo influencia o clima de uma região?',
      'O que diferencia a globalização cultural da econômica?',
      'Por que acontecem os terremotos e vulcões na Terra?',
      'Como o êxodo rural interfere no crescimento das grandes cidades?'
    ]
  },
  {
    id: 'filosofia',
    name: 'Filosofia',
    emoji: '💭',
    color: 'from-purple-600 to-pink-600',
    description: 'Ética, questionamentos lógicos, pensadores clássicos e modernos.',
    questions: [
      'Qual é o verdadeiro significado do "Mito da Caverna" de Platão?',
      'Para que serve o método de questionar as coisas (Socrático)?',
      'Diferença entre moral e ética no cotidiano escolar?',
      'O que significa a famosa frase "penso, logo existo" de Descartes?'
    ]
  },
  {
    id: 'sociologia',
    name: 'Sociologia',
    emoji: '👥',
    color: 'from-indigo-600 to-violet-700',
    description: 'Movimentos sociais, cultura, cidadania e dinâmicas comunitárias.',
    questions: [
      'Como podemos definir o concept de desigualdade social na prática?',
      'Qual é o papel das instituições sociais (escola, família) na nossa vida?',
      'Por que as redes sociais influenciam nossa cultura e comportamento?',
      'Como as classes sociais são divididas na visão dos fundadores da sociologia?'
    ]
  },
  {
    id: 'artes',
    name: 'Artes',
    emoji: '🎨',
    color: 'from-pink-500 to-purple-600',
    description: 'História da arte brasileira e mundial, movimentos de vanguarda e modernismo.',
    questions: [
      'O que foi a Semana de Arte Moderna de 1922 e seu objetivo?',
      'Quais são as diferenças entre Cubismo, Surrealismo e Futurismo?',
      'O que caracteriza a arte barroca no Brasil colônia?',
      'Qual o papel social do grafite e da intervenção urbana como arte?'
    ]
  },
  {
    id: 'ingles',
    name: 'Inglês',
    emoji: '🇬🇧',
    color: 'from-fuchsia-500 to-purple-600',
    description: 'Interpretação e vocabulário básico a avançado, gramática em uso prático.',
    questions: [
      'Dicas rápidas para usar o Present Continuous em uma conversa?',
      'Como posso ler textos de inglês sem travar nas palavras difíceis?',
      'Diferença de uso entre "since" e "for" no tempo presente perfeito?'
    ]
  },
  {
    id: 'espanhol',
    name: 'Espanhol',
    emoji: '🇪🇸',
    color: 'from-yellow-500 to-red-500',
    description: 'Falsos cognatos, artigos neutros e interpretação crítica em língua espanhola.',
    questions: [
      'Como identificar as palavras "falsos amigos" (falsos cognatos)?',
      'Qual a regra prática de quando usar MUY e quando usar MUCHO?',
      'Como interpretar Charges ou Tirinhas em espanhol na prova?',
      'O que é o artigo "LO" na gramática espanhola e por que ele é neutro?'
    ]
  }
];

export const ENEM_TRENDS: EnemSubjectTrend[] = [
  {
    subject: 'Ciências da Natureza (Física, Química, Biologia)',
    emoji: '🧬',
    importance: 'Máxima ⭐⭐⭐',
    topics: [
      { name: 'Ecologia (Cadeias alimentares, Poluição)', occurrence: '35% de Biologia' },
      { name: 'Fisiologia Humana e Imunização (Vacinas)', occurrence: '22% de Biologia' },
      { name: 'Eletrodinâmica (Circuitos, Consumo)', occurrence: '28% de Física' },
      { name: 'Física Ondulatória (Sons, Espectros)', occurrence: '20% de Física' },
      { name: 'Soluções e Estequiometria (Cálculos químicos)', occurrence: '30% de Química' },
      { name: 'Química Orgânica (Cadeias de carbono)', occurrence: '25% de Química' }
    ],
    strategicTip: 'O ENEM ama contextualização ambiental e de saúde humana! Relacione a termodinâmica com eletrodomésticos da sua cozinha e a genética médica com dilemas bioéticos reais.'
  },
  {
    subject: 'Matemática e suas Tecnologias',
    emoji: '📐',
    importance: 'Máxima ⭐⭐⭐',
    topics: [
      { name: 'Matemática Básica (Razão, Proporção e Porcentagem)', occurrence: '42% da Prova' },
      { name: 'Estatística básica (Médias, Moda e Mediana)', occurrence: '15% da Prova' },
      { name: 'Geometria Espacial (Cálculo de Volumes)', occurrence: '12% da Prova' },
      { name: 'Funções (Afim, Quadrática e Exponencial)', occurrence: '10% da Prova' }
    ],
    strategicTip: 'A regra de ouro do ENEM é a proporcionalidade! Domine regra de três simples/composta e porcentagens. Elas cobrem quase metade da prova e dão pontos rápidos no sistema TRI.'
  },
  {
    subject: 'Linguagens, Códigos e suas Tecnologias',
    emoji: '📖',
    importance: 'Alta ⭐⭐',
    topics: [
      { name: 'Leitura e Interpretação de Texto', occurrence: '60% da Prova' },
      { name: 'Funções da Linguagem & Figuras de Estilo', occurrence: '15% da Prova' },
      { name: 'Artes, Grafite e Expressão Corporal', occurrence: '12% da Prova' },
      { name: 'Vanguardas Europeias e Modernismo', occurrence: '10% da Prova' }
    ],
    strategicTip: 'A prova de Linguagens mede sua velocidade de leitura. Não tente fixar o texto inteiro logo de cara: leia primeiro o enunciado da questão e a fonte do texto para saber exatamente o que procurar!'
  },
  {
    subject: 'Ciências Humanas...',
    emoji: '📜',
    importance: 'Alta ⭐⭐',
    topics: [
      { name: 'História do Brasil (Segundo Reinado e Era Vargas)', occurrence: '28% de História' },
      { name: 'Geografia Física (Clima, Solos e Hidrografia)', occurrence: '25% de Geografia' },
      { name: 'Geopolítica Contemporânea (Globalização)', occurrence: '20% de Geografia' },
      { name: 'Ética, Democracia e Direitos Humanos', occurrence: '35% de Filo/Socio' }
    ],
    strategicTip: 'Analise o contexto histórico por trás de lutas sociais e cidadania. Lembre que o ENEM valoriza a Declaração de Direitos Humanos e o pluralismo cultural!'
  }
];
