import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ShieldCheck, Settings, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldAlert, } from 'lucide-react';
import { useApp } from '../../context';
export function AdminLoginPage() {
    const { adminLogin, navigate, showToast } = useApp();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const handleLogin = (e) => {
        e.preventDefault();
        setError('');
        if (!email.trim() || !password.trim()) {
            setError('Please enter your email and password.');
            return;
        }
        setLoading(true);
        const success = adminLogin(email, password);
        if (success) {
            showToast('Welcome to MSR NEWS Admin Panel!');
            navigate({ name: 'adminDashboard' });
            return;
        }
        setError('Invalid admin email or password.');
        setLoading(false);
    };
    return (_jsxs("main", { className: "relative min-h-screen w-full overflow-x-hidden bg-[#00132F]", children: [_jsx("div", { className: "fixed inset-0 z-0", style: {
                    backgroundImage: "url('/images/admin-bg.png')",
                    backgroundSize: '100% 100%',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                } }), _jsx("div", { className: "pointer-events-none absolute inset-0 z-10", children: _jsxs("section", { className: "\r\n            pointer-events-auto\r\n            absolute\r\n            right-4\r\n            top-[56%]\r\n            w-[480px]\r\n            max-w-[calc(100vw-32px)]\r\n            -translate-y-1/2\r\n            sm:right-8\r\n            lg:right-[4%]\r\n          ", children: [_jsxs("div", { className: "rounded-[20px] border border-white/80 bg-white/95 px-7 py-3 shadow-[0_15px_50px_rgba(0,28,75,0.25)] backdrop-blur-md", children: [_jsx("div", { className: "mb-2 flex items-center justify-center", children: _jsxs("div", { className: "relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gradient-to-br from-[#EAF3FF] to-[#DCEAFF] text-[#082B70] shadow-inner", children: [_jsx(ShieldCheck, { size: 31, strokeWidth: 2.1 }), _jsx("div", { className: "absolute -right-2 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-white bg-[#D90012] text-white shadow-md", children: _jsx(Settings, { size: 14, strokeWidth: 2.5 }) })] }) }), _jsxs("div", { className: "mb-3 text-center", children: [_jsxs("h1", { className: "text-[25px] font-extrabold tracking-tight text-[#071F55]", children: ["Admin ", _jsx("span", { className: "text-[#D90012]", children: "Login" })] }), _jsx("div", { className: "mx-auto mt-1.5 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#0B347D] to-[#D90012]" }), _jsx("p", { className: "mt-2 text-[11px] text-slate-500", children: "Sign in to access the MSR NEWS Admin Panel" })] }), _jsxs("form", { onSubmit: handleLogin, className: "space-y-3", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "admin-email", className: "mb-1.5 block text-xs font-semibold text-[#142B55]", children: "Email Address" }), _jsxs("div", { className: "flex h-[44px] items-center rounded-xl border border-[#D5DFEF] bg-white px-3 transition-all focus-within:border-[#164A9B] focus-within:ring-2 focus-within:ring-blue-100", children: [_jsx(Mail, { size: 17, className: "shrink-0 text-[#092D75]" }), _jsx("input", { id: "admin-email", type: "email", required: true, value: email, onChange: (e) => {
                                                                setEmail(e.target.value);
                                                                setError('');
                                                            }, placeholder: "Enter your email", autoComplete: "username", className: "h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] text-slate-800 outline-none placeholder:text-slate-500" })] })] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "admin-password", className: "mb-1.5 block text-xs font-semibold text-[#142B55]", children: "Password" }), _jsxs("div", { className: "flex h-[44px] items-center rounded-xl border border-[#D5DFEF] bg-white px-3 transition-all focus-within:border-[#164A9B] focus-within:ring-2 focus-within:ring-blue-100", children: [_jsx(Lock, { size: 17, className: "shrink-0 text-[#092D75]" }), _jsx("input", { id: "admin-password", type: showPassword ? 'text' : 'password', required: true, value: password, onChange: (e) => {
                                                                setPassword(e.target.value);
                                                                setError('');
                                                            }, placeholder: "Enter your password", autoComplete: "current-password", className: "h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] text-slate-800 outline-none placeholder:text-slate-500" }), _jsx("button", { type: "button", onClick: () => setShowPassword(!showPassword), className: "shrink-0 p-1 text-slate-500 transition hover:text-[#092D75]", "aria-label": showPassword ? 'Hide password' : 'Show password', children: showPassword ? (_jsx(EyeOff, { size: 17 })) : (_jsx(Eye, { size: 17 })) })] })] }), error && (_jsxs("div", { role: "alert", className: "flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700", children: [_jsx(ShieldAlert, { size: 16, className: "mt-0.5 shrink-0" }), _jsx("span", { children: error })] })), _jsxs("button", { type: "submit", disabled: loading, className: "flex h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E60000] to-[#B90000] text-sm font-bold text-white shadow-md shadow-red-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C90000] hover:to-[#980000] disabled:cursor-not-allowed disabled:opacity-60", children: [loading ? 'Signing in...' : 'Login', _jsx(ArrowRight, { size: 17 })] })] }), _jsxs("div", { className: "mt-3 flex items-center gap-2", children: [_jsx("div", { className: "h-px flex-1 bg-[#D9E2F0]" }), _jsx("p", { className: "whitespace-nowrap text-[10px] font-medium text-slate-500", children: "Only Authorized Personnel" }), _jsx("div", { className: "h-px flex-1 bg-[#D9E2F0]" })] }), _jsx("button", { type: "button", onClick: () => navigate({ name: 'home' }), className: "mt-2.5 w-full text-center text-xs font-semibold text-[#153B79] transition hover:text-[#D90012]", children: "Back to Public Website" })] }), _jsxs("p", { className: "mt-2 text-center text-[10px] font-medium text-white drop-shadow-md", children: ["\u00A9 ", new Date().getFullYear(), " MSR NEWS 24x7. All Rights Reserved."] })] }) })] }));
}
