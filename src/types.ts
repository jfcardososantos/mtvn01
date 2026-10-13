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
    role: 'Tutora de Redação Nota 1000, Linguagens e Humanas',
    emoji: '👩‍🏫',
    personality: 'Calma, atenciosa e muito paciente. Ama usar metáforas históricas, literatura e repertórios socioculturais para estruturar textos nota 1000.',
    gender: 'female',
    color: 'from-fuchsia-600 to-pink-700',
    greeting: 'Olá! Sou a professora Helena. Estou aqui para te guiar rumo à Redação Nota 1000 no ENEM com repertórios produtivos e muito acolhimento!'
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
      'Como usar conectivos para garantir boa nota de coesão (Competência 4)?',
      'O que não pode faltar nos 5 elementos de uma Proposta de Intervenção Nota 1000?',
      'Quais repertórios coringas da Constituição ou filósofos posso usar em temas sociais?',
      'Como estruturar o desenvolvimento D1 e D2 sem cair em contradição no projeto de texto?'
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

export interface RedacaoRepertoire {
  id: string;
  axis: string;
  title: string;
  authorOrSource: string;
  category: 'Legislação' | 'Filosofia' | 'Sociologia' | 'Literatura' | 'História' | 'Atualidades' | 'Arte & Cinema' | 'Geografia & Urbanismo' | 'Ciência & Saúde';
  concept: string;
  howToApply: string;
  sampleSentence: string;
  distinctiveBadge?: string;
  whyAvoidCoringa?: string;
}

export interface RedacaoCompetence {
  number: number;
  name: string;
  summary: string;
  howToGet200: string[];
  fatalMistakes: string[];
}

export interface RedacaoInterventionElement {
  id: 'agente' | 'acao' | 'meio' | 'efeito' | 'detalhamento';
  title: string;
  question: string;
  examples: string[];
  tips: string;
}

export interface RedacaoThemeGuide {
  id: string;
  theme: string;
  axis: string;
  context: string;
  suggestedThesis: string;
  recommendedRepertoires: string[];
  sampleIntervention: {
    agente: string;
    acao: string;
    meio: string;
    efeito: string;
    detalhamento: string;
  };
}

export interface RedacaoConnectiveGroup {
  category: string;
  description: string;
  whyAvoidCoringa: string;
  connectives: string[];
  sampleUsage: string;
}

export const REDACAO_REPERTOIRES: RedacaoRepertoire[] = [
  {
    id: 'milton-santos-cidadao',
    axis: 'Cidadania & Desigualdade',
    title: 'O Espaço do Cidadão & A Cidadania Mutilada',
    authorOrSource: 'Milton Santos (Geógrafo brasileiro, Prêmio Vautrin Lud)',
    category: 'Geografia & Urbanismo',
    distinctiveBadge: 'Geografia Humana & Crítica Social',
    whyAvoidCoringa: 'Substitui a citação rasa da CF/88. Demonstra com precisão científica como a segregação territorial impede o exercício de direitos fundamentais no Brasil.',
    concept: 'Milton Santos constata que no Brasil a igualdade legal é uma ficção territorial: os indivíduos são tratados como "cidadãos incompletos" ou "cidadãos mutilados", cujo acesso a saneamento, transporte, segurança e cultura depende de onde residem no espaço geográfico.',
    howToApply: 'Excepcional para temas de mobilidade urbana, periferias, falta de saneamento, desigualdade de acesso à cultura, crise habitacional e exclusão socioeconômica.',
    sampleSentence: 'Sob a perspectiva do geógrafo Milton Santos em "O Espaço do Cidadão", a persistência desse cenário forja "cidadãos mutilados", haja vista que a precariedade infraestrutural do território restringe o exercício pleno dos direitos civis básicos.'
  },
  {
    id: 'carolina-quarto-despejo',
    axis: 'Cidadania & Direitos Sociais',
    title: 'Quarto de Despejo: Diário de uma Favelada',
    authorOrSource: 'Carolina Maria de Jesus (Escritora e cronista brasileira)',
    category: 'Literatura',
    distinctiveBadge: 'Literatura Testemunhal & Realidade Brasileira',
    whyAvoidCoringa: 'Foge de chavões sociológicos estrangeiros e traz a voz crua, autêntica e contundente de uma autora brasileira que viveu a periferia e a privação material.',
    concept: 'A autora compara a cidade a uma grande casa: os bairros nobres seriam a sala de visitas, enquanto a favela e as periferias representam o "quarto de despejo", local onde a sociedade e o poder público acumulam o que preferem ignorar e não enxergar.',
    howToApply: 'Indispensável para temas de fome, insegurança alimentar, invisibilidade da população em situação de rua, coleta de recicláveis, saneamento e preconceito social contra periferias.',
    sampleSentence: 'Na emblemática obra "Quarto de Despejo", Carolina Maria de Jesus metaforiza a periferia como o cômodo de descarte da sociedade, analogia tristemente atual perante a negligência que perpetua o desamparo dessa parcela populacional.'
  },
  {
    id: 'mbembe-necropolitica',
    axis: 'Direitos Humanos & Segurança',
    title: 'Necropolítica & As Políticas de Inimizade',
    authorOrSource: 'Achille Mbembe (Filósofo e historiador camaronês)',
    category: 'Filosofia',
    distinctiveBadge: 'Filosofia Política Contemporânea',
    whyAvoidCoringa: 'Substitui o batido Contrato Social de Hobbes ao abordar como a inação do Estado escolhe ativamente quais corpos podem morrer sem comoção social.',
    concept: 'A necropolítica analisa a capacidade do Estado e de forças hegemônicas de ditar quem tem o direito de viver e quem é sentenciado à morte — não apenas por armas, mas pela omissão deliberada na assistência médica, sanitária e social a populações vulneráveis.',
    howToApply: 'Excelente para temas sobre letalidade policial, crise no sistema carcerário, desassistência a povos indígenas, epidemias negligenciadas em favelas e abandono da população vulnerável.',
    sampleSentence: 'À luz do conceito de necropolítica formulado por Achille Mbembe, a inércia estatal diante de tal mazela traduz-se em uma gestão seletiva da vida, na qual grupos marginalizados são relegados à extrema vulnerabilidade com a conivência institucional.'
  },
  {
    id: 'lelia-gonzalez-amefricanidade',
    axis: 'Cidadania & Desigualdade',
    title: 'Amefricanidade & O Silenciamento Estrutural',
    authorOrSource: 'Lélia Gonzalez (Antropóloga, política e pioneira do feminismo negro)',
    category: 'Sociologia',
    distinctiveBadge: 'Pensamento Negro & Decolonial Brasileiro',
    whyAvoidCoringa: 'Traz densidade teórica genuinamente brasileira, superando generalizações vazias sobre preconceito e conferindo autoridade antirracista e feminista ao texto.',
    concept: 'Lélia desmonta o mito da democracia racial e conceitua a "Amefricanidade" para dar visibilidade à identidade e à resistência afrodescendente e indígena, denunciando a divisão racial do espaço e a exploração do trabalho doméstico e subalterno no Brasil.',
    howToApply: 'Temas sobre discriminação étnico-racial, valorização do trabalho doméstico, invisibilidade de mulheres periféricas, cotas raciais e patrimônio cultural negro e indígena.',
    sampleSentence: 'Conforme elucida o pensamento da intelectual Lélia Gonzalez, o mito da harmonia racial no Brasil mascara práticas seletivas de exclusão, as quais confinam historicamente indivíduos negros e originários às margens das decisões socioeconômicas.'
  },
  {
    id: 'graciliano-vidas-secas',
    axis: 'Educação & Juventude',
    title: 'Vidas Secas (O Silenciamento de Fabiano)',
    authorOrSource: 'Graciliano Ramos (Mestre do Modernismo de 30)',
    category: 'Literatura',
    distinctiveBadge: 'Modernismo & Literatura Social',
    whyAvoidCoringa: 'Mostra erudição literária nacional sem ser óbvio, conectando a privação de letramento à perda da humanidade do indivíduo perante as instituições.',
    concept: 'Na narrativa, Fabiano é incapaz de articular palavras suficientes para defender seus direitos contra os abusos do patrão e do soldado amarelo, enxergando a si mesmo como um animal ("bicho") pela privação da fala e do letramento formal.',
    howToApply: 'Perfeito para temas sobre analfabetismo funcional, evasão escolar, trabalho análogo à escravidão, exclusão do acesso à justiça e falta de formação cidadã.',
    sampleSentence: 'Em "Vidas Secas", Graciliano Ramos retrata o silenciamento trágico do vaqueiro Fabiano, cuja inaptidão com a palavra tolhe sua cidadania; de forma análoga, a escassez de letramento crítico hoje reduz cidadãos à mudez política perante seus algozes.'
  },
  {
    id: 'boaventura-epistemicidio',
    axis: 'Educação & Juventude',
    title: 'Epistemicídio & A Sociologia das Ausências',
    authorOrSource: 'Boaventura de Sousa Santos (Sociólogo e jurista)',
    category: 'Sociologia',
    distinctiveBadge: 'Sociologia do Conhecimento & Diversidade',
    whyAvoidCoringa: 'Foge da batida citação de "educação bancária" de Freire e traz um conceito cirúrgico para a destruição de saberes e identidades plurais.',
    concept: 'O epistemicídio é a destruição sistemática de formas de conhecimento, memórias e práticas socioculturais não hegemônicas (como saberes indígenas, quilombolas e periféricos) pelo etnocentrismo dominante.',
    howToApply: 'Ideal para temas sobre preservação de línguas indígenas, intolerância religiosa, patrimônio imaterial, diversidade curricular e valorização de povos tradicionais.',
    sampleSentence: 'Na esteira do conceito de epistemicídio formulado por Boaventura de Sousa Santos, a desvalorização desses costumes representa a aniquilação deliberada de saberes ancestrais, fragilizando a memória plural da nação.'
  },
  {
    id: 'habermas-agir-comunicativo',
    axis: 'Tecnologia & Sociedade Digital',
    title: 'Teoria do Agir Comunicativo & A Degradação da Esfera Pública',
    authorOrSource: 'Jürgen Habermas (Filósofo e sociólogo da Escola de Frankfurt)',
    category: 'Filosofia',
    distinctiveBadge: 'Filosofia Política & Democracia',
    whyAvoidCoringa: 'Substitui clichês sobre "fake news na internet" por uma análise estrutural de como o debate cívico foi colonizado pela lógica do lucro e do engajamento tóxico.',
    concept: 'Habermas defende que a democracia requer uma "ação comunicativa" sincera, na qual argumentos racionais buscam o consenso. Quando interesses econômicos mercadológicos colonizam a esfera pública, o debate degrada-se em manipulação e ruído estéril.',
    howToApply: 'Temas sobre polarização algorítmica, desinformação eleitoral, discurso de ódio nas redes, monopólio de big techs e manipulação da opinião pública.',
    sampleSentence: 'Ecoando as reflexões de Jürgen Habermas acerca da esfera pública, a proliferação desregulada de desinformação mercantiliza o diálogo democrático, interditando a formação de um consenso racional indispensável ao convívio cívico.'
  },
  {
    id: 'revolta-vacina-1904',
    axis: 'Saúde & Ciência',
    title: 'Revolta da Vacina (1904) & O Autoritarismo Sanitário',
    authorOrSource: 'Fato Histórico da Primeira República Brasileira',
    category: 'História',
    distinctiveBadge: 'Historiografia Brasileira & Saúde Coletiva',
    whyAvoidCoringa: 'Repertório histórico factual específico que comprova como ações de saúde pública sem diálogo educativo e sem respeito geram desconfiança popular.',
    concept: 'Em 1904, a obrigatoriedade da vacina contra a varíola, imposta com força policial e sem nenhuma campanha educativa prévia pelo governo Rodrigues Alves, gerou um levante popular armado no Rio de Janeiro motivado pelo medo e desinformação.',
    howToApply: 'Temas sobre hesitação vacinal, pandemias, comunicação pública em saúde, desinformação científica e importância de estratégias dialógicas comunitárias.',
    sampleSentence: 'Historicamente, a Revolta da Vacina de 1904 ilustra os efeitos danosos da imposição estatal destituída de esclarecimento dialógico; tal paralelo ressurge hodiernamente quando a carência de campanhas educativas sólidas alimenta o negacionismo sanitário.'
  },
  {
    id: 'aziz-absaber-vulnerabilidade',
    axis: 'Meio Ambiente & Sustentabilidade',
    title: 'O Planejamento Territorial & A Vulnerabilidade das Encostas',
    authorOrSource: 'Aziz Ab\'Sáber (Geógrafo, geomorfólogo e cientista brasileiro)',
    category: 'Geografia & Urbanismo',
    distinctiveBadge: 'Ciência Brasileira & Justiça Ambiental',
    whyAvoidCoringa: 'Desmonta a tese simplista de que enchentes e desabamentos são "culpa da chuva ou da natureza", comprovando que se trata de negligência fundiária estatal.',
    concept: 'Ab\'Sáber demonstrou que desastres em morros e várzeas são eventos sociais provocados pela omissão do poder público no planejamento urbano, que empurra as populações de baixa renda para zonas geologicamente instáveis e desprovidas de contenção.',
    howToApply: 'Temas sobre emergência climática, racismo ambiental, desastres hidrológicos, moradia em áreas de risco e ocupação desordenada de mananciais.',
    sampleSentence: 'Em conformidade com as teses do geógrafo Aziz Ab\'Sáber, as tragédias socioambientais decorrem menos do rigor climático e mais da omissão no ordenamento fundiário, a qual coage famílias desamparadas a ocupar encostas instáveis.'
  },
  {
    id: 'conceicao-evaristo-escrevivencia',
    axis: 'Cultura & Identidade',
    title: 'Escrevivência & A Memória Subalternizada',
    authorOrSource: 'Conceição Evaristo (Escritora e mestra em Literatura)',
    category: 'Literatura',
    distinctiveBadge: 'Literatura Afro-Brasileira Contemporânea',
    whyAvoidCoringa: 'Demonstra sensibilidade e contemporaneidade literária, valorizando as vivências silenciadas sem recorrer aos mesmos nomes do século XIX.',
    concept: 'A "escrevivência" é a escrita que nasce da experiência viva e coletiva dos corpos subalternizados — em especial a mulher negra. É uma literatura que rompe o silêncio histórico e resgata memórias de resistência que os registros oficiais apagaram.',
    howToApply: 'Temas sobre protagonismo feminino negro, literatura periférica, memória da escravidão, desigualdade de representação midiática e valorização da ancestralidade.',
    sampleSentence: 'Corroborando a perspectiva da escrevivência delineada por Conceição Evaristo, resgatar narrativas plurais configura um imperativo de reparação histórica contra o apagamento sistemático vivenciado por grupos subalternizados.'
  },
  {
    id: 'aluisio-azevedo-cortico',
    axis: 'Cidadania & Desigualdade',
    title: 'O Cortiço & A Degradação pelo Meio Hostil',
    authorOrSource: 'Aluísio Azevedo (Expoente do Naturalismo no Brasil)',
    category: 'Literatura',
    distinctiveBadge: 'Naturalismo Brasileiro & Questão Urbana',
    whyAvoidCoringa: 'Excelente conexão entre literatura canônica e problemas concretos de saneamento, aglomeração e falta de dignidade habitacional.',
    concept: 'Na obra naturalista de 1890, o ambiente insalubre e promíscuo do cortiço molda o comportamento e a precariedade dos moradores, enquanto o proprietário João Romão acumula capital explorando a miséria habitacional alheia sem qualquer pudor ético.',
    howToApply: 'Temas sobre déficit habitacional, favelização, saneamento básico, contaminação ambiental urbana e especulação imobiliária predatória.',
    sampleSentence: 'Na ficção de "O Cortiço", Aluísio Azevedo denuncia como a habitação insalubre desfigura a dignidade dos indivíduos; analogamente, o déficit habitacional hodierno confina milhões de brasileiros a condições que afrontam o princípio do bem-estar social.'
  },
  {
    id: 'rachel-carson-primavera',
    axis: 'Meio Ambiente & Sustentabilidade',
    title: 'Primavera Silenciosa & A Denúncia Agroquímica',
    authorOrSource: 'Rachel Carson (Bióloga marinha e conservacionista)',
    category: 'Ciência & Saúde',
    distinctiveBadge: 'Marco Histórico da Ecologia Global',
    whyAvoidCoringa: 'Traz repertório científico pioneiro que fundou o movimento ambientalista moderno, superando clichês superficiais sobre "cuidar do planeta".',
    concept: 'Carson denunciou os impactos devastadores do uso indiscriminado de pesticidas (DDT), revelando que substâncias químicas se bioacumulam nas cadeias alimentares, exterminam a biodiversidade de aves e polinizadores e causam doenças graves na população humana.',
    howToApply: 'Temas sobre pulverização de agrotóxicos no Brasil, contaminação de bacias hidrográficas, saúde do trabalhador rural, transgênicos e transição agroecológica.',
    sampleSentence: 'À luz da denúncia pioneira de Rachel Carson em "Primavera Silenciosa", a priorização cega do lucro sobre o equilíbrio bioecológico envenena silenciosamente os mananciais, demandando rigor fiscalizatório urgente do Estado.'
  },
  {
    id: 'marco-civil-internet',
    axis: 'Tecnologia & Sociedade Digital',
    title: 'Marco Civil da Internet (Lei 12.965/14) & LGPD (Lei 13.709/18)',
    authorOrSource: 'Legislação Brasileira de Vanguarda Digital',
    category: 'Legislação',
    distinctiveBadge: 'Direito Digital & Soberania Cidadã',
    whyAvoidCoringa: 'Muito mais preciso, maduro e direcionado para temas digitais do que citar vagamente a Constituição de 1988.',
    concept: 'O Marco Civil e a LGPD estabelecem que o uso da internet no Brasil tem como fundamentos o respeito à liberdade de expressão, a privacidade, a neutralidade da rede e a proteção dos dados pessoais contra abusos econômicos de corporações transnacionais.',
    howToApply: 'Temas sobre vazamento de dados, inteligência artificial, golpes cibernéticos, vício de dopamina algorítmico e responsabilidade civil de redes sociais.',
    sampleSentence: 'Consoante os princípios fixados pelo Marco Civil da Internet e pela LGPD, a inviolabilidade da privacidade é direito inalienável do cidadão; todavia, a leniência na regulação de monopólios cibernéticos desprotege os usuários na esfera virtual.'
  },
  {
    id: 'bota-abaixo-pereira-passos',
    axis: 'Cidadania & Desigualdade',
    title: 'A Reforma Pereira Passos (1902-1906 - "O Bota-Abaixo")',
    authorOrSource: 'História Urbana do Rio de Janeiro / Brasil República',
    category: 'História',
    distinctiveBadge: 'História Social & Segregação Urbana',
    whyAvoidCoringa: 'Explica a gênese histórica exata da favelização no Brasil, demonstrando projeto de texto histórico sólido.',
    concept: 'A reforma urbanística destruiu casarões e cortiços centrais para construir avenidas largas inspiradas em Paris ("Belle Époque"), expulsando sem indenização nem alternativas as camadas populares pobres, que foram obrigadas a subir os morros, originando as primeiras favelas.',
    howToApply: 'Temas sobre gentrificação, direito à cidade, elitismo cultural, expulsão de comunidades periféricas e transporte público excludente.',
    sampleSentence: 'Remontando à Reforma Pereira Passos do início do século XX, constata-se a histórica higienização do espaço urbano no país, cujas diretrizes elitistas continuam a segregar as classes desfavorecidas para longe dos serviços de ponta.'
  },
  {
    id: 'clarice-hora-da-estrela',
    axis: 'Cultura & Identidade',
    title: 'A Hora da Estrela (Macabéa & A Alienação Invisível)',
    authorOrSource: 'Clarice Lispector (Uma das maiores escritoras do século XX)',
    category: 'Literatura',
    distinctiveBadge: 'Modernismo & Filosofia da Existência',
    whyAvoidCoringa: 'Evita análises superficiais e conecta o tema à psicologia social e à indiferença das metrópoles comovendo a banca avaliadora.',
    concept: 'Macabéa, jovem migrante alagoana desprovida de nutrientes e instrução, vive no Rio de Janeiro sem sequer saber que é infeliz. Sua existência miserável passa invisível aos transeuntes da cidade grande, exposta à frieza e ao descarte da sociedade urbana consumista.',
    howToApply: 'Temas sobre migração interna, trabalho informal precarizado, solidão na juventude, subnutrição e invisibilidade burocrática de cidadãos sem certidão ou documentos.',
    sampleSentence: 'Na prosa reflexiva de "A Hora da Estrela", Clarice Lispector desvela a trágica invisibilidade da protagonista Macabéa, metáfora do contingente de cidadãos que transitam pelas metrópoles desprovidos de amparo e reconhecimento social.'
  },
  {
    id: 'byungchul-enxame',
    axis: 'Tecnologia & Sociedade Digital',
    title: 'No Enxame: Perspectivas do Digital & A Falta de Escuta',
    authorOrSource: 'Byung-Chul Han (Filósofo e ensaísta contemporâneo)',
    category: 'Filosofia',
    distinctiveBadge: 'Filosofia da Era Algorítmica',
    whyAvoidCoringa: 'Foge da citação massiva de "A Sociedade do Cansaço", trazendo a reflexão mais recente do autor focada no linchamento virtual e na quebra do respeito cívico.',
    concept: 'Han diferencia a multidão organizada de cidadãos do "enxame digital": indivíduos isolados em suas telas que se juntam apenas para ondas passageiras de indignação e cancelamento, sem compaixão mútua, sem diálogo construtivo e sem capacidade de transformação política duradoura.',
    howToApply: 'Temas sobre cyberbullying, linchamentos virtuais, cultura do cancelamento, bolhas ideológicas, perda da empatia e tribalismo digital.',
    sampleSentence: 'Conforme diagnostica o filósofo Byung-Chul Han em "No Enxame", a hiperconexão virtual fomenta tempestades passageiras de fúria coletiva, todavia esvazia a capacidade comunitária de exercer uma escuta empática e deliberativa.'
  },
  {
    id: 'bell-hooks-transgredir',
    axis: 'Educação & Juventude',
    title: 'Ensinando a Transgredir: A Educação como Prática de Liberdade',
    authorOrSource: 'bell hooks (Autora, teórica e educadora norte-americana)',
    category: 'Filosofia',
    distinctiveBadge: 'Pedagogia Crítica & Empoderamento Humanista',
    whyAvoidCoringa: 'Oferece uma alternativa brilhante e revigorante para não repetir incessantemente Paulo Freire, abordando afetividade, antirracismo e pensamento crítico na escola.',
    concept: 'hooks propõe que educar não é domesticar para o mercado de trabalho, mas provocar a transgressão de barreiras de raça, classe e gênero, tornando a sala de aula um ambiente acolhedor, apaixonado e promotor de pensamento autônomo.',
    howToApply: 'Temas sobre inclusão escolar, formação cidadã de jovens, enfrentamento ao bullying e discriminação nas escolas e valorização da diversidade no ambiente pedagógico.',
    sampleSentence: 'Em consonância com as premissas de bell hooks em "Ensinando a Transgredir", a formação pedagógica deve constituir uma prática libertadora, capaz de desarmar preconceitos arraigados e conferir protagonismo a todos os educandos.'
  },
  {
    id: 'krenak-fim-mundo',
    axis: 'Meio Ambiente & Sustentabilidade',
    title: 'Ideias para Adiar o Fim do Mundo',
    authorOrSource: 'Ailton Krenak (Líder indígena, ambientalista e imortal da ABL)',
    category: 'Filosofia',
    distinctiveBadge: 'Pensamento Indígena & Consciência Planetária',
    whyAvoidCoringa: 'Repertório legítimo e altamente valorizado pelos corretores do ENEM, trazendo epistemologias dos povos originários para a redação.',
    concept: 'Krenak alerta que o modelo hegemônico ocidental desumanizou a natureza ao tratá-la como mercadoria extrativa inerte, separando o ser humano do ecossistema e conduzindo a civilização a um colapso ecológico anunciado.',
    howToApply: 'Temas sobre preservação de biomas brasileiros (Cerrado, Amazônia, Pantanal), demarcação de terras indígenas, mercantilização de recursos hídricos e crise climática global.',
    sampleSentence: 'Conforme pondera o pensador indígena Ailton Krenak, o afastamento predatório entre a humanidade e a biosfera alimenta uma lógica extrativista suicida, urgindo a adoção de paradigmas que reconheçam a natureza como sujeito de direitos.'
  }
];

export const REDACAO_COMPETENCIAS: RedacaoCompetence[] = [
  {
    number: 1,
    name: 'Domínio da Norma Culta da Língua Escrita',
    summary: 'Avalia a correção gramatical, pontuação, acentuação, concordância, regência, concordância verbal/nominal e escolha precisa do vocabulário formal.',
    howToGet200: [
      'Evite marcas de oralidade, gírias e abreviações da internet.',
      'Varie a estrutura sintática com orações subordinadas bem pontuadas.',
      'Cuidado com a crase: revise antes de substantivos femininos regidos pela preposição "a".',
      'Paragrafação uniforme: mantenha 4 parágrafos bem delimitados visualmente.'
    ],
    fatalMistakes: [
      'Uso da primeira pessoa do singular ("eu acho", "no meu ponto de vista"). Sempre use a 3ª pessoa impessoal.',
      'Vírgula separando sujeito do predicado.',
      'Frases incompletas (truncamento de períodos) ou períodos longos demais sem pontuação.'
    ]
  },
  {
    number: 2,
    name: 'Compreensão do Tema e Aplicação de Repertório Produtivo',
    summary: 'Avalia se você compreendeu a frase temática por inteiro (sem tangenciamento) e se utilizou repertório sociocultural legítimo, pertinente e produtivo.',
    howToGet200: [
      'Retome as palavras-chave do tema já no primeiro parágrafo de introdução.',
      'FUJA DO REPERTÓRIO CORINGA BATIDO: prefira pensadores específicos (Milton Santos, Achille Mbembe, Lélia Gonzalez, Habermas) ou literatura nacional (Carolina Maria de Jesus, Graciliano Ramos).',
      'Torne o repertório PRODUTIVO: não basta apenas citar o pensador; explique explicitamente como o conceito teórico se conecta com a causa concreta do problema no Brasil!'
    ],
    fatalMistakes: [
      'Tangenciamento temático: falar apenas de um termo genérico e ignorar o foco específico (ex: falar de tecnologia em geral quando o tema era "manipulação do comportamento do usuário pelo controle de dados").',
      'Cópia de trechos dos textos motivadores (zera as linhas ou reduz drasticamente a nota).',
      'Repertório sem vínculo argumentativo ("jogado" no texto sem conexão com a tese).'
    ]
  },
  {
    number: 3,
    name: 'Seleção, Relação e Organização de Informações e Argumentos (Projeto de Texto)',
    summary: 'Avalia a consistência do seu ponto de vista (tese), a coerência entre a introdução e os desenvolvimentos, e a capacidade de persuasão lógica.',
    howToGet200: [
      'Apresente sua TESE explícita com dois direcionamentos claros logo na introdução (ex: Causa A e Causa B).',
      'No D1, aprofunde a Causa A com tópico frasal, fundamentação teórica e consequência lesiva.',
      'No D2, aprofunde a Causa B mantendo a coerência e progressão temática.',
      'Demonstre autoria e senso crítico reflexivo (não apenas fatos descritivos, mas sua opinião analítica).'
    ],
    fatalMistakes: [
      'Contradição entre argumentos no D1 e D2.',
      'Apresentar uma tese na introdução e depois falar de assuntos totalmente diferentes no desenvolvimento.',
      'Texto puramente expositivo (ficar apenas contando história sem defender uma tese).'
    ]
  },
  {
    number: 4,
    name: 'Mecanismos Linguísticos para Construção da Argumentação (Coesão Textual)',
    summary: 'Avalia a riqueza e diversidade de conectivos interparágrafos (entre os parágrafos) e intraparágrafos (dentro dos períodos), sem repetições viciosas.',
    howToGet200: [
      'DIVERSIFIQUE OS CONECTIVOS: evite os batidos "Ademais" e "Portanto". Use "Não bastasse esse revés,", "Concomitantemente,", "Diante desse panorama excludente,", "Malgrado".',
      'Obrigatório: use conectivo interparágrafo no início do D2 e no início da Conclusão.',
      'Dentro de cada parágrafo, utilize ao menos 2 a 3 operadores intraparágrafos variados (causa, consequência, conformidade e ressalva).',
      'Varie os pronomes e sinônimos para não repetir a mesma palavra várias vezes seguidas.'
    ],
    fatalMistakes: [
      'Iniciar D2 ou Conclusão sem conectivo interparágrafo (perda imediata da nota 200).',
      'Repetição viciosa da mesma conjunção (ex: usar "onde" para situações que não são lugares físicos, ou repetir "além disso" várias vezes).',
      'Uso inadequado de conectivos de sentido contrário (ex: usar "contudo" quando a ideia era de adição).'
    ]
  },
  {
    number: 5,
    name: 'Elaboração da Proposta de Intervenção para o Problema Abordado',
    summary: 'Avalia a presença obrigatória dos 5 elementos fundamentais na solução proposta e o respeito irrestrito aos Direitos Humanos.',
    howToGet200: [
      'Garante 200 pontos quem apresentar os 5 elementos completos: AGENTE + AÇÃO + MEIO/MODO + EFEITO + DETALHAMENTO.',
      'Identifique o Agente com autoridade (ex: "Ministério da Educação", "Ministério dos Direitos Humanos", "Secretarias Estaduais").',
      'Detalhe ao menos um elemento com uma oração explicativa ou aposto explicativo.',
      'Ligue a proposta à tese discutida no corpo do texto.'
    ],
    fatalMistakes: [
      'Violação dos Direitos Humanos (ex: propor violência física, tortura ou censura estatal) - zera a competência 5!',
      'Proposta genérica sem meio/modo ou sem detalhamento (perde de 40 a 80 pontos).',
      'Usar verbos vazios sem ação prática (ex: apenas "é preciso que as pessoas se conscientizem" sem explicar como nem quem promove).'
    ]
  }
];

export const REDACAO_INTERVENTION_ELEMENTS: RedacaoInterventionElement[] = [
  {
    id: 'agente',
    title: '1. Agente (Quem executa?)',
    question: 'Quem é a entidade ou órgão responsável por liderar e implementar a medida?',
    examples: [
      'Ministério da Educação (MEC)',
      'Ministério dos Direitos Humanos e da Cidadania',
      'Poder Legislativo em parceria com o Poder Executivo',
      'Secretarias Estaduais de Saúde e Assistência Social',
      'Ministério do Meio Ambiente e Mudança do Clima'
    ],
    tips: 'Evite agentes vagos como "o governo" isolado ou "a gente". Especifique o ministério ou setor competente.'
  },
  {
    id: 'acao',
    title: '2. Ação (O que deve ser feito?)',
    question: 'Qual é a ação concreta, prática e viável a ser realizada?',
    examples: [
      'promover oficinas educativas e círculos de diálogo comunitário',
      'ampliar a fiscalização rigorosa e a aplicação de sanções administrativas',
      'reformular as diretrizes curriculares para incluir letramento digital crítico',
      'destinar recursos orçamentários específicos para contratação de equipes multidisciplinares'
    ],
    tips: 'Use verbos de ação no infinitivo ou futuro. Nunca proponha apenas "deve-se pensar a respeito".'
  },
  {
    id: 'meio',
    title: '3. Meio / Modo (Como será feito?)',
    question: 'Por qual instrumento, estratégia ou canal a ação será concretizada?',
    examples: [
      'por intermédio de parcerias público-privadas com institutos de pesquisa independentes',
      'mediante a criação de plataformas digitais acessíveis com suporte anônimo',
      'por meio de campanhas publicitárias informativas veiculadas nos horários nobres de mídia',
      'através de audiências públicas itinerantes nas periferias'
    ],
    tips: 'Inicie com conectivos clássicos de meio: "por intermédio de...", "mediante...", "através de...".'
  },
  {
    id: 'efeito',
    title: '4. Efeito / Finalidade (Para que fim?)',
    question: 'Qual é o impacto positivo pretendido e o objetivo final almejado na sociedade?',
    examples: [
      'a fim de assegurar a integridade e a plena dignidade das populações marginalizadas',
      'com o fito de desconstruir preconceitos arraigados e promover a justiça social',
      'para que a garantia constitucional deixe de ser uma abstração e alcance a vida material de todos',
      'com vistas a mitigar os impactos nocivos da exclusão e do estigma histórico'
    ],
    tips: 'Inicie com expressões de finalidade: "a fim de...", "com o fito de...", "com o intuito de...".'
  },
  {
    id: 'detalhamento',
    title: '5. Detalhamento (Explicação adicional de um elemento)',
    question: 'Qual informação extra, exemplo, função ou justificativa enriquece um dos elementos anteriores?',
    examples: [
      'órgão responsável pela formulação das diretrizes educacionais em âmbito federal (detalhando o Agente)',
      'tais como psicólogos, assistentes sociais e mediadores comunitários (detalhando a Ação)',
      'que deverão ser disponibilizados tanto em aplicativos leves para smartphones quanto em terminais físicos comunitários (detalhando o Meio)'
    ],
    tips: 'O detalhamento é o elemento que mais faz alunos perderem pontos por esquecimento! Adicione uma frase entre vírgulas ou com travessão explicando melhor quem é o órgão ou como o meio funcionará na prática.'
  }
];

export const REDACAO_CONNECTIVES: RedacaoConnectiveGroup[] = [
  {
    category: 'Abertura do D1 (Causa Primária)',
    description: 'Apresenta a causa estrutural principal com elegância, sem recorrer aos repetitivos "Em primeira análise" ou "A princípio".',
    whyAvoidCoringa: 'Mais de 80% dos candidatos usam "Em primeira análise". Operadores analíticos sofisticados chamam a atenção positiva do avaliador logo no primeiro período do desenvolvimento.',
    connectives: [
      'Em plano primordial, faz-se mister analisar...',
      'De plano, sobressai a raiz estrutural de...',
      'Sob esse prisma analítico, emerge como fulcro do entrave...',
      'Cumpre apontar, prioritariamente, o papel deletério de...',
      'Partindo dessa premissa, revela-se premente examinar...',
      'Liminarmente, cabe evidenciar a omissão no tocante a...'
    ],
    sampleUsage: 'Em plano primordial, faz-se mister analisar a negligência do poder público quanto à fiscalização de tais diretrizes nas periferias.'
  },
  {
    category: 'Início do D2 (Transição Interparágrafo Obrigatória)',
    description: 'Conecta o segundo parágrafo de desenvolvimento ao anterior somando criticidade, sem recorrer aos manjadíssimos "Ademais" ou "Além disso".',
    whyAvoidCoringa: '"Ademais" é o conectivo mais batido do ENEM. O Inep valoriza operadores que expressam continuidade temática e gravidade com vocabulário rico.',
    connectives: [
      'Não bastasse esse revés, impende acrescentar que...',
      'Em paralelo a esse cenário, desponta...',
      'Concomitantemente, constata-se a gravidade de...',
      'Em sintonia com esse obstáculo, sobressai outrossim...',
      'Para além dessa barreira, defronta-se igualmente com...',
      'Corroborando essa conjuntura adversa, cumpre sublinhar...',
      'Sob outra vertente fulcral, cabe elucidar que...'
    ],
    sampleUsage: 'Não bastasse esse revés, impende acrescentar que o estigma cultural arraigado na coletividade aprofunda a exclusão dessa minoria.'
  },
  {
    category: 'Abertura da Conclusão / Proposta',
    description: 'Introduz a Proposta de Intervenção conectando a síntese crítica ao dever de ação, sem se limitar ao seco e repetido "Portanto".',
    whyAvoidCoringa: 'Iniciar a conclusão com apenas "Portanto," denota repertório vocabular limitado. Construções oracionais mostram maturidade discursiva.',
    connectives: [
      'Diante desse panorama excludente, torna-se imperioso intervir...',
      'Infere-se, desse modo, a premência de mitigar tal revés...',
      'Torna-se inadiável, à vista dos entraves expostos, estruturar...',
      'Evidencia-se, sob tal ótica, a urgência de sanar essa fratura...',
      'Em face dos fatores elucidados, urge consolidar medidas que...',
      'Depreende-se dessa realidade, desse modo, a necessidade de...'
    ],
    sampleUsage: 'Diante desse panorama excludente, torna-se imperioso que o Ministério dos Direitos Humanos estabeleça um plano emergencial...'
  },
  {
    category: 'Operadores de Legitimação de Repertório',
    description: 'Articula pensadores, obras literárias e fatos históricos de forma orgânica, superando o batido "Segundo fulano" ou "De acordo com o filósofo".',
    whyAvoidCoringa: 'O corretor penaliza repertório que soa "jogado" sem ligação textual. Esses operadores amarram o conceito filosófico ou literário à discussão.',
    connectives: [
      'Sob a lente analítica de [Autor],...',
      'Em estrita consonância com o diagnóstico traçado por [Autor],...',
      'Ecoando a denúncia perpetrada na obra [Título],...',
      'À luz da reflexão formulada por [Autor] em [Obra],...',
      'Na esteira do pensamento cunhado por [Autor],...',
      'Conforme elucida a advertência histórica de [Fato],...'
    ],
    sampleUsage: 'Sob a lente analítica de Milton Santos, a cidadania no país manifesta-se de forma mutilada perante a segregação espacial.'
  },
  {
    category: 'Contraste, Tensão & Ruptura Dialética',
    description: 'Contrapõe a promessa legal ou a teoria filosófica à dura realidade prática, substituindo conjunções simplórias como "Mas" ou "Porém".',
    whyAvoidCoringa: 'Construir o contraste entre lei e realidade é o coração da argumentação nota 1000. Operadores concessivos ricos pontuam alto na C4.',
    connectives: [
      'Malgrado os avanços normativos pontuais, o cenário prático...',
      'Em flagrante dissonância com tal preceito, observa-se que...',
      'Contrapõe-se a essa idealização, no entanto, a persistência de...',
      'Conquanto haja previsões jurídicas expressas, o cotidiano desvela...',
      'Todavia, em descompasso com as diretrizes teóricas, constata-se...',
      'Nada obstante, a vivência das populações vulneráveis evidencia...'
    ],
    sampleUsage: 'Malgrado os avanços normativos expressos, o cotidiano das periferias desvela um abismo entre o texto legal e a vida material.'
  },
  {
    category: 'Causa & Fomento Estrutural Intraparágrafo',
    description: 'Explica a causa motora de um problema no meio do período, evitando repetições enfadonhas de "pois" ou "já que".',
    whyAvoidCoringa: 'Dá densidade acadêmica à argumentação, demonstrando domínio das conjunções subordinativas causais formais.',
    connectives: [
      'haja vista a inércia sistêmica em...',
      'porquanto subsiste um arcabouço cultural de...',
      'na medida em que se perpetua a invisibilidade de...',
      'dado o abismo histórico existente entre o discurso e a prática,',
      'em virtude da desarticulação crônica entre os órgãos governamentais,',
      'visto que a mercantilização desenfreada obstaculiza...'
    ],
    sampleUsage: '...quadro que se agrava continuamente, haja vista a inércia dos órgãos fiscalizatórios em coibir a degradação socioambiental.'
  },
  {
    category: 'Consequência, Desfecho & Gravidade',
    description: 'Finaliza o raciocínio explicitando o dano social gerado pelo entrave, substituindo o simples "assim" ou "consequentemente".',
    whyAvoidCoringa: 'Amarra a argumentação comprovando o impacto humano perverso do problema, requisito fundamental para a nota máxima na Competência 3.',
    connectives: [
      'o que deflagra um quadro alarmante de desamparo para...',
      'culminando, desse modo, na marginalização sistemática de...',
      'tendo por desfecho a acentuação do estigma sobre...',
      'o que redunda na inoperância das políticas protetivas voltadas a...',
      'gerando, como efeito colateral funesto, a exclusão de...',
      'reverberando, por conseguinte, na perpetuação da vulnerabilidade social.'
    ],
    sampleUsage: '...o que deflagra um quadro alarmante de desamparo para milhares de trabalhadores empurrados para a informalidade precária.'
  },
  {
    category: 'Fechamento Crítico do Parágrafo (D1 e D2)',
    description: 'Arremata a reflexão no final do desenvolvimento, reforçando a tese antes de saltar para o próximo parágrafo.',
    whyAvoidCoringa: 'Parágrafos sem desfecho crítico parecem inacabados para a banca examinadora. Esses operadores garantem circularidade textual.',
    connectives: [
      'Desse modo, torna-se patente a falha institucional em...',
      'Resta evidente, por conseguinte, a necessidade de desmantelar...',
      'Comprova-se, portanto, que a problemática decorre de...',
      'Assim sendo, a persistência de tal cenário afronta...',
      'Eis por que a omissão estatal revela-se inadmissível perante...'
    ],
    sampleUsage: 'Desse modo, torna-se patente a falha institucional em salvaguardar a integridade desses cidadãos perante a negligência pública.'
  }
];

export const REDACAO_THEMES: RedacaoThemeGuide[] = [
  {
    id: 'tema-neurodivergentes',
    theme: 'Desafios para a inclusão de pessoas neurodivergentes e com deficiência no mercado de trabalho brasileiro',
    axis: 'Cidadania & Trabalho',
    context: 'Apesar da Lei de Cotas (Lei 8.213/91) e do Estatuto da Pessoa com Deficiência, barreiras atitudinais, capacitismo velado e ausência de acessibilidade restringem a autonomia socioeconômica desse público.',
    suggestedThesis: 'A exclusão de pessoas neurodivergentes decorre tanto da ineficácia na fiscalização das cotas empresariais quanto da persistência do estigma capacitista na sociedade.',
    recommendedRepertoires: [
      'Milton Santos ("O Espaço do Cidadão" - a cidadania mutilada de quem não encontra acessibilidade no território)',
      'Graciliano Ramos ("Vidas Secas" - o silenciamento e a exclusão pela falta de oportunidade e preconceito institucional)',
      'Lélia Gonzalez (o silenciamento estrutural e a barreira invisível imposta a grupos não normativos)'
    ],
    sampleIntervention: {
      agente: 'Ministério do Trabalho e Emprego (MTE), em cooperação com o Ministério dos Direitos Humanos',
      acao: 'intensificar auditorias fiscais nas médias e grandes empresas e conceder incentivos tributários a corporações com programas de tutoria neuroinclusiva',
      meio: 'por intermédio da criação de uma plataforma de monitoramento digital acessível com cruzamento de dados previdenciários',
      efeito: 'a fim de assegurar a igualdade de oportunidades e erradicar o capacitismo estrutural no ambiente corporativo',
      detalhamento: 'entidade governamental encarregada de zelar pelo cumprimento das leis trabalhistas em território brasileiro'
    }
  },
  {
    id: 'tema-saude-mental-jovens',
    theme: 'Os impactos da hiperconexão digital e da cultura do algoritmo na saúde mental dos jovens',
    axis: 'Tecnologia & Saúde Mental',
    context: 'A exposição contínua a notificações, feed com rolagem infinita e comparação social artificial tem gerado picos de ansiedade, depressão e distorções de autoimagem na juventude.',
    suggestedThesis: 'O sofrimento psíquico juvenil é agravado pela lógica mercadológica dos algoritmos de engajamento e pela carência de letramento socioemocional nas escolas.',
    recommendedRepertoires: [
      'Byung-Chul Han ("No Enxame" - a hiperconexão que produz linchamentos, ruído e esvaziamento da escuta empática)',
      'Jürgen Habermas ("A Degradação da Esfera Pública" - a colonização da comunicação por interesses mercadológicos predatórios)',
      'Marco Civil da Internet e LGPD (a autodeterminação informativa e a proteção de dados da juventude contra abusos corporativos)'
    ],
    sampleIntervention: {
      agente: 'Ministério da Educação (MEC), em parceria com a Secretaria de Comunicação Social da Presidência',
      acao: 'incorporar a disciplina de Letramento Digital e Saúde Mental à Base Nacional Comum Curricular (BNCC)',
      meio: 'mediante a realização de oficinas dialógicas quinzenais lideradas por psicólogos e educadores convidados',
      efeito: 'com o objetivo de capacitar os estudantes para um uso crítico, seguro e equilibrado das tecnologias digitais',
      detalhamento: 'órgão máximo responsável pelas diretrizes pedagógicas da educação básica nacional'
    }
  },
  {
    id: 'tema-inseguranca-alimentar',
    theme: 'Caminhos para combater a insegurança alimentar e o desperdício de alimentos no Brasil',
    axis: 'Alimentação & Direitos Humanos',
    context: 'O paradoxo brasileiro: um dos maiores produtores e exportadores agrícolas do mundo ainda convive com milhões de cidadãos em situação de fome e vulnerabilidade nutricional.',
    suggestedThesis: 'A fome no Brasil perpetua-se pela má distribuição de renda e pela ausência de políticas logísticas eficazes de combate ao desperdício na cadeia produtiva.',
    recommendedRepertoires: [
      'Carolina Maria de Jesus ("Quarto de Despejo" - o drama real da fome como ferramenta de exclusão e silenciamento periférico)',
      'Achille Mbembe ("Necropolítica" - a inércia do Estado em assistir comunidades empobrecidas como escolha de deixar perecer)',
      'Milton Santos ("O Espaço do Cidadão" - o paradoxo de um celeiro agrícola que não alimenta seus próprios cidadãos no território)'
    ],
    sampleIntervention: {
      agente: 'Ministério do Desenvolvimento e Assistência Social, Família e Combate à Fome (MDS)',
      acao: 'instituir a Rede Nacional de Bancos de Alimentos Comunitários com incentivos a feiras e supermercados que doarem excedentes próprios para consumo',
      meio: 'por meio de isenções fiscais escalonadas e logística reversa articulada com cooperativas locais de agricultura familiar',
      efeito: 'a fim de erradicar a fome nas periferias e promover a sustentabilidade alimentar justa',
      detalhamento: 'mecanismo fiscal que premia estabelecimentos comerciais que reduzem o descarte indevido de alimentos'
    }
  },
  {
    id: 'tema-emergencia-climatica-periferias',
    theme: 'Justiça climática e os impactos das enchentes e secas sobre as populações periféricas no Brasil',
    axis: 'Meio Ambiente & Sustentabilidade',
    context: 'Os eventos climáticos extremos atingem de forma desproporcional as populações periféricas e ribeirinhas que habitam encostas, várzeas e territórios sem infraestrutura de drenagem.',
    suggestedThesis: 'O sofrimento das comunidades vulneráveis perante os eventos climáticos decorre da ausência de planejamento urbano preventivo e da negligência socioambiental histórica do poder público.',
    recommendedRepertoires: [
      'Aziz Ab\'Sáber (as tragédias nas encostas e várzeas decorrem do descaso fundiário, não da fatalidade da natureza)',
      'Ailton Krenak ("Ideias para Adiar o Fim do Mundo" - a mercantilização da natureza e o colapso socioambiental)',
      'Reforma Pereira Passos / Bota-Abaixo (a segregação histórica que empurrou as famílias pobres para morros e áreas de risco geológico)'
    ],
    sampleIntervention: {
      agente: 'Ministério das Cidades, em articulação com o Ministério do Meio Ambiente e Defesa Civil Nacional',
      acao: 'executar um plano emergencial de obras estruturais de macrodrenagem e contenção de encostas nas favelas e periferias',
      meio: 'mediante repasse direto de verbas do Fundo Nacional sobre Mudança do Clima e mapeamento geológico participativo',
      efeito: 'com vistas a resguardar vidas, garantir moradia digna e concretizar a justiça climática para populações vulnerabilizadas',
      detalhamento: 'departamento federal incumbido de articular políticas de habitação, mobilidade e saneamento básico no país'
    }
  }
];

