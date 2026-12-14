import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// @ts-nocheck
import { useState } from 'react';
import { LayoutDashboard, User, ShieldCheck, FilePlus2, FileText, CheckCircle2, Clock, XCircle, LogOut, Eye, Trash2, Edit3, Send, Save, X, Newspaper, AlertCircle, ImagePlus, Upload, Plus, } from 'lucide-react';
import { useApp } from '../context';
import { loadSubmissions, updateSubmission, deleteSubmission, saveCustomArticle, updateReporter, genId, } from '../storage';
import { CATEGORIES, DISTRICTS, LOCATIONS, } from '../types';
import { LANG_LABELS, formatDate, formatDateTime, readFileAsDataURL, } from '../utils';
// --------------------------------------------------
// REPORTER DASHBOARD
// --------------------------------------------------
export function ReporterDashboardPage() {
    const { currentReporter, logout, showToast, navigate } = useApp();
    const [tab, setTab] = useState('overview');
    const [editing, setEditing] = useState(null);
    const [, force] = useState(0);
    const refresh = () => force((n) => n + 1);
    if (!currentReporter) {
        return (_jsxs("div", { className: "max-w-md mx-auto py-20 text-center", children: [_jsx("p", { className: "text-news-slate", children: "Reporter session expired. Please log in again." }), _jsx("button", { onClick: () => navigate({ name: 'reporterLogin' }), className: "mt-4 bg-[#d71920] text-white px-5 py-2 rounded font-semibold", children: "Reporter Login" })] }));
    }
    if (currentReporter.verificationStatus !== 'Approved') {
        return _jsx(NotApproved, { reporter: currentReporter });
    }
    const subs = loadSubmissions().filter((s) => s.reporterId === currentReporter.id);
    const published = subs.filter((s) => s.status === 'published');
    const pending = subs.filter((s) => s.status === 'pending');
    const rejected = subs.filter((s) => s.status === 'rejected');
    const tabs = [
        { id: 'overview', label: 'Overview', icon: _jsx(LayoutDashboard, { size: 16 }) },
        { id: 'create', label: 'Create News', icon: _jsx(FilePlus2, { size: 16 }) },
        {
            id: 'submitted',
            label: 'My Submissions',
            icon: _jsx(FileText, { size: 16 }),
            count: subs.filter((s) => !s.isDraft).length,
        },
        {
            id: 'published',
            label: 'Published',
            icon: _jsx(CheckCircle2, { size: 16 }),
            count: published.length,
        },
        {
            id: 'pending',
            label: 'Pending',
            icon: _jsx(Clock, { size: 16 }),
            count: pending.length,
        },
        {
            id: 'rejected',
            label: 'Rejected',
            icon: _jsx(XCircle, { size: 16 }),
            count: rejected.length,
        },
        { id: 'profile', label: 'Profile', icon: _jsx(User, { size: 16 }) },
        { id: 'verification', label: 'Verification', icon: _jsx(ShieldCheck, { size: 16 }) },
    ];
    return (_jsxs("div", { className: "max-w-7xl mx-auto px-3 sm:px-6 py-6", children: [_jsxs("div", { className: "bg-[#003478] text-white rounded-lg p-5 mb-5 flex flex-wrap items-center justify-between gap-3", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-12 h-12 rounded-full bg-news-red flex items-center justify-center text-white font-bold overflow-hidden", children: currentReporter.photo ? (_jsx("img", { src: currentReporter.photo, alt: "", className: "w-full h-full object-cover" })) : (currentReporter.fullName[0]) }), _jsxs("div", { children: [_jsx("h1", { className: "font-headline text-2xl font-bold", children: currentReporter.fullName }), _jsxs("div", { className: "text-sm opacity-80", children: [currentReporter.reporterId, " \u00B7 ", currentReporter.district] })] })] }), _jsxs("button", { onClick: () => logout(), className: "bg-white/10 hover:bg-[#d71920] px-4 py-2 rounded text-sm font-semibold flex items-center gap-2 transition-colors", children: [_jsx(LogOut, { size: 16 }), "Logout"] })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-5", children: [_jsx("aside", { className: "bg-white rounded-lg shadow-card p-3 h-fit lg:sticky lg:top-44", children: _jsx("nav", { className: "flex lg:flex-col gap-1 overflow-x-auto no-scrollbar", children: tabs.map((tb) => (_jsxs("button", { onClick: () => {
                                    setTab(tb.id);
                                    setEditing(null);
                                }, className: `flex items-center gap-2 px-3 py-2.5 rounded text-sm font-medium whitespace-nowrap transition-colors ${tab === tb.id
                                    ? 'bg-[#d71920] text-white'
                                    : 'text-news-ink hover:bg-news-ash/60'}`, children: [tb.icon, tb.label, tb.count !== undefined && tb.count > 0 && (_jsx("span", { className: `ml-auto text-xs rounded-full px-1.5 ${tab === tb.id
                                            ? 'bg-white/20'
                                            : 'bg-news-ash'}`, children: tb.count }))] }, tb.id))) }) }), _jsxs("section", { className: "bg-white rounded-lg shadow-card p-5", children: [tab === 'overview' && (_jsx(Overview, { subs: subs, published: published, pending: pending, rejected: rejected, onCreate: () => setTab('create') })), tab === 'create' && (_jsx(CreateNewsForm, { reporter: currentReporter, editing: editing, onDone: () => {
                                    setEditing(null);
                                    setTab('submitted');
                                    refresh();
                                } })), tab === 'submitted' && (_jsx(SubmissionList, { subs: subs.filter((s) => !s.isDraft), onEdit: (s) => {
                                    setEditing(s);
                                    setTab('create');
                                }, onDelete: (id) => {
                                    deleteSubmission(id);
                                    refresh();
                                    showToast('Submission deleted');
                                }, onPublish: refresh })), tab === 'published' && (_jsx(SubmissionList, { subs: published, onEdit: (s) => {
                                    setEditing(s);
                                    setTab('create');
                                }, onDelete: (id) => {
                                    deleteSubmission(id);
                                    refresh();
                                    showToast('Published submission deleted');
                                }, onPublish: refresh })), tab === 'pending' && (_jsx(SubmissionList, { subs: pending, onEdit: (s) => {
                                    setEditing(s);
                                    setTab('create');
                                }, onDelete: (id) => {
                                    deleteSubmission(id);
                                    refresh();
                                    showToast('Submission deleted');
                                }, onPublish: refresh })), tab === 'rejected' && (_jsx(SubmissionList, { subs: rejected, onEdit: (s) => {
                                    setEditing(s);
                                    setTab('create');
                                }, onDelete: (id) => {
                                    deleteSubmission(id);
                                    refresh();
                                    showToast('Rejected submission deleted');
                                }, onPublish: refresh })), tab === 'profile' && _jsx(ReporterProfile, {}), tab === 'verification' && _jsx(VerificationPanel, {})] })] })] }));
}
// --------------------------------------------------
// STAT CARD
// --------------------------------------------------
function StatCard({ label, value, icon, color }) {
    return (_jsxs("div", { className: "bg-white border border-news-ash rounded-lg p-4", children: [_jsx("div", { className: `w-10 h-10 rounded-full flex items-center justify-center mb-2 ${color}`, children: icon }), _jsx("div", { className: "text-2xl font-bold text-news-ink", children: value }), _jsx("div", { className: "text-xs text-news-slate font-medium", children: label })] }));
}
// --------------------------------------------------
// OVERVIEW
// --------------------------------------------------
function Overview({ subs, published, pending, rejected, onCreate, }) {
    const recent = [...subs]
        .sort((a, b) => +new Date(b.date) - +new Date(a.date))
        .slice(0, 5);
    return (_jsxs("div", { children: [_jsx("h2", { className: "font-headline text-xl font-bold mb-4", children: "Dashboard Overview" }), _jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6", children: [_jsx(StatCard, { label: "Total Submissions", value: subs.length, icon: _jsx(FileText, { size: 18, className: "text-news-ink" }), color: "bg-news-ash" }), _jsx(StatCard, { label: "Published", value: published.length, icon: _jsx(CheckCircle2, { size: 18, className: "text-green-600" }), color: "bg-green-100" }), _jsx(StatCard, { label: "Pending", value: pending.length, icon: _jsx(Clock, { size: 18, className: "text-amber-600" }), color: "bg-amber-100" }), _jsx(StatCard, { label: "Rejected", value: rejected.length, icon: _jsx(XCircle, { size: 18, className: "text-news-red" }), color: "bg-news-red/10" })] }), _jsxs("button", { onClick: onCreate, className: "w-full bg-[#d71920] hover:bg-news-red text-white font-semibold py-2.5 rounded mb-6 flex items-center justify-center gap-2", children: [_jsx(FilePlus2, { size: 18 }), "Create New News Article"] }), _jsx("h3", { className: "font-headline text-lg font-bold mb-3", children: "Recent Submissions" }), recent.length === 0 ? (_jsx("div", { className: "text-center py-8 text-news-slate text-sm border border-dashed border-news-ash rounded-lg", children: "No submissions yet. Click \"Create New News Article\" to begin." })) : (_jsx("div", { className: "space-y-2", children: recent.map((s) => (_jsxs("div", { className: "flex items-center justify-between border border-news-ash rounded-lg p-3", children: [_jsxs("div", { className: "min-w-0", children: [_jsx("div", { className: "font-semibold text-sm text-news-ink truncate", children: s.headline || '(untitled draft)' }), _jsxs("div", { className: "text-xs text-news-slate", children: [s.category, " \u00B7 ", formatDate(s.date), s.isBreakingNews && (_jsx("span", { className: "ml-2 text-red-600 font-bold", children: "\u00B7 Breaking News" }))] })] }), _jsx(StatusBadge, { status: s.status, draft: s.isDraft })] }, s.id))) }))] }));
}
// --------------------------------------------------
// STATUS BADGE
// --------------------------------------------------
function StatusBadge({ status, draft }) {
    if (draft) {
        return (_jsx("span", { className: "text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded font-semibold", children: "Draft" }));
    }
    if (status === 'published') {
        return (_jsxs("span", { className: "text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-semibold flex items-center gap-1", children: [_jsx(CheckCircle2, { size: 12 }), "Published"] }));
    }
    if (status === 'pending') {
        return (_jsxs("span", { className: "text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-semibold flex items-center gap-1", children: [_jsx(Clock, { size: 12 }), "Pending"] }));
    }
    return (_jsxs("span", { className: "text-xs bg-[#d71920]/10 text-news-red px-2 py-0.5 rounded font-semibold flex items-center gap-1", children: [_jsx(XCircle, { size: 12 }), "Rejected"] }));
}
// --------------------------------------------------
// CREATE NEWS FORM - MULTI-LANGUAGE + MULTIPLE IMAGES
// --------------------------------------------------
function CreateNewsForm({ reporter, editing, onDone }) {
    const { showToast } = useApp();
    const existingImages = editing?.images?.length > 0
        ? editing.images
        : editing?.image
            ? [editing.image]
            : [];
    const [form, setForm] = useState({
        headline: editing?.headline ?? '',
        summary: editing?.summary ?? '',
        content: editing?.content ?? '',
        // Telugu and Hindi article translations
        translations: {
            te: {
                headline: editing?.translations?.te?.headline ?? '',
                summary: editing?.translations?.te?.summary ?? '',
                content: editing?.translations?.te?.content ?? '',
            },
            hi: {
                headline: editing?.translations?.hi?.headline ?? '',
                summary: editing?.translations?.hi?.summary ?? '',
                content: editing?.translations?.hi?.content ?? '',
            },
        },
        category: editing?.category ?? 'Politics',
        location: editing?.location ?? LOCATIONS[0],
        district: editing?.district ?? DISTRICTS[0],
        language: editing?.language ?? 'en',
        image: editing?.image ?? existingImages[0] ?? '',
        images: existingImages,
        videoName: editing?.videoName ?? '',
        mentionReporterName: editing?.mentionReporterName !== false,
        isBreakingNews: editing?.isBreakingNews === true,
    });
    const [previewOpen, setPreviewOpen] = useState(false);
    const [errors, setErrors] = useState({});
    const set = (key, value) => {
        setForm((f) => ({
            ...f,
            [key]: value,
        }));
    };
    // Update translated fields
    const setTranslation = (language, field, value) => {
        setForm((current) => ({
            ...current,
            translations: {
                ...current.translations,
                [language]: {
                    ...current.translations[language],
                    [field]: value,
                },
            },
        }));
    };
    // Validate form
    const validate = (forDraft) => {
        const e = {};
        if (!form.headline.trim()) {
            e.headline = 'Headline required';
        }
        if (!forDraft) {
            if (!form.summary.trim()) {
                e.summary = 'Short description required';
            }
            if (form.content.trim().length < 50) {
                e.content = 'Full content must be at least 50 characters';
            }
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };
    // Add multiple images: maximum 5 images, 5 MB each.
    const onImages = async (event) => {
        const files = Array.from(event.target.files || []);
        if (!files.length)
            return;
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
        const MAX_IMAGES = 5;
        const remainingSlots = Math.max(0, MAX_IMAGES - (form.images?.length || 0));
        if (remainingSlots === 0) {
            showToast('You can upload a maximum of 5 images');
            event.target.value = '';
            return;
        }
        const selectedFiles = files.slice(0, remainingSlots);
        if (files.length > remainingSlots) {
            showToast(`Only ${remainingSlots} more image(s) can be added. Maximum is 5.`);
        }
        const validFiles = [];
        for (const file of selectedFiles) {
            if (!allowedTypes.includes(file.type)) {
                showToast(`${file.name}: use JPG, JPEG, PNG or WEBP format`);
                continue;
            }
            if (file.size > MAX_IMAGE_SIZE) {
                showToast(`${file.name}: image must not exceed 5 MB`);
                continue;
            }
            validFiles.push(file);
        }
        try {
            const convertedImages = await Promise.all(validFiles.map((file) => readFileAsDataURL(file)));
            setForm((current) => {
                const combined = [...(current.images || []), ...convertedImages];
                const uniqueImages = [...new Set(combined)].slice(0, MAX_IMAGES);
                return {
                    ...current,
                    images: uniqueImages,
                    image: uniqueImages[0] || '',
                };
            });
            if (convertedImages.length > 0) {
                showToast(`${convertedImages.length} image(s) added`);
            }
        }
        catch {
            showToast('Unable to read selected images');
        }
        event.target.value = '';
    };
    // Remove one image
    const removeImage = (index) => {
        setForm((current) => {
            const updatedImages = current.images.filter((_, imageIndex) => imageIndex !== index);
            return {
                ...current,
                images: updatedImages,
                image: updatedImages[0] || '',
            };
        });
    };
    // Video upload: MP4, WebM or MOV; maximum 50 MB and 2 minutes.
    const onVideo = (event) => {
        const file = event.target.files?.[0];
        if (!file)
            return;
        const allowedTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
        const MAX_VIDEO_SIZE = 50 * 1024 * 1024;
        const MAX_VIDEO_DURATION = 120;
        if (!allowedTypes.includes(file.type)) {
            showToast('Please select an MP4, WebM or MOV video');
            event.target.value = '';
            return;
        }
        if (file.size > MAX_VIDEO_SIZE) {
            showToast('Video must not exceed 50 MB');
            event.target.value = '';
            return;
        }
        const videoUrl = URL.createObjectURL(file);
        const videoElement = document.createElement('video');
        videoElement.preload = 'metadata';
        videoElement.onloadedmetadata = () => {
            URL.revokeObjectURL(videoUrl);
            if (!Number.isFinite(videoElement.duration) || videoElement.duration > MAX_VIDEO_DURATION) {
                showToast('Video duration must not exceed 2 minutes');
                event.target.value = '';
                return;
            }
            set('videoName', file.name);
            showToast('Video selected successfully');
            event.target.value = '';
        };
        videoElement.onerror = () => {
            URL.revokeObjectURL(videoUrl);
            showToast('Unable to read this video. Please select another file.');
            event.target.value = '';
        };
        videoElement.src = videoUrl;
    };
    // Save draft or submit news
    const save = (asDraft, status) => {
        if (!validate(asDraft)) {
            showToast('Please fix the errors before saving');
            return;
        }
        const allImages = form.images || [];
        const sub = {
            id: editing?.id ?? genId('sub'),
            headline: form.headline.trim(),
            summary: form.summary.trim(),
            content: form.content.trim(),
            // Save all article translations
            translations: {
                te: {
                    headline: form.translations.te.headline.trim(),
                    summary: form.translations.te.summary.trim(),
                    content: form.translations.te.content.trim(),
                },
                hi: {
                    headline: form.translations.hi.headline.trim(),
                    summary: form.translations.hi.summary.trim(),
                    content: form.translations.hi.content.trim(),
                },
            },
            category: form.category,
            location: form.location,
            district: form.district,
            language: form.language,
            image: allImages[0] || '',
            images: allImages,
            videoName: form.videoName,
            mentionReporterName: form.mentionReporterName,
            isBreakingNews: form.isBreakingNews === true,
            reporterId: reporter.id,
            reporterName: reporter.fullName,
            date: editing?.date ?? new Date().toISOString(),
            status,
            isDraft: asDraft,
        };
        updateSubmission(sub);
        showToast(asDraft
            ? 'Draft saved'
            : 'News submitted for admin review');
        onDone();
    };
    const validCats = CATEGORIES.filter((c) => !['Home', 'Latest News', 'Headlines'].includes(c));
    return (_jsxs("div", { children: [_jsx("h2", { className: "font-headline text-xl font-bold mb-4", children: editing ? 'Edit News' : 'Create News Article' }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "English News Headline" }), _jsx("input", { value: form.headline, onChange: (e) => set('headline', e.target.value), placeholder: "Enter the English headline", className: inputCls }), errors.headline && (_jsx("p", { className: "text-xs text-news-red mt-1", children: errors.headline }))] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "English Short Description" }), _jsx("textarea", { value: form.summary, onChange: (e) => set('summary', e.target.value), rows: 2, placeholder: "Enter a short English description", className: inputCls }), errors.summary && (_jsx("p", { className: "text-xs text-news-red mt-1", children: errors.summary }))] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "English Full News Content" }), _jsx("textarea", { value: form.content, onChange: (e) => set('content', e.target.value), rows: 7, placeholder: "Write the full English article", className: inputCls }), errors.content && (_jsx("p", { className: "text-xs text-news-red mt-1", children: errors.content }))] }), _jsxs("div", { className: "border-2 border-blue-200 rounded-lg p-4 bg-blue-50/40", children: [_jsxs("div", { className: "mb-4", children: [_jsx("h3", { className: "font-bold text-news-ink text-lg", children: "Article Translations" }), _jsx("p", { className: "text-xs text-news-slate mt-1", children: "Enter the Telugu and Hindi versions of your English article. These fields are optional." })] }), _jsxs("div", { className: "bg-white border border-news-ash rounded-lg p-4 mb-4", children: [_jsx("h4", { className: "font-bold text-lg text-green-700 mb-3", children: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 - Telugu" }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Telugu Headline" }), _jsx("input", { value: form.translations.te.headline, onChange: (e) => setTranslation('te', 'headline', e.target.value), placeholder: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 \u0C35\u0C3E\u0C30\u0C4D\u0C24 \u0C36\u0C40\u0C30\u0C4D\u0C37\u0C3F\u0C15\u0C28\u0C41 \u0C28\u0C2E\u0C4B\u0C26\u0C41 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", className: inputCls })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Telugu Short Description" }), _jsx("textarea", { value: form.translations.te.summary, onChange: (e) => setTranslation('te', 'summary', e.target.value), rows: 2, placeholder: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41\u0C32\u0C4B \u0C38\u0C02\u0C15\u0C4D\u0C37\u0C3F\u0C2A\u0C4D\u0C24 \u0C35\u0C3F\u0C35\u0C30\u0C23 \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F", className: inputCls })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Telugu Full News Content" }), _jsx("textarea", { value: form.translations.te.content, onChange: (e) => setTranslation('te', 'content', e.target.value), rows: 6, placeholder: "\u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F \u0C35\u0C3E\u0C30\u0C4D\u0C24\u0C28\u0C41 \u0C24\u0C46\u0C32\u0C41\u0C17\u0C41\u0C32\u0C4B \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F", className: inputCls })] })] })] }), _jsxs("div", { className: "bg-white border border-news-ash rounded-lg p-4", children: [_jsx("h4", { className: "font-bold text-lg text-orange-700 mb-3", children: "\u0939\u093F\u0928\u094D\u0926\u0940 - Hindi" }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Hindi Headline" }), _jsx("input", { value: form.translations.hi.headline, onChange: (e) => setTranslation('hi', 'headline', e.target.value), placeholder: "\u0939\u093F\u0902\u0926\u0940 \u0938\u092E\u093E\u091A\u093E\u0930 \u0936\u0940\u0930\u094D\u0937\u0915 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902", className: inputCls })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Hindi Short Description" }), _jsx("textarea", { value: form.translations.hi.summary, onChange: (e) => setTranslation('hi', 'summary', e.target.value), rows: 2, placeholder: "\u0939\u093F\u0902\u0926\u0940 \u092E\u0947\u0902 \u0938\u0902\u0915\u094D\u0937\u093F\u092A\u094D\u0924 \u0935\u093F\u0935\u0930\u0923 \u0932\u093F\u0916\u0947\u0902", className: inputCls })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Hindi Full News Content" }), _jsx("textarea", { value: form.translations.hi.content, onChange: (e) => setTranslation('hi', 'content', e.target.value), rows: 6, placeholder: "\u092A\u0942\u0930\u0940 \u0916\u092C\u0930 \u0939\u093F\u0902\u0926\u0940 \u092E\u0947\u0902 \u0932\u093F\u0916\u0947\u0902", className: inputCls })] })] })] })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Category" }), _jsx("select", { value: form.category, onChange: (e) => set('category', e.target.value), className: inputCls, children: validCats.map((c) => (_jsx("option", { value: c, children: c }, c))) })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Location" }), _jsx("select", { value: form.location, onChange: (e) => set('location', e.target.value), className: inputCls, children: LOCATIONS.map((l) => (_jsx("option", { value: l, children: l }, l))) })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "District" }), _jsx("select", { value: form.district, onChange: (e) => set('district', e.target.value), className: inputCls, children: DISTRICTS.map((d) => (_jsx("option", { value: d, children: d }, d))) })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Original Article Language" }), _jsx("select", { value: form.language, onChange: (e) => set('language', e.target.value), className: inputCls, children: Object.keys(LANG_LABELS).map((l) => (_jsx("option", { value: l, children: LANG_LABELS[l] }, l))) })] }), _jsxs("div", { className: "border-2 border-red-200 rounded-lg p-4 bg-red-50", children: [_jsxs("label", { className: "flex items-start gap-3 cursor-pointer", children: [_jsx("input", { type: "checkbox", checked: form.isBreakingNews, onChange: (e) => set('isBreakingNews', e.target.checked), className: "w-5 h-5 mt-0.5 accent-[#d71920]" }), _jsxs("div", { className: "flex-1", children: [_jsxs("span", { className: "flex items-center gap-2 text-sm font-bold text-[#d71920]", children: [_jsx(AlertCircle, { size: 17 }), "Mark as Breaking News"] }), _jsx("p", { className: "text-xs text-news-slate mt-1", children: "Select this option if your article contains urgent and important news. The headline will appear in the homepage Breaking News Banner only after admin approval and publication." })] })] }), form.isBreakingNews && (_jsx("div", { className: "mt-3 bg-white border border-red-200 rounded p-2", children: _jsx("p", { className: "text-xs font-semibold text-red-700", children: "Breaking News requested. Waiting for admin approval." }) }))] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [_jsxs("div", { className: "sm:col-span-2", children: [_jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 mb-2", children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink", children: "Upload News Images" }), _jsxs("span", { className: "text-xs text-news-slate", children: [form.images.length, "/5 image(s) selected"] })] }), _jsxs("div", { className: "border-2 border-dashed border-news-ash rounded-lg p-4 bg-gray-50", children: [_jsxs("label", { className: "flex flex-col items-center justify-center text-center cursor-pointer py-5 hover:text-news-red transition-colors", children: [_jsx("div", { className: "w-12 h-12 rounded-full bg-news-red/10 text-news-red flex items-center justify-center mb-2", children: _jsx(ImagePlus, { size: 25 }) }), _jsx("span", { className: "text-sm font-bold text-news-ink", children: "Select Multiple Images" }), _jsx("span", { className: "text-xs text-news-slate mt-1", children: "Maximum 5 images \u00B7 5 MB per image" }), _jsx("span", { className: "text-xs text-news-red font-semibold mt-2", children: "JPG \u00B7 JPEG \u00B7 PNG \u00B7 WEBP \u00B7 Max 5 MB each" }), _jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", multiple: true, onChange: onImages, className: "hidden" })] }), form.images.length > 0 && (_jsxs("div", { className: "mt-4 border-t border-news-ash pt-4", children: [_jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsx("h4", { className: "text-sm font-bold text-news-ink", children: "Selected Images" }), _jsxs("span", { className: "text-xs text-news-slate", children: [form.images.length, " selected"] })] }), _jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3", children: [form.images.map((image, index) => (_jsxs("div", { className: "relative group border border-news-ash rounded-lg overflow-hidden bg-white", children: [_jsx("img", { src: image, alt: `News image ${index + 1}`, className: "w-full h-28 object-cover" }), index === 0 && (_jsx("span", { className: "absolute left-1.5 bottom-1.5 bg-[#003478] text-white text-[10px] px-2 py-1 rounded", children: "Main Image" })), _jsx("button", { type: "button", onClick: () => removeImage(index), title: "Remove image", "aria-label": `Remove image ${index + 1}`, className: "absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow", children: _jsx(X, { size: 15 }) }), _jsxs("div", { className: "px-2 py-1.5 text-xs text-news-slate truncate", children: ["Image ", index + 1] })] }, `${index}-${image.slice(0, 30)}`))), _jsxs("label", { className: "min-h-[130px] border-2 border-dashed border-news-red/50 hover:border-news-red rounded-lg flex flex-col items-center justify-center cursor-pointer bg-news-red/5 hover:bg-news-red/10 transition-colors", children: [_jsx("div", { className: "w-9 h-9 rounded-full bg-white text-news-red flex items-center justify-center mb-1", children: _jsx(Plus, { size: 22 }) }), _jsx("span", { className: "text-xs font-bold text-news-red", children: "Add More Images" }), _jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", multiple: true, onChange: onImages, className: "hidden" })] })] }), _jsx("p", { className: "text-[11px] text-news-slate mt-3", children: "The first image will be used as the main article image. Other images will be saved as additional article images." })] })), form.images.length === 0 && (_jsx("p", { className: "text-xs text-center text-news-slate mt-1", children: "No images selected yet." }))] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Upload News Video" }), _jsxs("label", { className: "block border-2 border-dashed border-news-ash rounded-lg p-4 text-center hover:border-news-red cursor-pointer text-sm text-news-slate", children: [_jsx(Upload, { size: 20, className: "mx-auto mb-2" }), form.videoName
                                                ? `Video: ${form.videoName}`
                                                : 'Click to select video', _jsx("input", { type: "file", accept: "video/mp4,video/webm,video/quicktime", onChange: onVideo, className: "hidden" })] }), _jsx("p", { className: "text-[11px] text-news-slate mt-1", children: "MP4 \u00B7 WebM \u00B7 MOV | Maximum 50 MB | Maximum duration 2 minutes." }), _jsx("p", { className: "text-[11px] text-amber-700 mt-1", children: "Demo mode: only the video file name is saved; the video itself is not uploaded to a server." })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-1", children: "Mention Your Name in News Article?" }), _jsxs("div", { className: "border-2 border-news-ash rounded-lg p-4 bg-gray-50 h-[calc(100%-24px)]", children: [_jsx("p", { className: "text-xs text-news-slate mb-3", children: "Choose whether your name should appear below the published news article." }), _jsxs("div", { className: "flex flex-wrap gap-4", children: [_jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [_jsx("input", { type: "radio", name: "mentionReporterName", checked: form.mentionReporterName === true, onChange: () => set('mentionReporterName', true), className: "w-4 h-4 accent-[#d71920]" }), _jsx("span", { className: "text-sm font-semibold text-news-ink", children: "Yes" })] }), _jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [_jsx("input", { type: "radio", name: "mentionReporterName", checked: form.mentionReporterName === false, onChange: () => set('mentionReporterName', false), className: "w-4 h-4 accent-[#d71920]" }), _jsx("span", { className: "text-sm font-semibold text-news-ink", children: "No" })] })] }), _jsx("div", { className: "mt-3 p-2 rounded bg-white border border-news-ash", children: form.mentionReporterName ? (_jsxs("p", { className: "text-xs text-green-700 font-medium", children: [_jsx(CheckCircle2, { size: 14, className: "inline mr-1" }), "Your name (", reporter.fullName, ") will appear below the article."] })) : (_jsxs("p", { className: "text-xs text-news-red font-medium", children: [_jsx(XCircle, { size: 14, className: "inline mr-1" }), "Your name will be hidden from the published article."] })) })] })] })] }), _jsxs("div", { className: "flex flex-wrap gap-2 pt-3 border-t border-news-ash", children: [_jsxs("button", { onClick: () => save(true, 'draft'), className: "flex-1 min-w-[120px] bg-news-ash hover:bg-news-ash/70 text-news-ink font-semibold py-2.5 rounded text-sm flex items-center justify-center gap-2", children: [_jsx(Save, { size: 16 }), "Save Draft"] }), _jsxs("button", { onClick: () => setPreviewOpen(true), className: "flex-1 min-w-[120px] border-2 border-news-ink text-news-ink font-semibold py-2.5 rounded text-sm flex items-center justify-center gap-2 hover:bg-news-ink hover:text-white transition-colors", children: [_jsx(Eye, { size: 16 }), "Preview"] }), _jsxs("button", { onClick: () => save(false, 'pending'), className: "flex-1 min-w-[120px] bg-news-red hover:bg-[#d71920] text-white font-semibold py-2.5 rounded text-sm flex items-center justify-center gap-2", children: [_jsx(Send, { size: 16 }), "Submit News"] })] })] }), previewOpen && (_jsx(PreviewModal, { form: form, reporterName: reporter.fullName, onClose: () => setPreviewOpen(false) }))] }));
}
// --------------------------------------------------
// PREVIEW MODAL - ENGLISH, TELUGU, HINDI
// --------------------------------------------------
function PreviewModal({ form, reporterName, onClose }) {
    const previewImages = form.images?.length > 0
        ? form.images
        : form.image
            ? [form.image]
            : [];
    return (_jsx("div", { className: "fixed inset-0 bg-black/60 z-[60] flex items-start justify-center p-4 overflow-auto", onClick: onClose, children: _jsxs("div", { className: "bg-white rounded-lg max-w-3xl w-full my-8", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "flex items-center justify-between p-4 border-b border-news-ash", children: [_jsxs("h3", { className: "font-headline text-lg font-bold flex items-center gap-2", children: [_jsx(Eye, { size: 18 }), "News Preview"] }), _jsx("button", { onClick: onClose, className: "text-news-slate hover:text-news-ink", children: _jsx(X, { size: 20 }) })] }), _jsxs("div", { className: "p-6", children: [_jsx("div", { className: "text-xs uppercase tracking-wider text-news-red font-bold mb-1", children: form.category }), form.isBreakingNews && (_jsx("div", { className: "mb-3", children: _jsxs("span", { className: "inline-flex items-center gap-1.5 bg-red-100 text-red-700 text-xs font-bold px-3 py-1.5 rounded", children: [_jsx(AlertCircle, { size: 14 }), "BREAKING NEWS REQUESTED"] }) })), previewImages.length > 0 && (_jsxs("div", { className: "mt-4 space-y-3", children: [_jsx("img", { src: previewImages[0], alt: "Main news image", className: "w-full max-h-[420px] object-cover rounded" }), previewImages.length > 1 && (_jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: previewImages.slice(1).map((image, index) => (_jsx("img", { src: image, alt: `Additional news image ${index + 2}`, className: "w-full h-36 object-cover rounded" }, index))) }))] })), _jsxs("div", { className: "mt-5 border rounded-lg p-4", children: [_jsx("h3", { className: "font-bold text-lg mb-3 text-blue-700", children: "English Article" }), _jsx("h1", { className: "font-headline text-2xl font-bold text-news-ink", children: form.headline || '(headline)' }), form.summary && (_jsx("p", { className: "text-news-slate mt-2", children: form.summary })), _jsx("div", { className: "whitespace-pre-wrap mt-4 text-news-ink", children: form.content || '(no content)' })] }), (form.translations?.te?.headline ||
                            form.translations?.te?.summary ||
                            form.translations?.te?.content) && (_jsxs("div", { className: "mt-5 border border-green-200 rounded-lg p-4", children: [_jsx("h3", { className: "font-bold text-lg text-green-700 mb-3", children: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 - Telugu Article" }), _jsx("h2", { className: "font-headline text-xl font-bold text-news-ink", children: form.translations.te.headline }), form.translations.te.summary && (_jsx("p", { className: "text-news-slate mt-2", children: form.translations.te.summary })), _jsx("div", { className: "whitespace-pre-wrap mt-4 text-news-ink", children: form.translations.te.content })] })), (form.translations?.hi?.headline ||
                            form.translations?.hi?.summary ||
                            form.translations?.hi?.content) && (_jsxs("div", { className: "mt-5 border border-orange-200 rounded-lg p-4", children: [_jsx("h3", { className: "font-bold text-lg text-orange-700 mb-3", children: "\u0939\u093F\u0928\u094D\u0926\u0940 - Hindi Article" }), _jsx("h2", { className: "font-headline text-xl font-bold text-news-ink", children: form.translations.hi.headline }), form.translations.hi.summary && (_jsx("p", { className: "text-news-slate mt-2", children: form.translations.hi.summary })), _jsx("div", { className: "whitespace-pre-wrap mt-4 text-news-ink", children: form.translations.hi.content })] })), _jsxs("div", { className: "text-xs text-news-slate mt-4 border-y border-news-ash py-2", children: [form.mentionReporterName && (_jsxs("span", { className: "font-semibold", children: ["Reported by: ", reporterName, " \u00B7", ' '] })), formatDateTime(new Date().toISOString())] })] })] }) }));
}
// --------------------------------------------------
// SUBMISSION LIST
// --------------------------------------------------
function SubmissionList({ subs, onEdit, onDelete, onPublish, }) {
    if (subs.length === 0) {
        return (_jsx("div", { className: "text-center py-12 text-news-slate border border-dashed border-news-ash rounded-lg", children: "Nothing here yet." }));
    }
    const sorted = [...subs].sort((a, b) => +new Date(b.date) - +new Date(a.date));
    return (_jsx("div", { className: "space-y-3", children: sorted.map((s) => {
            const images = s.images?.length > 0
                ? s.images
                : s.image
                    ? [s.image]
                    : [];
            return (_jsxs("div", { className: "border border-news-ash rounded-lg p-4", children: [_jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [_jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("h3", { className: "font-headline text-lg font-bold text-news-ink", children: s.headline }), _jsx("p", { className: "text-sm text-news-slate line-clamp-2", children: s.summary }), _jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-news-slate mt-2", children: [_jsx("span", { className: "bg-[#d71920]/10 text-news-red font-semibold px-2 py-0.5 rounded", children: s.category }), s.isBreakingNews === true && (_jsxs("span", { className: "bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded flex items-center gap-1", children: [_jsx(AlertCircle, { size: 12 }), "Breaking News"] })), _jsxs("span", { children: [s.location, " \u00B7 ", s.district] }), _jsx("span", { children: formatDate(s.date) }), images.length > 0 && (_jsxs("span", { className: "flex items-center gap-1", children: [_jsx(ImagePlus, { size: 13 }), images.length, " image(s)"] })), _jsxs("span", { className: `font-semibold ${s.mentionReporterName === false
                                                    ? 'text-news-red'
                                                    : 'text-green-700'}`, children: ["Reporter name: ", s.mentionReporterName === false ? 'Hidden' : 'Visible'] }), s.translations?.te?.headline && (_jsx("span", { className: "text-green-700 font-semibold", children: "Telugu available" })), s.translations?.hi?.headline && (_jsx("span", { className: "text-orange-700 font-semibold", children: "Hindi available" }))] })] }), _jsx(StatusBadge, { status: s.status, draft: s.isDraft })] }), images.length > 0 && (_jsxs("div", { className: "flex gap-2 mt-3 overflow-x-auto", children: [images.slice(0, 5).map((image, index) => (_jsx("img", { src: image, alt: `News image ${index + 1}`, className: "w-16 h-16 rounded object-cover border border-news-ash shrink-0" }, index))), images.length > 5 && (_jsxs("div", { className: "w-16 h-16 rounded bg-news-ash flex items-center justify-center text-xs font-bold text-news-slate shrink-0", children: ["+", images.length - 5] }))] })), _jsxs("div", { className: "flex flex-wrap gap-2 mt-3 pt-3 border-t border-news-ash", children: [_jsxs("button", { onClick: () => onEdit(s), className: "text-xs font-semibold text-news-ink hover:text-news-red flex items-center gap-1", children: [_jsx(Edit3, { size: 14 }), "Edit"] }), _jsxs("button", { onClick: () => onDelete(s.id), className: "text-xs font-semibold text-news-red hover:underline flex items-center gap-1", children: [_jsx(Trash2, { size: 14 }), "Delete"] }), s.status === 'pending' && (_jsxs("span", { className: "text-xs text-amber-700 font-semibold flex items-center gap-1 ml-auto", children: [_jsx(Clock, { size: 14 }), "Waiting for Admin Approval"] })), s.status === 'published' && (_jsxs("span", { className: "text-xs text-green-700 font-semibold flex items-center gap-1 ml-auto", children: [_jsx(CheckCircle2, { size: 14 }), "Live on public feed"] })), s.status === 'rejected' && (_jsxs("span", { className: "text-xs text-red-700 font-semibold flex items-center gap-1 ml-auto", children: [_jsx(XCircle, { size: 14 }), "Rejected by Admin"] }))] })] }, s.id));
        }) }));
}
// --------------------------------------------------
// PUBLISH SUBMISSION
// --------------------------------------------------
function publishSubmission(s) {
    const publishedSubmission = {
        ...s,
        status: 'published',
        isDraft: false,
    };
    updateSubmission(publishedSubmission);
    const allImages = s.images?.length > 0
        ? s.images
        : s.image
            ? [s.image]
            : [];
    const mentionReporterName = s.mentionReporterName !== false;
    const article = {
        id: `pub-${s.id}`,
        headline: s.headline,
        summary: s.summary,
        content: s.content,
        // Preserve all article translations
        translations: s.translations,
        category: s.category,
        breaking: s.isBreakingNews === true,
        isBreakingNews: s.isBreakingNews === true,
        reporter: mentionReporterName ? s.reporterName : '',
        reporterName: mentionReporterName ? s.reporterName : '',
        showReporterName: mentionReporterName,
        mentionReporterName,
        date: s.date,
        location: s.location,
        district: s.district,
        image: allImages[0] ||
            'https://images.pexels.com/photos/36376215/pexels-photo-36376215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        images: allImages,
        status: 'published',
    };
    saveCustomArticle(article);
}
// --------------------------------------------------
// REPORTER PROFILE
// --------------------------------------------------
function ReporterProfile() {
    const { currentReporter, refreshSession, showToast } = useApp();
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({
        fullName: currentReporter?.fullName || '',
        email: currentReporter?.email || '',
        mobile: currentReporter?.mobile || '',
        district: currentReporter?.district || '',
        address: currentReporter?.address || '',
    });

    if (!currentReporter) return null;

    const handleChange = (field, value) => {
        setForm((previous) => ({ ...previous, [field]: value }));
    };

    const handleCancel = () => {
        setForm({
            fullName: currentReporter.fullName || '',
            email: currentReporter.email || '',
            mobile: currentReporter.mobile || '',
            district: currentReporter.district || '',
            address: currentReporter.address || '',
        });
        setIsEditing(false);
    };

    const handleSave = () => {
        if (!form.fullName.trim() || !form.email.trim() ||
            !form.mobile.trim() || !form.address.trim()) {
            showToast('Please fill in all required fields');
            return;
        }

        updateReporter({
            ...currentReporter,
            fullName: form.fullName.trim(),
            email: form.email.trim(),
            mobile: form.mobile.trim(),
            district: form.district,
            address: form.address.trim(),
        });
        refreshSession();
        setIsEditing(false);
        showToast('Profile updated successfully');
    };

    const fieldClass = 'w-full border border-news-ash rounded px-3 py-2 text-sm focus:outline-none focus:border-news-red';

    return (
        <div>
            <div className="flex items-center justify-between gap-3 mb-5">
                <h2 className="font-headline text-xl font-bold">Reporter Profile</h2>
                {!isEditing && (
                    <button type="button" onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2 px-3 py-2 rounded bg-[#003478] text-white text-sm font-semibold hover:bg-[#d71920]">
                        <Edit3 size={16} /> Edit Profile
                    </button>
                )}
            </div>

            <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-[#d71920] flex items-center justify-center text-white text-2xl font-bold overflow-hidden shrink-0">
                    {currentReporter.photo ? (
                        <img src={currentReporter.photo} alt="Reporter" className="w-full h-full object-cover" />
                    ) : currentReporter.fullName?.[0]}
                </div>
                <div>
                    <h3 className="font-headline text-xl font-bold">{currentReporter.fullName}</h3>
                    <p className="text-sm text-news-slate">{currentReporter.reporterId}</p>
                </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <ProfileField label="Full Name">
                    {isEditing ? <input className={fieldClass} value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} /> : currentReporter.fullName}
                </ProfileField>
                <ProfileField label="Email">
                    {isEditing ? <input type="email" className={fieldClass} value={form.email} onChange={(e) => handleChange('email', e.target.value)} /> : currentReporter.email}
                </ProfileField>
                <ProfileField label="Mobile">
                    {isEditing ? <input type="tel" className={fieldClass} value={form.mobile} onChange={(e) => handleChange('mobile', e.target.value)} /> : currentReporter.mobile}
                </ProfileField>
                <ProfileField label="District">
                    {isEditing ? (
                        <select className={fieldClass} value={form.district} onChange={(e) => handleChange('district', e.target.value)}>
                            {DISTRICTS.map((district) => <option key={district} value={district}>{district}</option>)}
                        </select>
                    ) : currentReporter.district}
                </ProfileField>
                <ProfileField label="Address">
                    {isEditing ? <textarea rows={3} className={fieldClass} value={form.address} onChange={(e) => handleChange('address', e.target.value)} /> : currentReporter.address}
                </ProfileField>
                <ProfileField label="Reporter ID">{currentReporter.reporterId}</ProfileField>
                <ProfileField label="ID Document">{currentReporter.idDocumentName || '—'}</ProfileField>
                <ProfileField label="Verification Status">{currentReporter.verificationStatus}</ProfileField>
            </dl>

            {isEditing && (
                <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-news-ash">
                    <button type="button" onClick={handleCancel} className="flex items-center gap-2 px-4 py-2 border border-news-ash rounded text-sm font-semibold">
                        <X size={16} /> Cancel
                    </button>
                    <button type="button" onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-[#003478] hover:bg-[#d71920] text-white rounded text-sm font-semibold">
                        <Save size={16} /> Save Changes
                    </button>
                </div>
            )}
        </div>
    );
}

function ProfileField({ label, children }) {
    return (
        <div className="border-b border-news-ash pb-3 min-w-0">
            <dt className="text-xs uppercase tracking-wider text-news-slate font-semibold mb-2">{label}</dt>
            <dd className="text-sm text-news-ink font-medium break-words">{children || '—'}</dd>
        </div>
    );
}

// --------------------------------------------------
// VERIFICATION PANEL
// --------------------------------------------------
function VerificationPanel() {
    const { currentReporter, showToast, refreshSession } = useApp();
    if (!currentReporter) return null;

    const r = currentReporter;
    const order = ['Pending Verification', 'Under Review', 'Approved'];
    const idx = order.indexOf(r.verificationStatus);
    const documentPreview = r.idDocumentPreview;
    const hasViewableDocument = typeof documentPreview === 'string' &&
        documentPreview.startsWith('data:') && documentPreview.includes('base64,');

    const viewDocument = () => {
        if (!hasViewableDocument) {
            showToast('Document preview is unavailable. Please upload the document again.');
            return;
        }
        const link = document.createElement('a');
        link.href = documentPreview;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div>
            <h2 className="font-headline text-xl font-bold mb-4">Verification Status</h2>
            <div className="bg-amber-50 border border-amber-200 rounded p-3 mb-4 flex items-start gap-2">
                <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800"><strong>Demo:</strong> Verification status simulation is enabled. In production, only an authorized admin should approve reporter verification.</p>
            </div>

            <div className="bg-white border-2 border-news-ash rounded-lg p-5">
                <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck size={28} className="text-news-red" />
                    <div>
                        <div className="text-xs uppercase tracking-wider text-news-slate">Current Status</div>
                        <div className="font-headline text-lg font-bold text-news-ink">{r.verificationStatus}</div>
                    </div>
                </div>

                <div className="border-t border-news-ash pt-4 mt-3">
                    <h3 className="text-sm font-bold text-news-ink mb-3">Submitted Documents</h3>
                    {r.idDocumentName ? (
                        <div className="flex flex-wrap items-center justify-between gap-3 border border-news-ash rounded-lg p-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded bg-blue-50 flex items-center justify-center text-[#003478]"><FileText size={22} /></div>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-news-ink break-all">{r.idDocumentName}</p>
                                    <p className="text-xs text-news-slate">{r.idDocumentType || 'Identity Document'}</p>
                                </div>
                            </div>
                            <button type="button" onClick={viewDocument} disabled={!hasViewableDocument}
                                className="flex items-center gap-2 px-3 py-2 rounded bg-[#003478] text-white text-xs font-semibold hover:bg-[#d71920] disabled:opacity-40 disabled:cursor-not-allowed">
                                <Eye size={15} /> View Document
                            </button>
                            {!hasViewableDocument && <p className="w-full text-xs text-amber-700">This document was saved before document preview was enabled. Please upload it again during registration.</p>}
                        </div>
                    ) : (
                        <p className="text-sm text-news-slate">No identity document uploaded.</p>
                    )}
                </div>

                {r.photo && (
                    <div className="border-t border-news-ash pt-4 mt-4">
                        <p className="text-sm font-bold text-news-ink mb-2">Reporter Photo</p>
                        <img src={r.photo} alt="Reporter verification" className="w-24 h-24 rounded-lg object-cover border border-news-ash" />
                    </div>
                )}
            </div>

            {r.verificationStatus !== 'Approved' && (
                <button onClick={() => {
                    const nr = { ...r, verificationStatus: order[Math.min(idx + 1, 2)] };
                    updateReporter(nr);
                    refreshSession();
                    showToast('Status advanced (simulated)');
                }} className="mt-4 w-full bg-news-ink hover:bg-[#d71920] text-white py-2.5 rounded font-semibold text-sm">
                    Simulate Next Verification Step
                </button>
            )}
        </div>
    );
}
// --------------------------------------------------
// NOT APPROVED SCREEN
// --------------------------------------------------
function NotApproved({ reporter }) {
    const { navigate, refreshSession, showToast } = useApp();
    const color = statusColor(reporter.verificationStatus);
    return (_jsx("div", { className: "max-w-lg mx-auto px-4 py-10", children: _jsxs("div", { className: "bg-white rounded-lg shadow-card p-6 text-center", children: [_jsx("div", { className: `w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${color.icon}`, children: reporter.verificationStatus === 'Rejected' ? (_jsx(XCircle, { size: 36, className: "text-news-red" })) : (_jsx(Clock, { size: 36, className: "text-amber-600" })) }), _jsx("h1", { className: "font-headline text-2xl font-bold text-news-ink", children: reporter.verificationStatus }), _jsx("p", { className: "text-sm text-news-slate mt-2 mb-5", children: reporter.verificationStatus === 'Rejected'
                        ? 'Your reporter application was not approved. Please contact the MSR NEWS desk.'
                        : 'Your reporter account is awaiting verification. Dashboard access will open once your account is approved.' }), reporter.verificationStatus !== 'Approved' &&
                    reporter.verificationStatus !== 'Rejected' && (_jsx("button", { onClick: () => {
                        const order = [
                            'Pending Verification',
                            'Under Review',
                            'Approved',
                        ];
                        const idx = order.indexOf(reporter.verificationStatus);
                        const next = order[Math.min(idx + 1, 2)];
                        updateReporter({
                            ...reporter,
                            verificationStatus: next,
                        });
                        refreshSession();
                        showToast(`Status advanced to: ${next}`);
                        if (next === 'Approved') {
                            setTimeout(() => window.location.reload(), 600);
                        }
                        else {
                            window.location.reload();
                        }
                    }, className: "w-full bg-news-ink hover:bg-[#d71920] text-white py-2.5 rounded font-semibold text-sm mb-3", children: "Simulate Next Verification Step" })), _jsx("button", { onClick: () => navigate({ name: 'home' }), className: "w-full border-2 border-news-ash rounded py-2.5 font-semibold text-sm text-news-ink hover:bg-news-ash/40", children: "Back to Home" })] }) }));
}
// --------------------------------------------------
// STATUS COLORS
// --------------------------------------------------
function statusColor(s) {
    if (s === 'Approved') {
        return { icon: 'bg-green-100' };
    }
    if (s === 'Rejected') {
        return { icon: 'bg-news-red/10' };
    }
    if (s === 'Under Review') {
        return { icon: 'bg-blue-100' };
    }
    return { icon: 'bg-amber-100' };
}
// --------------------------------------------------
// INPUT STYLE
// --------------------------------------------------
const inputCls = 'w-full px-3 py-2.5 border-2 border-news-ash rounded text-sm focus:outline-none focus:border-news-red transition-colors bg-white';
// Re-exports to avoid unused warnings
export const _u = {
    Newspaper,
    LayoutDashboard,
    User,
    ShieldCheck,
    FilePlus2,
    FileText,
    CheckCircle2,
    Clock,
    XCircle,
    LogOut,
    Eye,
    Trash2,
    Edit3,
    Send,
    Save,
    X,
    AlertCircle,
};
