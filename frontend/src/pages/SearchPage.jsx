import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// @ts-nocheck
import React, { useMemo } from 'react';
import { useApp } from '../context';
import { loadArticles } from '../storage';
import { Search, Newspaper, ArrowLeft, X, } from 'lucide-react';
import { ArticleCard, } from '../components/ui';
import { getArticleText } from '../articleTranslation';
export default function SearchPage() {
    const { route, navigate, lang } = useApp();
    // Get search query from the URL
    const query = route.name === 'search' ? (route.q || '').trim() : '';
    // Load published news articles
    const articles = useMemo(() => {
        return (loadArticles() || []).filter((article) => article.status === 'published' ||
            article.status === undefined);
    }, []);
    // Search news articles
    const searchResults = useMemo(() => {
        if (!query)
            return [];
        const searchTerm = query.toLowerCase();
        return articles.filter((article) => {
            let translatedTitle = '';
            let translatedDescription = '';
            let translatedContent = '';
            try {
                const translated = getArticleText(article, lang);
                if (typeof translated === 'string') {
                    translatedContent = translated;
                }
                else if (translated) {
                    translatedTitle =
                        translated.title || '';
                    translatedDescription =
                        translated.description || translated.summary || '';
                    translatedContent =
                        translated.content || translated.body || '';
                }
            }
            catch (error) {
                console.error('Article translation error:', error);
            }
            const searchableText = [
                article.title,
                article.description,
                article.summary,
                article.content,
                article.body,
                article.category,
                article.district,
                article.location,
                article.author,
                article.tags,
                translatedTitle,
                translatedDescription,
                translatedContent,
            ]
                .flat()
                .filter(Boolean)
                .join(' ')
                .toLowerCase();
            return searchableText.includes(searchTerm);
        });
    }, [articles, query, lang]);
    return (_jsxs("div", { className: "min-h-screen bg-[#f7f4ef]", children: [_jsx("section", { className: "bg-gradient-to-r from-[#00132F] via-[#003478] to-[#1266B5] px-4 py-7 sm:px-8 sm:py-9", children: _jsxs("div", { className: "mx-auto max-w-7xl", children: [_jsxs("button", { onClick: () => navigate({ name: 'home' }), className: "mb-5 flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white", children: [_jsx(ArrowLeft, { size: 18 }), "Back to Home"] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white", children: _jsx(Search, { size: 25 }) }), _jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-bold text-white sm:text-3xl", children: "Search News" }), _jsx("p", { className: "mt-1 text-sm text-blue-100", children: "Find the latest news from MSR NEWS" })] })] })] }) }), _jsxs("section", { className: "mx-auto max-w-7xl px-4 py-8 sm:px-8", children: [_jsx("div", { className: "mb-7 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5", children: _jsxs("div", { className: "flex items-center justify-between gap-3", children: [_jsxs("div", { className: "flex min-w-0 items-center gap-3", children: [_jsx(Search, { size: 20, className: "shrink-0 text-[#003478]" }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-gray-500", children: "Your search" }), _jsx("p", { className: "truncate text-lg font-bold text-[#00132F]", children: query || 'No search entered' })] })] }), _jsxs("button", { onClick: () => navigate({ name: 'home' }), className: "flex shrink-0 items-center gap-1 rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-red-50 hover:text-red-600", title: "Clear search and return home", children: [_jsx(X, { size: 16 }), _jsx("span", { className: "hidden sm:inline", children: "Clear" })] })] }) }), _jsxs("div", { className: "mb-6 flex flex-wrap items-center justify-between gap-3", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-xl font-bold text-[#00132F]", children: "Search Results" }), _jsx("p", { className: "mt-1 text-sm text-gray-500", children: query
                                            ? `${searchResults.length} news article${searchResults.length === 1 ? '' : 's'} found`
                                            : 'Enter a keyword to search news' })] }), query && (_jsxs("div", { className: "rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#003478]", children: [searchResults.length, " Results"] }))] }), !query ? (_jsxs("div", { className: "rounded-2xl border border-gray-200 bg-white px-5 py-14 text-center", children: [_jsx(Search, { size: 45, className: "mx-auto mb-4 text-gray-300" }), _jsx("h3", { className: "text-lg font-bold text-[#00132F]", children: "Search for News" }), _jsx("p", { className: "mt-2 text-sm text-gray-500", children: "Use the search icon in the header to find news articles." }), _jsx("button", { onClick: () => navigate({ name: 'home' }), className: "mt-5 rounded-lg bg-[#003478] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00132F]", children: "Go to Home" })] })) : searchResults.length === 0 ? (_jsxs("div", { className: "rounded-2xl border border-gray-200 bg-white px-5 py-14 text-center", children: [_jsx("div", { className: "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100", children: _jsx(Newspaper, { size: 32, className: "text-gray-400" }) }), _jsx("h3", { className: "text-xl font-bold text-[#00132F]", children: "No Results Found" }), _jsxs("p", { className: "mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500", children: ["We couldn't find any news articles matching", ' ', _jsxs("strong", { children: ["\"", query, "\""] }), ". Try another keyword or search for a category or district."] }), _jsx("button", { onClick: () => navigate({ name: 'home' }), className: "mt-6 rounded-lg bg-[#003478] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00132F]", children: "Back to Home" })] })) : (_jsx("div", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3", children: searchResults.map((article) => (_jsx("div", { className: "min-w-0", children: _jsx(ArticleCard, { article: article }) }, article.id))) }))] })] }));
}
