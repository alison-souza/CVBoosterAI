import OpenAI from "openai";

export async function analyzeResume(text) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
Você é um especialista em recrutamento e desenvolvimento de carreiras. Analise o currículo abaixo e produza um feedback completo, **em português**, seguindo estas instruções:

1. Espaçamento entre as linhas do bullets para melhor leitura
2. O feedback deve ser bem formatado, legível e mantendo tópicos em negrito, acrescente bullets onde achar necessário
3. Produza as seguintes seções:
   - **Resumo Geral**
   - **Pontos Fortes**
   - **Pontos de Melhoria**
   - **Sugestões Práticas**
   - **Score Final (0 a 10)**
4. Seja claro, objetivo e motivador, usando linguagem amigável
5. Destaque conquistas, experiências relevantes e habilidades
6. Aponte os pontos que podem ser melhorados de forma construtiva
7. Sugira **frases prontas e exemplos** que o candidato possa usar para melhorar o currículo
8. Use listas, títulos e negrito para organizar bem o conteúdo

Currículo:
${text}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "Você ajuda pessoas a melhorarem seus currículos de forma prática, motivadora e amigável.",
      },
      { role: "user", content: prompt },
    ],
  });

  return response.choices[0].message.content;
}
