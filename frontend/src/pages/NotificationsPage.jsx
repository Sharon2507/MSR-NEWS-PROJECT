import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Bell, Check, Trash2, CheckCheck, AlertCircle, Newspaper } from 'lucide-react';
import { useApp } from '../context';
import { loadNotifications, saveNotifications } from '../storage';
import { timeAgo } from '../utils';
const TYPE_META = {
    breaking: { label: 'Breaking News', color: 'bg-news-red/10 text-news-red' },
    latest: { label: 'Latest News', color: 'bg-blue-100 text-blue-700' },
    local: { label: 'Local News', color: 'bg-green-100 text-green-700' },
    district: { label: 'District Updates', color: 'bg-amber-100 text-amber-700' },
    announcement: { label: 'Announcement', color: 'bg-purple-100 text-purple-700' },
    approval: { label: 'Reporter Approval', color: 'bg-green-100 text-green-700' },
    submission: { label: 'Submission Status', color: 'bg-news-ink/10 text-news-ink' },
};
export function NotificationsPage() {
    const { navigate, session, t } = useApp();
    const [items, setItems] = useState(loadNotifications());
    const update = (ns) => { setItems(ns); saveNotifications(ns); };
    const markRead = (id) => update(items.map((n) => (n.id === id ? { ...n, read: true } : n)));
    const markAll = () => update(items.map((n) => ({ ...n, read: true })));
    const clearAll = () => update([]);
    const unread = items.filter((n) => !n.read).length;
    return (_jsxs("div", { className: "max-w-3xl mx-auto px-3 sm:px-6 py-6", children: [_jsxs("div", { className: "bg-white rounded-lg shadow-card overflow-hidden", children: [_jsxs("div", { className: "bg-[#003478] text-white p-5 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Bell, { size: 24 }), _jsxs("div", { children: [_jsx("h1", { className: "font-headline text-xl font-bold", children: t('common.notifications') }), _jsxs("p", { className: "text-xs opacity-80", children: [unread, " unread \u00B7 ", items.length, " total"] })] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsxs("button", { onClick: markAll, className: "text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded flex items-center gap-1.5", disabled: items.length === 0, children: [_jsx(CheckCheck, { size: 14 }), " ", t('common.markAllRead')] }), _jsxs("button", { onClick: clearAll, className: "text-xs bg-white/10 hover:bg-news-redDark px-3 py-1.5 rounded flex items-center gap-1.5", disabled: items.length === 0, children: [_jsx(Trash2, { size: 14 }), " ", t('common.clearAll')] })] })] }), _jsx("div", { children: items.length === 0 ? (_jsxs("div", { className: "p-12 text-center text-news-slate", children: [_jsx(AlertCircle, { size: 40, className: "mx-auto mb-3 opacity-40" }), _jsx("p", { className: "text-sm", children: "No notifications yet." })] })) : (items.map((n) => {
                            const meta = TYPE_META[n.type] ?? TYPE_META.announcement;
                            return (_jsxs("div", { className: `flex items-start gap-3 p-4 border-b border-news-ash hover:bg-news-ash/30 transition-colors ${!n.read ? 'bg-[#003478]/5' : ''}`, children: [_jsx("button", { onClick: () => markRead(n.id), className: `mt-1 w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${n.read ? 'bg-green-500 border-green-500 text-white' : 'border-news-ash hover:border-[#003478]'}`, "aria-label": "Mark read", children: n.read && _jsx(Check, { size: 12 }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [_jsx("span", { className: `text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${meta.color}`, children: meta.label }), _jsx("span", { className: "text-[11px] text-news-slate", children: timeAgo(n.date) })] }), _jsx("div", { className: "font-semibold text-sm text-news-ink", children: n.title }), _jsx("div", { className: "text-sm text-news-slate", children: n.body })] }), n.articleId && (_jsx("button", { onClick: () => navigate({ name: 'article', id: n.articleId }), className: "shrink-0 text-[#003478] hover:text-news-redDark", title: "Open article", children: _jsx(Newspaper, { size: 18 }) }))] }, n.id));
                        })) })] }), !session.type && (_jsx("p", { className: "text-center text-xs text-news-slate mt-4", children: "Personal notifications (approval, submission status) appear after you log in." }))] }));
}
