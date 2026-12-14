import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Mail, Lock, IdCard, Eye, EyeOff, LogIn, AlertCircle, Info, ArrowLeft, } from 'lucide-react';
import { useApp } from '../context';
import { loadReporters, saveSession } from '../storage';
import { AuthShell, Field, FieldError, inputCls, authText, } from './AuthShared';
export function ReporterLoginPage() {
    const { navigate, showToast, refreshSession, lang } = useApp();
    const [identifier, setIdentifier] = useState('');
    const [reporterId, setReporterId] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [statusMessage, setStatusMessage] = useState(null);
    const submit = (event) => {
        event.preventDefault();
        setError('');
        setStatusMessage(null);
        const entered = identifier.trim();
        const normalized = entered.toLowerCase();
        const enteredReporterId = reporterId.trim();
        if (!entered || !enteredReporterId || !password) {
            setError('Please complete all fields.');
            return;
        }
        const reporters = loadReporters() || [];
        const reporter = reporters.find((item) => item.email?.trim().toLowerCase() === normalized ||
            item.mobile?.trim() === entered);
        if (!reporter) {
            setError('Reporter account not found. Please register first.');
            return;
        }
        if (reporter.reporterId?.trim() !== enteredReporterId) {
            setError('Reporter ID does not match.');
            return;
        }
        if (reporter.password !== password) {
            setError('Incorrect password.');
            return;
        }
        const status = reporter.verificationStatus || 'Pending Verification';
        if (status === 'Rejected') {
            setStatusMessage({
                type: 'error',
                text: 'Your reporter application was rejected. Please contact the MSR NEWS desk.',
            });
            return;
        }
        if (status !== 'Approved') {
            setStatusMessage({
                type: 'pending',
                text: status === 'Under Review'
                    ? 'Your documents are under review. Dashboard access will be available after approval.'
                    : 'Your account is pending verification. Dashboard access will be available after approval.',
            });
            return;
        }
        saveSession({ type: 'reporter', id: reporter.id });
        refreshSession?.();
        showToast?.(`${lang === 'te' ? 'స్వాగతం' : 'Welcome'}, ${reporter.fullName || 'Reporter'}!`);
        navigate({ name: 'reporterDashboard' });
    };
    const googleDemo = () => {
        showToast?.(lang === 'te'
            ? 'Google సైన్ ఇన్ డెమో మాత్రమే. రిపోర్టర్ ఐడి మరియు ఆమోదం అవసరం.'
            : 'Google sign-in is a demo button. Reporter ID and approval checks are still required.');
    };
    return (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", onClick: () => navigate({ name: 'home' }), className: "fixed left-3 top-3 z-[100] inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-medium text-[#193768] shadow-sm transition hover:bg-[#193768] hover:text-white", children: [_jsx(ArrowLeft, { size: 11 }), "Back to Home"] }), _jsxs(AuthShell, { title: "Reporter Login", subtitle: "Sign in to your MSR NEWS reporter account", onGoogleClick: googleDemo, children: [_jsxs("form", { onSubmit: submit, className: "space-y-5", children: [_jsx(Field, { label: "Email or Mobile Number", children: _jsxs("div", { className: "relative", children: [_jsx(Mail, { size: 18, className: "absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" }), _jsx("input", { type: "text", value: identifier, onChange: (e) => {
                                                setIdentifier(e.target.value);
                                                setError('');
                                                setStatusMessage(null);
                                            }, placeholder: authText(lang, 'Enter registered email or mobile'), className: `${inputCls} pl-10`, autoComplete: "username", required: true })] }) }), _jsx(Field, { label: "Reporter ID", children: _jsxs("div", { className: "relative", children: [_jsx(IdCard, { size: 18, className: "absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" }), _jsx("input", { type: "text", value: reporterId, onChange: (e) => {
                                                setReporterId(e.target.value);
                                                setError('');
                                                setStatusMessage(null);
                                            }, placeholder: authText(lang, 'Enter your Reporter ID'), className: `${inputCls} pl-10`, required: true })] }) }), _jsx(Field, { label: "Password", children: _jsxs("div", { className: "relative", children: [_jsx(Lock, { size: 18, className: "absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" }), _jsx("input", { type: showPassword ? 'text' : 'password', value: password, onChange: (e) => {
                                                setPassword(e.target.value);
                                                setError('');
                                                setStatusMessage(null);
                                            }, placeholder: authText(lang, 'Enter your password'), className: `${inputCls} pl-10 pr-12`, autoComplete: "current-password", required: true }), _jsx("button", { type: "button", onClick: () => setShowPassword((value) => !value), className: "absolute right-3 top-1/2 -translate-y-1/2 text-gray-500", "aria-label": authText(lang, showPassword ? 'Hide password' : 'Show password'), children: showPassword ? _jsx(EyeOff, { size: 18 }) : _jsx(Eye, { size: 18 }) })] }) }), _jsx(FieldError, { children: error }), statusMessage && (_jsxs("div", { className: `flex gap-3 rounded-xl border p-4 text-sm ${statusMessage.type === 'error'
                                    ? 'border-red-200 bg-red-50 text-red-700'
                                    : 'border-amber-200 bg-amber-50 text-amber-800'}`, children: [statusMessage.type === 'error' ? (_jsx(AlertCircle, { size: 19, className: "shrink-0" })) : (_jsx(Info, { size: 19, className: "shrink-0" })), _jsx("p", { children: authText(lang, statusMessage.text) })] })), _jsxs("button", { type: "submit", className: "flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl", children: [_jsx(LogIn, { size: 18 }), authText(lang, 'Reporter Sign In')] })] }), _jsxs("p", { className: "mt-6 text-center text-sm text-gray-500", children: [authText(lang, "Don't have a reporter account?"), ' ', _jsx("button", { type: "button", onClick: () => navigate({ name: 'reporterRegister' }), className: "font-semibold text-red-600 hover:underline", children: authText(lang, 'Register as Reporter') })] })] })] }));
}
export default ReporterLoginPage;
