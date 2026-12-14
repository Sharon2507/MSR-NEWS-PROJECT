import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { Search, Plus, CheckCircle, XCircle, Trash2, Edit, Filter, Users, UserCheck, ShieldCheck, Inbox, FileEdit, Radio, Folder, MapPin, Bell, BarChart3, History, Eye, RefreshCw, Save, X, Newspaper, Image as ImageIcon, Video, } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { loadUsers, saveUsers, loadReporters, saveReporters, loadNotifications, saveNotifications, loadSubmissions, updateSubmission, deleteSubmission, genId, } from '../../storage';
// --------------------------------------------------
// MODULE CONFIGURATION
// --------------------------------------------------
const config = {
    categories: {
        title: 'Category Management',
        description: 'Manage MSR NEWS categories.',
        icon: Folder,
        columns: ['Category', 'Description', 'Status'],
        samples: [
            { id: 'cat-1', name: 'Local News', detail: 'Local area news', status: 'Active' },
            { id: 'cat-2', name: 'District News', detail: 'District-level news', status: 'Active' },
            { id: 'cat-3', name: 'Politics', detail: 'Political news', status: 'Active' },
            { id: 'cat-4', name: 'Sports', detail: 'Sports updates', status: 'Active' },
            { id: 'cat-5', name: 'Business', detail: 'Business updates', status: 'Active' },
            { id: 'cat-6', name: 'Finance', detail: 'Financial news', status: 'Active' },
            { id: 'cat-7', name: 'Education', detail: 'Education updates', status: 'Active' },
            { id: 'cat-8', name: 'Health', detail: 'Health news', status: 'Active' },
            { id: 'cat-9', name: 'Entertainment', detail: 'Entertainment news', status: 'Active' },
            { id: 'cat-10', name: 'Cinema', detail: 'Cinema updates', status: 'Active' },
            { id: 'cat-11', name: 'Technology', detail: 'Technology updates', status: 'Active' },
        ],
    },
    locations: {
        title: 'Location Management',
        description: 'Manage states, districts and cities.',
        icon: MapPin,
        columns: ['Location', 'Location Type', 'Status'],
        samples: [
            { id: 'loc-1', name: 'Telangana', detail: 'State', status: 'Active' },
            { id: 'loc-2', name: 'Andhra Pradesh', detail: 'State', status: 'Active' },
            { id: 'loc-3', name: 'Hyderabad', detail: 'District', status: 'Active' },
            { id: 'loc-4', name: 'Warangal', detail: 'District', status: 'Active' },
            { id: 'loc-5', name: 'Visakhapatnam', detail: 'District', status: 'Active' },
        ],
    },
};
const STORAGE_PREFIX = 'msr_admin_module_';
const DEFAULT_IMAGE = 'https://images.pexels.com/photos/36376215/pexels-photo-36376215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
// --------------------------------------------------
// COMMON HELPERS
// --------------------------------------------------
function normalizeStatus(status) {
    return String(status || 'pending').trim().toLowerCase();
}
function readModuleData(module, fallback = []) {
    try {
        const saved = localStorage.getItem(STORAGE_PREFIX + module);
        return saved
            ? JSON.parse(saved)
            : fallback;
    }
    catch {
        return fallback;
    }
}
function writeModuleData(module, data) {
    try {
        localStorage.setItem(STORAGE_PREFIX + module, JSON.stringify(data));
    }
    catch (error) {
        console.error('Unable to save module data:', error);
    }
}
function getStatusColor(status) {
    const value = normalizeStatus(status);
    if ([
        'active',
        'approved',
        'published',
        'sent',
        'completed',
    ].includes(value)) {
        return 'bg-green-50 text-green-700';
    }
    if ([
        'rejected',
        'blocked',
        'inactive',
        'disabled',
    ].includes(value)) {
        return 'bg-red-50 text-red-600';
    }
    return 'bg-orange-50 text-orange-700';
}
function formatDate(value) {
    if (!value)
        return 'Not available';
    const date = new Date(value);
    if (Number.isNaN(date.getTime()))
        return value;
    return date.toLocaleDateString('en-IN');
}
function getReporterStatus(reporter) {
    return (reporter.verificationStatus ||
        reporter.kycStatus ||
        reporter.status ||
        'Pending Verification');
}
function isReporterPending(reporter) {
    const status = normalizeStatus(getReporterStatus(reporter));
    return (status === 'pending' ||
        status === 'pending verification' ||
        status === 'under review');
}
function isPublished(item) {
    return (normalizeStatus(item.status) === 'published' &&
        !item.isDraft);
}
function isPending(item) {
    return (normalizeStatus(item.status) === 'pending' &&
        !item.isDraft);
}
function isRejected(item) {
    return normalizeStatus(item.status) === 'rejected';
}
export function AdminModulePage({ module, }) {
    switch (module) {
        case 'newsQueue':
            return _jsx(NewsQueuePage, {});
        case 'editor':
            return _jsx(EditorWorkspace, {});
        case 'breakingNews':
            return _jsx(BreakingNewsPage, {});
        case 'analytics':
            return _jsx(AnalyticsPage, {});
        case 'auditLog':
            return _jsx(AuditLogPage, {});
        case 'users':
            return _jsx(UsersPage, {});
        case 'reporters':
            return _jsx(ReportersPage, {});
        case 'kyc':
            return _jsx(KYCPage, {});
        case 'notifications':
            return _jsx(NotificationsPage, {});
        case 'categories':
        case 'locations':
            return _jsx(SettingsManagementPage, { module: module });
        default:
            return (_jsx(AdminLayout, { children: _jsxs("div", { className: "rounded-2xl bg-white p-8 text-center", children: [_jsx("h2", { className: "text-xl font-bold text-[#102B55]", children: "Module not found" }), _jsx("p", { className: "mt-2 text-sm text-gray-500", children: "Please select a valid administration module." })] }) }));
    }
}
// --------------------------------------------------
// COMMON PAGE HEADER
// --------------------------------------------------
function PageHeader({ title, description, icon: Icon, children, }) {
    return (_jsxs("div", { className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-center", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-gray-500", children: [_jsx(Icon, { size: 17 }), "Administration / ", title] }), _jsx("h1", { className: "mt-2 text-2xl font-black text-[#102B55]", children: title }), _jsx("p", { className: "mt-1 text-sm text-gray-500", children: description })] }), children] }));
}
// --------------------------------------------------
// STAT CARD
// --------------------------------------------------
function StatCard({ title, value, color = 'text-[#102B55]', }) {
    return (_jsxs("div", { className: "rounded-2xl border border-gray-100 bg-white p-5 shadow-sm", children: [_jsx("p", { className: "text-sm text-gray-500", children: title }), _jsx("h2", { className: `mt-2 text-3xl font-black ${color}`, children: value })] }));
}
// --------------------------------------------------
// SEARCH BOX
// --------------------------------------------------
function SearchBox({ value, onChange, placeholder = 'Search records...', }) {
    return (_jsxs("div", { className: "flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3", children: [_jsx(Search, { size: 18, className: "text-gray-400" }), _jsx("input", { value: value, onChange: (event) => onChange(event.target.value), placeholder: placeholder, className: "w-full text-sm outline-none" }), _jsx(Filter, { size: 16, className: "text-gray-400" })] }));
}
// --------------------------------------------------
// USERS MANAGEMENT
// --------------------------------------------------
function UsersPage() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const refresh = () => {
        setUsers(loadUsers());
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        window.addEventListener('storage', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
            window.removeEventListener('storage', refresh);
        };
    }, []);
    const updateStatus = (user, status) => {
        const updated = users.map((item) => item.id === user.id
            ? { ...item, status }
            : item);
        saveUsers(updated);
        setUsers(updated);
    };
    const filtered = users.filter((user) => [
        user.fullName,
        user.name,
        user.email,
        user.mobile,
        user.status,
    ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()));
    const activeUsers = users.filter((user) => normalizeStatus(user.status || 'Active') !== 'blocked').length;
    const blockedUsers = users.filter((user) => normalizeStatus(user.status) === 'blocked').length;
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "User Management", description: "Manage registered MSR NEWS readers and their accounts.", icon: Users }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsx(StatCard, { title: "Total Users", value: users.length }), _jsx(StatCard, { title: "Active Users", value: activeUsers, color: "text-green-600" }), _jsx(StatCard, { title: "Blocked Users", value: blockedUsers, color: "text-red-600" })] }), _jsxs("section", { className: "overflow-hidden rounded-2xl border bg-white shadow-sm", children: [_jsx("div", { className: "border-b p-5", children: _jsx(SearchBox, { value: search, onChange: setSearch }) }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full min-w-[700px] text-left", children: [_jsx("thead", { className: "bg-gray-50 text-xs uppercase text-gray-500", children: _jsxs("tr", { children: [_jsx("th", { className: "p-4", children: "User Details" }), _jsx("th", { className: "p-4", children: "Email" }), _jsx("th", { className: "p-4", children: "Mobile" }), _jsx("th", { className: "p-4", children: "Status" }), _jsx("th", { className: "p-4 text-right", children: "Actions" })] }) }), _jsxs("tbody", { children: [filtered.map((user) => (_jsxs("tr", { className: "border-t", children: [_jsx("td", { className: "p-4 font-semibold", children: user.fullName || user.name || 'Unnamed User' }), _jsx("td", { className: "p-4 text-sm text-gray-500", children: user.email || '-' }), _jsx("td", { className: "p-4 text-sm text-gray-500", children: user.mobile || user.phone || '-' }), _jsx("td", { className: "p-4", children: _jsx("span", { className: `rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(user.status || 'Active')}`, children: user.status || 'Active' }) }), _jsx("td", { className: "p-4", children: _jsxs("div", { className: "flex justify-end gap-2", children: [_jsx("button", { onClick: () => updateStatus(user, 'Active'), title: "Activate user", className: "rounded-lg bg-green-50 p-2 text-green-700", children: _jsx(CheckCircle, { size: 17 }) }), _jsx("button", { onClick: () => updateStatus(user, 'Blocked'), title: "Block user", className: "rounded-lg bg-red-50 p-2 text-red-600", children: _jsx(XCircle, { size: 17 }) })] }) })] }, user.id))), filtered.length === 0 && (_jsx(EmptyRow, { message: "No registered users found.", colSpan: 5 }))] })] }) })] })] }) }));
}
// --------------------------------------------------
// REPORTER MANAGEMENT
// --------------------------------------------------
function ReportersPage() {
    const [reporters, setReporters] = useState([]);
    const [search, setSearch] = useState('');
    const refresh = () => {
        setReporters(loadReporters());
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        window.addEventListener('storage', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
            window.removeEventListener('storage', refresh);
        };
    }, []);
    const updateStatus = (reporter, status) => {
        const updated = reporters.map((item) => item.id === reporter.id
            ? {
                ...item,
                verificationStatus: status,
                ...(status === 'Approved' && !item.reporterId
                    ? { reporterId: `MSR-REP-${Date.now()}` }
                    : {}),
            }
            : item);
        saveReporters(updated);
        setReporters(updated);
    };
    const filtered = reporters.filter((reporter) => [
        reporter.fullName,
        reporter.name,
        reporter.email,
        reporter.mobile,
        reporter.district,
        reporter.reporterId,
        getReporterStatus(reporter),
    ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()));
    const approved = reporters.filter((reporter) => normalizeStatus(getReporterStatus(reporter)) === 'approved').length;
    const pending = reporters.filter(isReporterPending).length;
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "Reporter Management", description: "Review reporter applications and manage reporter accounts.", icon: UserCheck }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsx(StatCard, { title: "Total Reporters", value: reporters.length }), _jsx(StatCard, { title: "Approved Reporters", value: approved, color: "text-green-600" }), _jsx(StatCard, { title: "Pending Applications", value: pending, color: "text-orange-500" })] }), _jsxs("section", { className: "overflow-hidden rounded-2xl border bg-white shadow-sm", children: [_jsx("div", { className: "border-b p-5", children: _jsx(SearchBox, { value: search, onChange: setSearch, placeholder: "Search reporter, email or district..." }) }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full min-w-[850px] text-left", children: [_jsx("thead", { className: "bg-gray-50 text-xs uppercase text-gray-500", children: _jsxs("tr", { children: [_jsx("th", { className: "p-4", children: "Reporter" }), _jsx("th", { className: "p-4", children: "Contact" }), _jsx("th", { className: "p-4", children: "District" }), _jsx("th", { className: "p-4", children: "Reporter ID" }), _jsx("th", { className: "p-4", children: "Status" }), _jsx("th", { className: "p-4 text-right", children: "Actions" })] }) }), _jsxs("tbody", { children: [filtered.map((reporter) => {
                                                const status = getReporterStatus(reporter);
                                                return (_jsxs("tr", { className: "border-t", children: [_jsxs("td", { className: "p-4", children: [_jsx("p", { className: "font-semibold", children: reporter.fullName || reporter.name || 'Unnamed Reporter' }), _jsx("p", { className: "text-xs text-gray-400", children: formatDate(reporter.createdAt) })] }), _jsxs("td", { className: "p-4 text-sm text-gray-500", children: [_jsx("p", { children: reporter.email || '-' }), _jsx("p", { children: reporter.mobile || '-' })] }), _jsx("td", { className: "p-4 text-sm", children: reporter.district || '-' }), _jsx("td", { className: "p-4 text-sm font-semibold text-[#102B55]", children: reporter.reporterId || 'Not assigned' }), _jsx("td", { className: "p-4", children: _jsx("span", { className: `rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(status)}`, children: status }) }), _jsx("td", { className: "p-4", children: _jsxs("div", { className: "flex justify-end gap-2", children: [_jsx("button", { onClick: () => updateStatus(reporter, 'Approved'), title: "Approve reporter", className: "rounded-lg bg-green-50 p-2 text-green-700", children: _jsx(CheckCircle, { size: 17 }) }), _jsx("button", { onClick: () => updateStatus(reporter, 'Rejected'), title: "Reject reporter", className: "rounded-lg bg-red-50 p-2 text-red-600", children: _jsx(XCircle, { size: 17 }) }), _jsx("button", { onClick: () => updateStatus(reporter, 'Pending Verification'), title: "Set pending", className: "rounded-lg bg-orange-50 p-2 text-orange-600", children: _jsx(RefreshCw, { size: 17 }) })] }) })] }, reporter.id));
                                            }), filtered.length === 0 && (_jsx(EmptyRow, { message: "No reporter records found.", colSpan: 6 }))] })] }) })] })] }) }));
}
// --------------------------------------------------
// KYC VERIFICATION
// --------------------------------------------------
function KYCPage() {
    const [reporters, setReporters] = useState([]);
    const [search, setSearch] = useState('');
    const refresh = () => {
        setReporters(loadReporters());
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        window.addEventListener('storage', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
            window.removeEventListener('storage', refresh);
        };
    }, []);
    const updateKYC = (reporter, status) => {
        const updated = reporters.map((item) => item.id === reporter.id
            ? {
                ...item,
                verificationStatus: status,
                ...(status === 'Approved' && !item.reporterId
                    ? { reporterId: `MSR-REP-${Date.now()}` }
                    : {}),
            }
            : item);
        saveReporters(updated);
        setReporters(updated);
    };
    const getDocumentName = (reporter) => reporter.documentType ||
        reporter.kycDocumentType ||
        reporter.idProofType ||
        reporter.documentName ||
        reporter.idDocumentName ||
        'Document details not provided';
    const getDocumentUrl = (reporter) => reporter.documentUrl ||
        reporter.kycDocumentUrl ||
        reporter.idProofUrl ||
        reporter.documentImage ||
        reporter.idDocumentPreview ||
        '';
    const filtered = reporters.filter((reporter) => [
        reporter.fullName,
        reporter.name,
        reporter.email,
        reporter.district,
        getDocumentName(reporter),
        getReporterStatus(reporter),
    ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()));
    const pending = reporters.filter(isReporterPending).length;
    const approved = reporters.filter((reporter) => normalizeStatus(getReporterStatus(reporter)) === 'approved').length;
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "KYC Verification", description: "Review identity documents submitted by registered reporters.", icon: ShieldCheck }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsx(StatCard, { title: "Total Applications", value: reporters.length }), _jsx(StatCard, { title: "Pending Verification", value: pending, color: "text-orange-500" }), _jsx(StatCard, { title: "Verified Reporters", value: approved, color: "text-green-600" })] }), _jsxs("section", { className: "overflow-hidden rounded-2xl border bg-white shadow-sm", children: [_jsx("div", { className: "border-b p-5", children: _jsx(SearchBox, { value: search, onChange: setSearch, placeholder: "Search applicant or document..." }) }), _jsxs("div", { className: "divide-y", children: [filtered.map((reporter) => {
                                    const document = getDocumentName(reporter);
                                    const documentUrl = getDocumentUrl(reporter);
                                    const status = getReporterStatus(reporter);
                                    return (_jsxs("div", { className: "flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-bold text-[#102B55]", children: reporter.fullName || reporter.name }), _jsxs("p", { className: "mt-1 text-sm text-gray-500", children: [reporter.email || '-', " | ", reporter.mobile || '-'] }), _jsxs("div", { className: "mt-2 flex flex-wrap gap-2 text-xs", children: [_jsxs("span", { className: "rounded-lg bg-blue-50 px-3 py-1 text-blue-700", children: ["Document: ", document] }), _jsxs("span", { className: "rounded-lg bg-gray-100 px-3 py-1 text-gray-600", children: ["District: ", reporter.district || '-'] }), _jsx("span", { className: `rounded-lg px-3 py-1 ${getStatusColor(status)}`, children: status })] }), reporter.documentNumber && (_jsxs("p", { className: "mt-2 text-xs text-gray-500", children: ["Document number: ", reporter.documentNumber] }))] }), _jsxs("div", { className: "flex flex-wrap gap-2", children: [documentUrl ? (_jsxs("a", { href: documentUrl, target: "_blank", rel: "noreferrer", className: "flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold text-[#102B55]", children: [_jsx(Eye, { size: 16 }), "View Document"] })) : (_jsx("span", { className: "rounded-xl bg-gray-100 px-3 py-2 text-xs text-gray-500", children: "No document URL saved" })), _jsx("button", { onClick: () => updateKYC(reporter, 'Approved'), className: "rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white", children: "Verify" }), _jsx("button", { onClick: () => updateKYC(reporter, 'Rejected'), className: "rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600", children: "Reject" })] })] }, reporter.id));
                                }), filtered.length === 0 && (_jsx("div", { className: "p-12 text-center text-sm text-gray-500", children: "No reporter applications found." }))] })] })] }) }));
}
// --------------------------------------------------
// NEWS QUEUE
// --------------------------------------------------
function NewsQueuePage() {
    const [submissions, setSubmissions] = useState([]);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [selected, setSelected] = useState(null);
    const refresh = () => {
        try {
            setSubmissions(loadSubmissions());
        }
        catch (error) {
            console.error('Unable to load submissions:', error);
            setSubmissions([]);
        }
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        window.addEventListener('storage', refresh);
        const interval = window.setInterval(refresh, 2000);
        return () => {
            window.removeEventListener('focus', refresh);
            window.removeEventListener('storage', refresh);
            window.clearInterval(interval);
        };
    }, []);
    const filtered = useMemo(() => {
        return submissions.filter((item) => {
            const text = [
                item.headline,
                item.reporterName,
                item.category,
                item.district,
                item.location,
            ]
                .join(' ')
                .toLowerCase();
            const matchesSearch = text.includes(search.toLowerCase());
            const status = normalizeStatus(item.status);
            let matchesFilter = true;
            if (filter === 'Draft') {
                matchesFilter = item.isDraft === true;
            }
            else if (filter !== 'All') {
                matchesFilter =
                    status === filter.toLowerCase() &&
                        item.isDraft !== true;
            }
            return matchesSearch && matchesFilter;
        });
    }, [submissions, search, filter]);
    const pending = submissions.filter(isPending).length;
    const published = submissions.filter(isPublished).length;
    const rejected = submissions.filter(isRejected).length;
    const approve = (submission) => {
        if (!window.confirm(`Publish "${submission.headline}"?`)) {
            return;
        }
        updateSubmission({
            ...submission,
            status: 'published',
            isDraft: false,
        });
        refresh();
        window.alert('News approved and published successfully.');
    };
    const reject = (submission) => {
        if (!window.confirm(`Reject "${submission.headline}"?`)) {
            return;
        }
        updateSubmission({
            ...submission,
            status: 'rejected',
            isDraft: false,
        });
        refresh();
        setSelected(null);
    };
    const remove = (submission) => {
        if (!window.confirm(`Delete "${submission.headline}" permanently?`)) {
            return;
        }
        deleteSubmission(submission.id);
        refresh();
        setSelected(null);
    };
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "News Queue", description: "Review, approve and publish reporter submissions.", icon: Inbox }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4", children: [_jsx(StatCard, { title: "Total Submissions", value: submissions.length }), _jsx(StatCard, { title: "Pending Approval", value: pending, color: "text-orange-500" }), _jsx(StatCard, { title: "Published News", value: published, color: "text-green-600" }), _jsx(StatCard, { title: "Rejected News", value: rejected, color: "text-red-600" })] }), _jsxs("section", { className: "overflow-hidden rounded-2xl border bg-white shadow-sm", children: [_jsxs("div", { className: "flex flex-col justify-between gap-3 border-b p-5 lg:flex-row", children: [_jsx("div", { className: "lg:w-80", children: _jsx(SearchBox, { value: search, onChange: setSearch, placeholder: "Search news..." }) }), _jsxs("div", { className: "flex flex-wrap gap-2", children: [_jsxs("select", { value: filter, onChange: (event) => setFilter(event.target.value), className: "rounded-xl border px-4 py-3 text-sm", children: [_jsx("option", { value: "All", children: "All Submissions" }), _jsx("option", { value: "pending", children: "Pending" }), _jsx("option", { value: "published", children: "Published" }), _jsx("option", { value: "rejected", children: "Rejected" }), _jsx("option", { value: "Draft", children: "Draft" })] }), _jsxs("button", { onClick: refresh, className: "rounded-xl border px-4 py-3 text-sm font-semibold text-[#102B55]", children: [_jsx(RefreshCw, { size: 16, className: "mr-2 inline" }), "Refresh"] })] })] }), _jsxs("div", { className: "divide-y", children: [filtered.map((submission) => {
                                    const image = submission.images?.[0] ||
                                        submission.image ||
                                        DEFAULT_IMAGE;
                                    const pendingItem = isPending(submission);
                                    return (_jsx("div", { className: "p-5", children: _jsxs("div", { className: "flex flex-col gap-4 lg:flex-row", children: [_jsx("img", { src: image, alt: submission.headline, className: "h-44 w-full rounded-xl object-cover sm:h-48 lg:h-32 lg:w-48" }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsxs("div", { className: "mb-2 flex flex-wrap gap-2", children: [_jsx("span", { className: "rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700", children: submission.category || 'Uncategorized' }), submission.isBreakingNews && (_jsx("span", { className: "rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600", children: "FLASH NEWS REQUESTED" })), _jsx("span", { className: `rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(submission.isDraft ? 'Draft' : submission.status)}`, children: submission.isDraft
                                                                        ? 'DRAFT'
                                                                        : submission.status || 'Pending' })] }), _jsx("h3", { className: "text-lg font-bold text-[#102B55]", children: submission.headline }), _jsx("p", { className: "mt-1 line-clamp-2 text-sm text-gray-600", children: submission.summary }), _jsxs("div", { className: "mt-3 flex flex-wrap gap-4 text-xs text-gray-500", children: [_jsxs("span", { children: ["Reporter: ", submission.reporterName || '-'] }), _jsxs("span", { children: ["Location: ", submission.location || '-'] }), _jsxs("span", { children: ["District: ", submission.district || '-'] }), _jsxs("span", { children: ["Date: ", formatDate(submission.date)] })] }), _jsxs("div", { className: "mt-3 flex flex-wrap gap-3 text-xs text-gray-500", children: [_jsxs("span", { children: [_jsx(ImageIcon, { size: 14, className: "mr-1 inline" }), submission.images?.length ||
                                                                            (submission.image ? 1 : 0), " image(s)"] }), submission.videoName && (_jsxs("span", { children: [_jsx(Video, { size: 14, className: "mr-1 inline" }), submission.videoName] })), submission.video && (_jsxs("span", { children: [_jsx(Video, { size: 14, className: "mr-1 inline" }), "Video attached"] }))] })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-2 lg:w-44 lg:flex-col lg:justify-center", children: [_jsxs("button", { onClick: () => setSelected(submission), className: "flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-[#102B55]", children: [_jsx(Eye, { size: 16 }), "View Details"] }), pendingItem && (_jsxs(_Fragment, { children: [_jsxs("button", { onClick: () => approve(submission), className: "flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white", children: [_jsx(CheckCircle, { size: 16 }), "Approve & Publish"] }), _jsxs("button", { onClick: () => reject(submission), className: "flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600", children: [_jsx(XCircle, { size: 16 }), "Reject"] })] })), _jsxs("button", { onClick: () => remove(submission), className: "flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-red-600", children: [_jsx(Trash2, { size: 16 }), "Delete"] })] })] }) }, submission.id));
                                }), filtered.length === 0 && (_jsxs("div", { className: "p-14 text-center text-gray-500", children: [_jsx(Inbox, { size: 40, className: "mx-auto text-gray-300" }), _jsx("p", { className: "mt-3 font-semibold", children: "No submissions found" }), _jsx("p", { className: "mt-1 text-sm", children: "Reporter submissions will appear here." })] }))] })] }), selected && (_jsx(NewsDetailsModal, { submission: selected, onClose: () => setSelected(null) }))] }) }));
}
// --------------------------------------------------
// NEWS DETAILS MODAL
// --------------------------------------------------
function NewsDetailsModal({ submission, onClose, }) {
    const images = submission.images?.length
        ? submission.images
        : submission.image
            ? [submission.image]
            : [];
    return (_jsx("div", { className: "fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4", children: _jsxs("div", { className: "my-8 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h2", { className: "text-xl font-black text-[#102B55]", children: "News Submission Details" }), _jsx("button", { onClick: onClose, className: "rounded-lg p-2 hover:bg-gray-100", children: _jsx(X, { size: 21 }) })] }), _jsx("h3", { className: "mt-5 text-xl font-bold", children: submission.headline }), _jsx("p", { className: "mt-2 text-sm text-gray-500", children: submission.summary }), _jsxs("div", { className: "mt-4 grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-2", children: [_jsx(Detail, { label: "Reporter", value: submission.reporterName }), _jsx(Detail, { label: "Reporter ID", value: submission.reporterId }), _jsx(Detail, { label: "Category", value: submission.category }), _jsx(Detail, { label: "Location", value: submission.location }), _jsx(Detail, { label: "District", value: submission.district }), _jsx(Detail, { label: "Date", value: formatDate(submission.date) }), _jsx(Detail, { label: "Language", value: submission.language }), _jsx(Detail, { label: "Status", value: submission.status })] }), _jsxs("div", { className: "mt-5", children: [_jsx("h4", { className: "mb-2 font-bold", children: "Full Article Content" }), _jsx("div", { className: "whitespace-pre-wrap rounded-xl border p-4 text-sm leading-7 text-gray-700", children: submission.content || 'No article content provided.' })] }), images.length > 0 && (_jsxs("div", { className: "mt-5", children: [_jsx("h4", { className: "mb-3 font-bold", children: "Uploaded Images" }), _jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: images.map((image, index) => (_jsx("img", { src: image, alt: `News upload ${index + 1}`, className: "h-36 w-full rounded-xl object-cover" }, index))) })] })), submission.video && (_jsxs("div", { className: "mt-5", children: [_jsx("h4", { className: "mb-2 font-bold", children: "Uploaded Video" }), _jsx("video", { src: submission.video, controls: true, className: "max-h-80 w-full rounded-xl bg-black" })] })), submission.videoName && (_jsxs("div", { className: "mt-5 rounded-xl bg-gray-50 p-4", children: [_jsx("p", { className: "text-sm font-semibold", children: "Video file" }), _jsx("p", { className: "mt-1 text-sm text-gray-600", children: submission.videoName })] })), _jsx("button", { onClick: onClose, className: "mt-6 rounded-xl bg-[#102B55] px-5 py-3 font-bold text-white", children: "Close" })] }) }));
}
function Detail({ label, value, }) {
    return (_jsxs("div", { children: [_jsx("p", { className: "text-xs text-gray-400", children: label }), _jsx("p", { className: "mt-1 text-sm font-semibold text-gray-800", children: value || '-' })] }));
}
// --------------------------------------------------
// EDITOR WORKSPACE
// --------------------------------------------------
function EditorWorkspace() {
    const [submissions, setSubmissions] = useState([]);
    const [search, setSearch] = useState('');
    const refresh = () => {
        setSubmissions(loadSubmissions());
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
        };
    }, []);
    const filtered = submissions.filter((item) => [
        item.headline,
        item.reporterName,
        item.category,
    ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()));
    const saveDraft = (submission) => {
        updateSubmission({
            ...submission,
            status: 'draft',
            isDraft: true,
        });
        refresh();
        window.alert('Article saved as draft.');
    };
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "Editor Workspace", description: "Review reporter content and prepare articles for publication.", icon: FileEdit }), _jsxs("div", { className: "rounded-2xl border bg-white p-5", children: [_jsx(SearchBox, { value: search, onChange: setSearch, placeholder: "Search articles..." }), _jsxs("div", { className: "mt-5 space-y-3", children: [filtered.map((item) => (_jsx("div", { className: "rounded-xl border p-4", children: _jsxs("div", { className: "flex flex-col justify-between gap-3 sm:flex-row", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-bold text-[#102B55]", children: item.headline }), _jsxs("p", { className: "mt-1 text-sm text-gray-500", children: [item.reporterName, " \u00B7 ", item.category, " \u00B7 ", item.district] }), _jsx("p", { className: "mt-2 text-sm text-gray-600", children: item.summary })] }), _jsx("button", { onClick: () => saveDraft(item), className: "h-fit rounded-xl border px-4 py-2 text-sm font-semibold text-[#102B55]", children: "Save as Draft" })] }) }, item.id))), filtered.length === 0 && (_jsx("p", { className: "py-10 text-center text-sm text-gray-500", children: "No articles available for editing." }))] })] })] }) }));
}
// --------------------------------------------------
// BREAKING / FLASH NEWS
// --------------------------------------------------
function BreakingNewsPage() {
    const [submissions, setSubmissions] = useState([]);
    const refresh = () => {
        setSubmissions(loadSubmissions());
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
        };
    }, []);
    const publishedArticles = submissions.filter(isPublished);
    const toggleBreaking = (submission) => {
        updateSubmission({
            ...submission,
            isBreakingNews: !submission.isBreakingNews,
        });
        refresh();
    };
    const active = publishedArticles.filter((item) => item.isBreakingNews).length;
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "Flash News Management", description: "Choose which published news articles appear in the homepage Flash News banner.", icon: Radio }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsx(StatCard, { title: "Published Articles", value: publishedArticles.length }), _jsx(StatCard, { title: "Active Flash News", value: active, color: "text-red-600" }), _jsx(StatCard, { title: "Regular News", value: publishedArticles.length - active })] }), _jsxs("section", { className: "rounded-2xl border bg-white p-5", children: [_jsx("h2", { className: "mb-4 font-bold text-[#102B55]", children: "Published Articles" }), _jsxs("div", { className: "space-y-3", children: [publishedArticles.map((item) => (_jsxs("div", { className: "flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-bold", children: item.headline }), _jsxs("p", { className: "mt-1 text-xs text-gray-500", children: [item.category, " \u00B7 ", item.reporterName] })] }), _jsx("button", { onClick: () => toggleBreaking(item), className: `rounded-xl px-4 py-2 text-sm font-bold ${item.isBreakingNews
                                                ? 'bg-red-600 text-white'
                                                : 'border border-gray-200 text-gray-600'}`, children: item.isBreakingNews
                                                ? 'Remove from Flash News'
                                                : 'Add to Flash News' })] }, item.id))), publishedArticles.length === 0 && (_jsx("p", { className: "py-10 text-center text-sm text-gray-500", children: "No published articles available." }))] })] })] }) }));
}
// --------------------------------------------------
// CATEGORY AND LOCATION MANAGEMENT
// --------------------------------------------------
function SettingsManagementPage({ module, }) {
    const settings = config[module];
    const Icon = settings.icon;
    const [items, setItems] = useState(() => readModuleData(module, settings.samples || []));
    const [search, setSearch] = useState('');
    const [name, setName] = useState('');
    const [detail, setDetail] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    useEffect(() => {
        setItems(readModuleData(module, settings.samples || []));
        setSearch('');
        setName('');
        setDetail('');
        setEditingId(null);
        setShowForm(false);
    }, [module]);
    const save = (updated) => {
        setItems(updated);
        writeModuleData(module, updated);
    };
    const submit = (event) => {
        event.preventDefault();
        if (!name.trim())
            return;
        if (editingId !== null) {
            save(items.map((item) => item.id === editingId
                ? {
                    ...item,
                    name: name.trim(),
                    detail: detail.trim(),
                }
                : item));
        }
        else {
            save([
                ...items,
                {
                    id: genId(module),
                    name: name.trim(),
                    detail: detail.trim(),
                    status: 'Active',
                },
            ]);
        }
        setName('');
        setDetail('');
        setEditingId(null);
        setShowForm(false);
    };
    const edit = (item) => {
        setEditingId(item.id);
        setName(item.name);
        setDetail(item.detail);
        setShowForm(true);
    };
    const remove = (item) => {
        if (!window.confirm(`Delete ${item.name}?`))
            return;
        save(items.filter((record) => record.id !== item.id));
    };
    const filtered = items.filter((item) => `${item.name} ${item.detail} ${item.status}`
        .toLowerCase()
        .includes(search.toLowerCase()));
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: settings.title, description: settings.description, icon: Icon, children: _jsxs("button", { onClick: () => {
                            setEditingId(null);
                            setName('');
                            setDetail('');
                            setShowForm(!showForm);
                        }, className: "flex items-center justify-center gap-2 rounded-xl bg-[#102B55] px-5 py-3 text-sm font-bold text-white", children: [_jsx(Plus, { size: 18 }), "Add New"] }) }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [_jsx(StatCard, { title: "Total Records", value: items.length }), _jsx(StatCard, { title: "Active", value: items.filter((item) => normalizeStatus(item.status) === 'active').length, color: "text-green-600" }), _jsx(StatCard, { title: "Inactive", value: items.filter((item) => normalizeStatus(item.status) === 'inactive').length, color: "text-red-600" })] }), showForm && (_jsxs("form", { onSubmit: submit, className: "space-y-4 rounded-2xl border bg-white p-5", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h2", { className: "font-bold text-[#102B55]", children: editingId !== null ? 'Edit Record' : 'Add New Record' }), _jsx("button", { type: "button", onClick: () => setShowForm(false), children: _jsx(X, { size: 20 }) })] }), _jsx("input", { value: name, onChange: (event) => setName(event.target.value), placeholder: settings.columns?.[0] || 'Name', required: true, className: "w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600" }), _jsx("input", { value: detail, onChange: (event) => setDetail(event.target.value), placeholder: settings.columns?.[1] || 'Description', className: "w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600" }), _jsxs("div", { className: "flex gap-3", children: [_jsxs("button", { type: "submit", className: "flex items-center gap-2 rounded-xl bg-[#102B55] px-5 py-3 font-bold text-white", children: [_jsx(Save, { size: 17 }), "Save"] }), _jsx("button", { type: "button", onClick: () => setShowForm(false), className: "rounded-xl border px-5 py-3 font-semibold", children: "Cancel" })] })] })), _jsxs("section", { className: "overflow-hidden rounded-2xl border bg-white", children: [_jsx("div", { className: "border-b p-5", children: _jsx(SearchBox, { value: search, onChange: setSearch }) }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full min-w-[650px] text-left", children: [_jsx("thead", { className: "bg-gray-50 text-xs uppercase text-gray-500", children: _jsxs("tr", { children: [settings.columns?.map((column) => (_jsx("th", { className: "p-4", children: column }, column))), _jsx("th", { className: "p-4 text-right", children: "Actions" })] }) }), _jsxs("tbody", { children: [filtered.map((item) => (_jsxs("tr", { className: "border-t", children: [_jsx("td", { className: "p-4 font-semibold", children: item.name }), _jsx("td", { className: "p-4 text-sm text-gray-500", children: item.detail }), _jsx("td", { className: "p-4", children: _jsx("span", { className: `rounded-full px-3 py-1 text-xs font-bold ${getStatusColor(item.status)}`, children: item.status }) }), _jsx("td", { className: "p-4", children: _jsxs("div", { className: "flex justify-end gap-2", children: [_jsx("button", { onClick: () => save(items.map((record) => record.id === item.id
                                                                        ? {
                                                                            ...record,
                                                                            status: normalizeStatus(record.status) === 'active'
                                                                                ? 'Inactive'
                                                                                : 'Active',
                                                                        }
                                                                        : record)), title: "Change status", className: "rounded-lg bg-green-50 p-2 text-green-700", children: _jsx(CheckCircle, { size: 17 }) }), _jsx("button", { onClick: () => edit(item), title: "Edit", className: "rounded-lg bg-blue-50 p-2 text-blue-700", children: _jsx(Edit, { size: 17 }) }), _jsx("button", { onClick: () => remove(item), title: "Delete", className: "rounded-lg bg-red-50 p-2 text-red-600", children: _jsx(Trash2, { size: 17 }) })] }) })] }, item.id))), filtered.length === 0 && (_jsx(EmptyRow, { message: "No records found.", colSpan: 4 }))] })] }) })] })] }) }));
}
// --------------------------------------------------
// NOTIFICATIONS
// --------------------------------------------------
function NotificationsPage() {
    const [notifications, setNotifications] = useState([]);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [audience, setAudience] = useState('All Users');
    const refresh = () => {
        setNotifications(loadNotifications());
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        window.addEventListener('storage', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
            window.removeEventListener('storage', refresh);
        };
    }, []);
    const addNotification = (event) => {
        event.preventDefault();
        if (!title.trim() || !message.trim())
            return;
        const notification = {
            id: genId('notification'),
            type: 'announcement',
            title: title.trim(),
            body: message.trim(),
            date: new Date().toISOString(),
            read: false,
            audience,
        };
        const updated = [
            notification,
            ...notifications,
        ];
        saveNotifications(updated);
        setNotifications(updated);
        setTitle('');
        setMessage('');
        window.alert('Notification saved successfully.');
    };
    const remove = (item) => {
        if (!window.confirm('Delete this notification?'))
            return;
        const updated = notifications.filter((notification) => notification.id !== item.id);
        saveNotifications(updated);
        setNotifications(updated);
    };
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "Notifications", description: "Create and manage notifications for MSR NEWS readers.", icon: Bell }), _jsxs("form", { onSubmit: addNotification, className: "space-y-4 rounded-2xl border bg-white p-5", children: [_jsx("h2", { className: "font-bold text-[#102B55]", children: "Create Notification" }), _jsx("input", { value: title, onChange: (event) => setTitle(event.target.value), placeholder: "Notification title", required: true, className: "w-full rounded-xl border px-4 py-3" }), _jsx("textarea", { value: message, onChange: (event) => setMessage(event.target.value), placeholder: "Write notification message...", required: true, rows: 4, className: "w-full rounded-xl border px-4 py-3" }), _jsxs("select", { value: audience, onChange: (event) => setAudience(event.target.value), className: "w-full rounded-xl border px-4 py-3", children: [_jsx("option", { children: "All Users" }), _jsx("option", { children: "All Reporters" }), _jsx("option", { children: "Approved Reporters" })] }), _jsxs("button", { type: "submit", className: "rounded-xl bg-[#102B55] px-5 py-3 font-bold text-white", children: [_jsx(Bell, { size: 17, className: "mr-2 inline" }), "Save Notification"] })] }), _jsxs("section", { className: "rounded-2xl border bg-white p-5", children: [_jsx("h2", { className: "mb-4 font-bold", children: "Notification History" }), _jsxs("div", { className: "space-y-3", children: [notifications.map((item) => (_jsxs("div", { className: "flex justify-between gap-3 rounded-xl border p-4", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-bold", children: item.title }), _jsx("p", { className: "mt-1 text-sm text-gray-500", children: item.body }), _jsxs("p", { className: "mt-2 text-xs text-gray-400", children: ["Audience: ", item.audience || 'All Users'] }), _jsx("p", { className: "mt-1 text-xs text-gray-400", children: formatDate(item.date) })] }), _jsx("button", { onClick: () => remove(item), title: "Delete notification", className: "h-fit rounded-lg bg-red-50 p-2 text-red-600", children: _jsx(Trash2, { size: 17 }) })] }, item.id))), notifications.length === 0 && (_jsx("p", { className: "py-8 text-center text-sm text-gray-500", children: "No notifications available." }))] })] })] }) }));
}
// --------------------------------------------------
// ANALYTICS
// --------------------------------------------------
function AnalyticsPage() {
    const [users, setUsers] = useState([]);
    const [reporters, setReporters] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    const refresh = () => {
        setUsers(loadUsers());
        setReporters(loadReporters());
        setSubmissions(loadSubmissions());
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        window.addEventListener('storage', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
            window.removeEventListener('storage', refresh);
        };
    }, []);
    const published = submissions.filter(isPublished).length;
    const pending = submissions.filter(isPending).length;
    const rejected = submissions.filter(isRejected).length;
    const approvedReporters = reporters.filter((item) => normalizeStatus(getReporterStatus(item)) === 'approved').length;
    const stats = [
        { title: 'Registered Users', value: users.length, Icon: Users },
        { title: 'Total Reporters', value: reporters.length, Icon: UserCheck },
        { title: 'Approved Reporters', value: approvedReporters, Icon: ShieldCheck },
        { title: 'Total News Submissions', value: submissions.length, Icon: Newspaper },
        { title: 'Published Articles', value: published, Icon: CheckCircle },
        { title: 'Pending Articles', value: pending, Icon: Inbox },
        { title: 'Rejected Articles', value: rejected, Icon: XCircle },
    ];
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "Analytics", description: "Live statistics calculated from your current browser storage.", icon: BarChart3 }), _jsx("div", { className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3", children: stats.map(({ title, value, Icon }) => (_jsxs("div", { className: "rounded-2xl border bg-white p-5 shadow-sm", children: [_jsx(Icon, { size: 23, className: "text-[#102B55]" }), _jsx("p", { className: "mt-4 text-sm text-gray-500", children: title }), _jsx("h2", { className: "mt-1 text-3xl font-black text-[#102B55]", children: value })] }, title))) }), _jsxs("div", { className: "rounded-2xl border bg-white p-5", children: [_jsx("h2", { className: "font-bold text-[#102B55]", children: "News Publication Overview" }), _jsxs("div", { className: "mt-5 space-y-4", children: [_jsx(Progress, { label: "Published", value: published, total: submissions.length }), _jsx(Progress, { label: "Pending", value: pending, total: submissions.length }), _jsx(Progress, { label: "Rejected", value: rejected, total: submissions.length })] })] }), _jsx("p", { className: "text-xs text-gray-400", children: "These figures are based on data available in this browser. They are not shared across devices until backend integration." })] }) }));
}
function Progress({ label, value, total, }) {
    const percentage = total > 0
        ? Math.round((value / total) * 100)
        : 0;
    return (_jsxs("div", { children: [_jsxs("div", { className: "mb-2 flex justify-between text-sm", children: [_jsx("span", { className: "font-semibold", children: label }), _jsxs("span", { className: "text-gray-500", children: [value, " (", percentage, "%)"] })] }), _jsx("div", { className: "h-3 overflow-hidden rounded-full bg-gray-100", children: _jsx("div", { className: "h-full rounded-full bg-[#003478]", style: { width: `${percentage}%` } }) })] }));
}
// --------------------------------------------------
// AUDIT LOG
// --------------------------------------------------
function AuditLogPage() {
    const [logs, setLogs] = useState([]);
    const refresh = () => {
        setLogs(readModuleData('auditLog', []));
    };
    useEffect(() => {
        refresh();
        window.addEventListener('focus', refresh);
        window.addEventListener('storage', refresh);
        return () => {
            window.removeEventListener('focus', refresh);
            window.removeEventListener('storage', refresh);
        };
    }, []);
    const clearLogs = () => {
        if (!window.confirm('Clear all saved audit records?'))
            return;
        writeModuleData('auditLog', []);
        setLogs([]);
    };
    return (_jsx(AdminLayout, { children: _jsxs("div", { className: "space-y-6", children: [_jsx(PageHeader, { title: "Audit Log", description: "View saved administrative activity records.", icon: History, children: _jsx("button", { onClick: clearLogs, className: "rounded-xl border border-red-200 px-4 py-3 text-sm font-bold text-red-600", children: "Clear Logs" }) }), _jsx("section", { className: "rounded-2xl border bg-white p-5", children: _jsxs("div", { className: "space-y-3", children: [logs.map((log, index) => (_jsxs("div", { className: "flex items-start gap-3 rounded-xl border p-4", children: [_jsx("div", { className: "rounded-full bg-blue-50 p-2 text-[#003478]", children: _jsx(History, { size: 18 }) }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold", children: log.action || log.name || 'Administrative activity' }), _jsx("p", { className: "mt-1 text-sm text-gray-500", children: log.performedBy || log.detail || 'Administrator' }), _jsx("p", { className: "mt-1 text-xs text-gray-400", children: formatDate(log.createdAt || log.date) })] })] }, log.id || index))), logs.length === 0 && (_jsx("p", { className: "py-12 text-center text-sm text-gray-500", children: "No audit records have been saved yet." }))] }) })] }) }));
}
// --------------------------------------------------
// EMPTY TABLE ROW
// --------------------------------------------------
function EmptyRow({ message, colSpan, }) {
    return (_jsx("tr", { children: _jsx("td", { colSpan: colSpan, className: "px-5 py-12 text-center text-sm text-gray-500", children: message }) }));
}
