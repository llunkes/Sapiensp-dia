import { GoogleGenAI } from "@google/genai";
import { Article, Source } from '../types';

// The API key must be obtained exclusively from the environment variable `process.env.API_KEY`.
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // In a real app, you might want to show a user-friendly error message.
  // For this context, throwing an error is sufficient.
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const rewriteArticleForStudent = async (article: Article): Promise<string> => {
    const prompt = `Reescreva o seguinte artigo para um estudante do ensino médio, de forma clara, concisa e didática. Mantenha a precisão das informações. Formate a saída em markdown. Artigo original:\n\nTítulo: ${article.titulo_original}\n\nConteúdo: ${article.conteudo_original}`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    return response.text;
};

export const analyzeArticleForResearcher = async (article: Article): Promise<{ pontos_chave: string[], perguntas_frequentes: { pergunta: string, resposta: string }[], fontes: Source[] }> => {
    const prompt = `Analise o seguinte artigo e gere os seguintes itens, baseando-se no conteúdo e em informações adicionais da web:\n1. Uma lista com os pontos-chave.\n2. Uma lista de perguntas frequentes com suas respectivas respostas.\n\nFormate a resposta da seguinte forma:\n\n**Pontos-chave:**\n- Ponto 1\n- Ponto 2\n\n**Perguntas frequentes:**\n- **Pergunta:** Pergunta 1?\n  **Resposta:** Resposta 1.\n- **Pergunta:** Pergunta 2?\n  **Resposta:** Resposta 2.\n\nArtigo original:\n\nTítulo: ${article.titulo_original}\n\nConteúdo: ${article.conteudo_original}`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro", // Using Pro for more complex analysis
        contents: prompt,
        config: {
            tools: [{ googleSearch: {} }],
        }
    });

    const textResponse = response.text;

    // Basic parsing - a more robust solution might use JSON mode, but this is sufficient for this structure.
    const pontos_chave = textResponse.match(/\*\*Pontos-chave:\*\*\n([\s\S]*?)\n\n/)?.[1].split('\n').map(p => p.replace(/^- /, '').trim()).filter(p => p) || [];
    
    const perguntas_frequentes_raw = textResponse.match(/\*\*Perguntas frequentes:\*\*\n([\s\S]*)/)?.[1].split('- **Pergunta:**').filter(p => p.trim() !== '') || [];
    
    const perguntas_frequentes = perguntas_frequentes_raw.map(item => {
        const parts = item.split('\n  **Resposta:**');
        return { 
            pergunta: parts[0]?.trim() || '', 
            resposta: parts[1]?.trim() || '' 
        };
    });

    const fontes: Source[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.map((chunk: any) => ({
            uri: chunk.web?.uri,
            title: chunk.web?.title,
        }))
        .filter((source: any) => source.uri && source.title) ?? [];

    return { pontos_chave, perguntas_frequentes, fontes };
};
