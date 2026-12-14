export function getArticleText(article, lang) {
    const translated = article.translations?.[lang];
    return {
        headline: translated?.headline || article.headline,
        summary: translated?.summary || article.summary,
        content: translated?.content || article.content,
    };
}
