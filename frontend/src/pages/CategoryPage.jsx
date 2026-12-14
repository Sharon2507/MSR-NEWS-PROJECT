import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// @ts-nocheck
import { useMemo } from 'react';
import { useApp } from '../context';
import { loadArticles } from '../storage';
import { ArticleCard, SectionTitle, BackButton, } from '../components/ui';
const VALID_CATEGORIES = [
    'Latest News',
    'Politics',
    'Sports',
    'Finance',
    'Business',
    'Education',
    'Health',
    'Entertainment',
    'Cinema',
    'Technology',
    'Local News',
    'District News',
    'Headlines',
];
export function CategoryPage({ category }) {
    const { t, district } = useApp();
    const cat = (VALID_CATEGORIES.includes(category) ? category : 'Home');
    const articles = useMemo(() => {
        const all = loadArticles().filter((a) => a.status === 'published');
        if (cat === 'Latest News' || cat === 'Headlines') {
            return [...all].sort((a, b) => +new Date(b.date) - +new Date(a.date));
        }
        if (cat === 'Local News') {
            return all.filter((a) => a.category === 'Local News');
        }
        if (cat === 'District News') {
            const filtered = all.filter((a) => a.category === 'District News');
            return district !== 'All Districts'
                ? filtered.filter((a) => a.district === district)
                : filtered;
        }
        return all.filter((a) => a.category === cat);
    }, [cat, district]);
    const featured = articles.find((a) => a.featured) ?? articles[0];
    const rest = articles.filter((a) => a.id !== featured?.id);
    return (_jsxs("div", { className: "max-w-7xl mx-auto px-3 sm:px-6 py-6", children: [_jsx(BackButton, { label: "Back to Home" }), _jsxs("div", { className: "relative overflow-hidden bg-gradient-to-r from-[#00132F] via-[#003478] to-[#1266B5] text-white rounded-xl px-5 py-4 sm:px-7 sm:py-5 mb-6 shadow-md", children: [_jsx("div", { className: "absolute -right-10 -top-16 w-52 h-52 rounded-full bg-white/10 blur-2xl pointer-events-none" }), _jsx("div", { className: "absolute right-24 -bottom-20 w-44 h-44 rounded-full bg-blue-300/10 blur-2xl pointer-events-none" }), _jsxs("div", { className: "relative z-10", children: [_jsxs("div", { className: "inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-blue-200 font-bold mb-2", children: [_jsx("span", { className: "w-2 h-2 rounded-full bg-red-400" }), "Section"] }), _jsx("h1", { className: "font-headline text-2xl sm:text-3xl font-black tracking-tight", children: t(`nav.${cat}`) }), _jsxs("p", { className: "text-sm text-blue-100/80 mt-1", children: [articles.length, " article", articles.length !== 1 ? 's' : '', district !== 'All Districts' &&
                                        cat === 'District News'
                                        ? ` in ${district}`
                                        : ''] }), _jsx("div", { className: "w-12 h-1 bg-red-500 rounded-full mt-3" })] })] }), articles.length === 0 ? (_jsx("div", { className: "bg-white rounded-lg p-12 text-center text-news-slate border border-news-ash", children: "No articles in this section yet." })) : (_jsxs(_Fragment, { children: [featured && (_jsxs("section", { className: "mb-8", children: [_jsx(SectionTitle, { title: "Featured" }), _jsx(ArticleCard, { article: featured, variant: "feature" })] })), _jsxs("section", { className: "mb-8", children: [_jsx(SectionTitle, { title: "More in this section" }), rest.length > 0 ? (_jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: rest.map((a) => (_jsx(ArticleCard, { article: a }, a.id))) })) : (!featured && (_jsx("div", { className: "bg-white rounded-lg p-8 text-center text-news-slate border border-news-ash", children: "No more articles in this section." })))] })] }))] }));
}
