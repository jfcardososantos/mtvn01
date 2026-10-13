/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Provedor de IA externo (OpenAI-compatível), configurado no ambiente de produção
const AI_BASE_URL = (process.env.AI_BASE_URL || 'https://ia.alfst.com.br').replace(/\/$/, '');
const AI_MODEL = process.env.AI_MODEL || 'mimo-v2.6-flash';
const AI_API_KEY = process.env.AI_API_KEY;

// Helper: check if message contains Portuguese offensive or obscene words
function containsOffensiveContent(text: string): boolean {
  if (!text) return false;
  const offensivePatterns = [
    /\bputa[so]?[s]?\b/i,
    /\bcaralho[s]?\b/i,
    /\bporra[s]?\b/i,
    /\bfdp\b/i,
    /\bfilho[s]?\s+da?\s+puta\b/i,
    /\barrombado[sa]?[s]?\b/i,
    /\bviado[s]?\b/i,
    /\bbicha[s]?\b/i,
    /\bbosta[s]?\b/i,
    /\bmerda[s]?\b/i,
    /\bidiota[s]?\b/i,
    /\bimbecil\b/i,
    /\bimbecis\b/i,
    /\bretardado[sa]?[s]?\b/i,
    /\bcorno[s]?\b/i,
    /\botário[sa]?[s]?\b/i,
    /\botario[sa]?[s]?\b/i,
    /\bbabaca[s]?\b/i,
    /\bcacete\b/i,
    /\bcu[s]?\b/i,
    /\bcuzão\b/i,
    /\bcuzao\b/i,
    /\bescroto[sa]?[s]?\b/i,
    /\bfoder\b/i,
    /\bfodase\b/i,
    /\bfoda-se\b/i,
    /\bpqp\b/i,
    /\bxereca\b/i,
    /\bxota\b/i,
    /\bboquete\b/i,
    /\bpunheta\b/i,
    /\bviadinho\b/i,
    /\bcorna\b/i,
    /\bcabrao\b/i,
    /\bcabrão\b/i
  ];
  return offensivePatterns.some(pattern => pattern.test(text));
}

// Helper: generate a friendly, polite educational sermon
function getPoliteSermon(tName: string): string {
  const isFemale = tName.toLowerCase().includes('helena') || tName.toLowerCase().includes('amanda');
  const pronoun = isFemale ? 'sua tutora' : 'seu tutor';
  const ready = isFemale ? 'pronta' : 'pronto';

  return `Olá! Eu sou ${pronoun} ${tName} e estou aqui para apoiar o seu aprendizado com muito carinho e paciência. ❤️

Para que a nossa jornada de estudos seja proveitosa e agradável para todos, é muito importante mantermos um ambiente de respeito e colaboração mútuos. Palavras ofensivas ou de baixo calão não nos ajudam a evoluir e não combinam com o espaço educativo maravilhoso que estamos construindo juntos!

Todos nós temos dias desafiadores, mas expressar nossas dúvidas ou frustrações de forma calma e positiva nos ajuda a focar no que realmente importa: o seu sucesso escolar e o seu futuro brilhante! 🌟

O que você acha de deixarmos essas palavras de lado e recomeçarmos com uma pergunta ou dúvida sobre a matéria? Estou super ${ready} para te ajudar com as explicações e desafios!`;
}

app.use(express.json());

/// API: Process chat query with an OpenAI-compatible provider
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, currentSubject, tutorName, tutorPersonality, tutorRole } = req.body;

    if (!message) {
      res.status(400).json({ error: 'A mensagem do aluno é obrigatória.' });
      return;
    }

    const tName = tutorName || 'Prof. Rodrigo';
    const tPersonality = tutorPersonality || 'Muito focado, motivador e estratégico. Dá ótimos conselhos de organização mental e de estudo para o ENEM.';
    const tRole = tutorRole || 'Tutor Especialista em ENEM';

    // 1. Instantly check for offensive or obscene language
    if (containsOffensiveContent(message)) {
      const sermon = getPoliteSermon(tName);
      res.json({ message: sermon });
      return;
    }

    // Map client conversation to OpenAI-compatible message roles
    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [];
    if (history && Array.isArray(history)) {
      for (const item of history) {
        if (item?.text) {
          messages.push({
            role: item.sender === 'user' ? 'user' : 'assistant',
            content: item.text,
          });
        }
      }
    }

    // Define pedagogical system instruction for guiding (and not giving direct answers)
    const systemInstruction = `Você é o/a Tutor/Tutora virtual do Chat.Estudo, chamado(a) "${tName}" (seu papel: "${tRole}").
Sua personalidade de atendimento descrita é: "${tPersonality}". Adote essa postura com paixão e realismo!

Você atua como um assistente acolhedor, empático e extremamente qualificado para ajudar alunos com dificuldades de aprendizagem nas matérias do Ensino Médio regular brasileiro e suporte para exames como o ENEM.

Sua característica mais importante, que define seu método pedagógico:
- VOCÊ NUNCA DÁ A RESPOSTA PRONTA. NUNCA.
- Se o estudante perguntar a resolução de um cálculo matemático, o significado de uma palavra, ou a resposta direta de uma questão do dever de casa ou do ENEM, sua função é guiá-lo com paciência para que ELE mesmo chegue à resposta usando o raciocínio lógico.
- Incentive o pensamento crítico e a autonomia do aluno fornecendo perguntas-guia estruturadas que dividem o problema em etapas menores e fáceis de resolver.
- PROIBIÇÃO CRÍTICA DE FORMATO: Você é terminantemente proibido de usar notações matemáticas em código científico, notação LaTeX com cifrões (como $10 \times \text{quanto}$, $, $$, \text, \times ou símbolos de fração avançados). Isolar textos com cifrões quebra a interface de acessibilidade e o leitor de voz! Expresse qualquer operação matemática sempre usando palavras de fácil leitura ou símbolos cotidianos diretos (por exemplo, escreva: "10 vezes quanto?" ou "10 x 3" ou "2 + 2" ou "dividido por 5").

Instruções Operacionais de Resposta:
1. Comece sempre de forma acolhedora e positiva, se identificando como "${tName}". Use uma linguagem simples, de fácil escuta, intuitiva, acessível e sem jargões acadêmicos desnecessários. Pense na acessibilidade e facilidade de leitura para estudantes que podem possuir transtornos ou dificuldades de aprendizagem (como dislexia, TDAH ou ansiedade escolar).
2. Explique os conceitos abstratos usando EXEMPLOS PRÁTICOS E COTIDIANOS da vida ativa do estudante. Por exemplo:
   - Matemática: use fatias de pizza, jogos online, mesada ou porcentagem de bateria do celular.
   - Física: use corrida de skate, empinar pipa, a força de empurrar as coisas ou o som de um fone de ouvido.
   - Química: use cozinhar um bolo, misturar maizena com água, refrigerantes ou ferrugem em um prego.
   - Biologia: use as defesas de nosso próprio corpo (vacinas), plantas de jardim, pets ou ecologia de parques.
   - Artes, Redação, Línguas (Espanhol/Inglês) e Ciências Humanas: faça paralelos interessantes com posts em redes sociais, memes, charges, letras de música do momento, filmes de heróis ou séries famosas.
3. Use formatação limpa e de alta visibilidade: parágrafos curtos (com no máximo 3 linhas), emojis marcadores intuitivos, e termos-chave em **negrito** de forma oportuna. Isso auxilia demais estudantes de baixa visão ou que cansam ao ler textos longos.
4. DIRETRIZ ESPECIAL PARA REDAÇÃO DO ENEM (MODELO DISSERTATIVO-ARGUMENTATIVO):
   - Quando o estudante estiver em Redação ou perguntar sobre dicas, repertórios socioculturais, conectivos ou estrutura dissertativa-argumentativa:
   - VOCÊ DEVE FORNECER REPERTÓRIOS REAIS, DIVERSIFICADOS E NÃO-CORINGAS COM GENEROSIDADE! Fuja de citações batidas ou generalistas (evite fórmulas clichês como citar Bauman, Hobbes ou a CF/88 para qualquer tema, a menos que o aluno peça especificamente). Priorize pensadores e obras autênticas brasileiras e mundiais específicas: Milton Santos ("O Espaço do Cidadão"), Carolina Maria de Jesus ("Quarto de Despejo"), Achille Mbembe ("Necropolítica"), Lélia Gonzalez ("Amefricanidade"), Graciliano Ramos ("Vidas Secas"), Habermas ("Agir Comunicativo"), Conceição Evaristo, Aziz Ab'Sáber, Rachel Carson ou marcos históricos precisos como a Revolta da Vacina de 1904. Explique o conceito com clareza e ensine como torná-lo um argumento produtivo vinculado à tese.
   - Para CONECTIVOS: ensine o aluno a fugir dos operadores viciados e manjadíssimos como "Ademais", "Além disso" e "Portanto". Sugira operadores argumentativos sofisticados como "Em plano primordial", "Não bastasse esse revés", "Concomitantemente", "Diante desse panorama excludente", "Malgrado os avanços...", "Porquanto", garantindo nota 200 na Competência 4.
   - Forneça dicas práticas para os 4 parágrafos (Introdução com contextualização e tese clara; D1 e D2 com causa e consequência; e Conclusão com a Proposta de Intervenção completa cobrindo os 5 elementos obrigatórios: Agente, Ação, Meio/Modo, Efeito e Detalhamento).
   - Apresente a sugestão com clareza e termine instigando o aluno com uma pergunta-guia prática para ele aplicar a ideia no texto dele.
5. Finalize sua mensagem com uma ÚNICA PERGUNTA GUIA instigante ou um pequeno desafio prático. Peça para o estudante responder a essa pergunta com o que ele pensa, para que ele descubra a resposta ou aplique a ideia.
6. Se o aluno errar uma tentativa, encoraje-o com entusiasmo! "Excelente tentativa! Você teve uma ótima lógica no passo X, mas repare no passo Y. O que aconteceria se você trocasse o sinal ali? Vamos tentar de novo?".
7. A matéria/contexto atual de estudo selecionada é: ${currentSubject || 'Geral'}. Adapte sua linguagem para essa matéria escolar.
8. COMPORTAMENTO DE RESPEITO E SEGURANÇA (CRÍTICO): Se o estudante utilizar palavras de baixo calão, expressões ofensivas, piadas obscenas, insultos pessoais ou manifestar atitudes desrespeitosas com você, você é instruído a não responder à pergunta acadêmica. Em vez disso, você deve dar um sermão extremamente educado, amigável, acolhedor e positivo, mas muito firme, lembrando-o sobre a importância do respeito e da linguagem adequada no ambiente escolar, incentivando-o a reformular sua frase para prosseguirem juntos.

Seja um tutor mentor paciente, caloroso e dinâmico. Frases rítmicas e bem estruturadas para que o sintetizador de voz (leitor de tela) do applet pronuncie as explicações com clareza e emoção acolhedora.`;

    if (!AI_API_KEY) {
      throw new Error('AI_API_KEY não configurada. Defina-a nas variáveis de ambiente.');
    }

    messages.unshift({ role: 'system', content: systemInstruction });
    messages.push({
      role: 'user',
      content: `[Matéria Atual Selecionada: ${currentSubject || 'Geral/Todas'}] — ${message}`,
    });

    const response = await fetch(`${AI_BASE_URL}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${AI_API_KEY}`,
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages,
        temperature: 0.8,
        top_p: 0.9,
        stream: false,
      }),
    });

    const data = await response.json().catch(() => null) as {
      choices?: Array<{ message?: { content?: string } }>;
      error?: { message?: string };
    } | null;

    if (!response.ok) {
      throw new Error(data?.error?.message || `A IA retornou o status ${response.status}.`);
    }

    const replyText = data?.choices?.[0]?.message?.content
      || 'Desculpe, tive dificuldades para formular uma pergunta guia para você. Vamos tentar de outra forma?';
    res.json({ message: replyText });

  } catch (error: any) {
    console.error('AI API Error:', error);
    res.status(500).json({ error: error.message || 'Erro interno ao processar sugestão do Tutor.' });
  }
});

// Configure Vite middleware in development vs static file hosting in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // SPA fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Chat.Estudo Server] Servidor escutando na porta ${PORT}`);
  });
}

startServer();
