// Fix: Implement the wikipediaService to fetch article content.
const WIKIPEDIA_API_URL = 'https://pt.wikipedia.org/w/api.php';

/**
 * Searches Wikipedia for a given query and returns the title of the first result.
 * @param query The search term.
 * @returns The title of the first matching article, or null if no results are found.
 */
const searchForPage = async (query: string): Promise<string | null> => {
    const params = new URLSearchParams({
        action: 'query',
        list: 'search',
        srsearch: query,
        format: 'json',
        origin: '*', // Necessary for CORS
    });

    try {
        const response = await fetch(`${WIKIPEDIA_API_URL}?${params}`);
        if (!response.ok) {
            throw new Error('A resposta da rede não foi bem-sucedida ao pesquisar na Wikipedia.');
        }

        const data = await response.json();
        if (data.query.search.length === 0) {
            return null;
        }

        return data.query.search[0].title;
    } catch (error) {
        console.error('Erro ao pesquisar na Wikipedia:', error);
        throw new Error('Falha ao pesquisar na Wikipedia.');
    }
};

/**
 * Fetches the plain text content of a Wikipedia article.
 * @param title The title of the article.
 * @returns The plain text extract of the article.
 */
const getPageContent = async (title: string): Promise<string> => {
    const params = new URLSearchParams({
        action: 'query',
        prop: 'extracts',
        titles: title,
        explaintext: 'true',
        format: 'json',
        origin: '*', // Necessary for CORS
    });

    try {
        const response = await fetch(`${WIKIPEDIA_API_URL}?${params}`);
        if (!response.ok) {
            throw new Error(`A resposta da rede não foi bem-sucedida ao buscar o artigo "${title}".`);
        }

        const data = await response.json();
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        
        if (pageId === '-1' || !pages[pageId].extract) {
            throw new Error(`Artigo "${title}" não encontrado ou sem conteúdo.`);
        }

        return pages[pageId].extract;
    } catch (error) {
        console.error(`Erro ao buscar o conteúdo do artigo "${title}":`, error);
        throw new Error(`Falha ao buscar o conteúdo do artigo "${title}".`);
    }
};

/**
 * Searches for a topic on Wikipedia and returns the content of the most relevant article.
 * @param query The search term.
 * @returns The content of the article as a string.
 */
export const searchWikipedia = async (query: string): Promise<string> => {
    const title = await searchForPage(query);
    if (!title) {
        throw new Error(`Nenhum artigo da Wikipedia encontrado para "${query}".`);
    }
    const content = await getPageContent(title);
    return content;
};
