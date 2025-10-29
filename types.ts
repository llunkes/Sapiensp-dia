export interface Article {
  id: number;
  titulo_original: string;
  conteudo_original: string;
  conteudo_reescrito?: string;
  referencias?: string[];
  pontos_chave?: string[];
  perguntas_frequentes?: { pergunta: string; resposta: string }[];
  fontes?: Source[];
}

export interface Source {
  uri: string;
  title: string;
}

export type ViewMode = 'student' | 'researcher';
