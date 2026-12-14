import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { ShieldCheck, KeyRound, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context';
import { AuthShell } from './AuthShared';
const DEMO_OTP = '123456';
export function OtpPage({ mode }) {
    const { navigate, showToast, refreshSession, logout } = useApp();
    const [digits, setDigits] = useState(Array(6).fill(''));
    const [error, setError] = useState('');
    const [verified, setVerified] = useState(false);
    const [resends, setResends] = useState(0);
    const inputs = useRef([]);
    useEffect(() => {
        inputs.current[0]?.focus();
    }, []);
    const setDigit = (i, v) => {
        if (!/^\d?$/.test(v))
            return;
        const next = [...digits];
        next[i] = v;
        setDigits(next);
        if (v && i < 5)
            inputs.current[i + 1]?.focus();
    };
    const onKey = (i, e) => {
        if (e.key === 'Backspace' && !digits[i] && i > 0)
            inputs.current[i - 1]?.focus();
    };
    const verify = (e) => {
        e.preventDefault();
        const code = digits.join('');
        if (code.length !== 6) {
            setError('Enter all 6 digits');
            return;
        }
        if (code !== DEMO_OTP) {
            setError('Incorrect OTP. Use the demo OTP 123456.');
            return;
        }
        setError('');
        setVerified(true);
        showToast('OTP verified successfully!');
        refreshSession();
        setTimeout(() => navigate(mode === 'reporter' ? { name: 'reporterDashboard' } : { name: 'home' }), 1500);
    };
    const resend = () => {
        setResends((r) => r + 1);
        setError('');
        showToast(`Demo OTP resent: ${DEMO_OTP}`);
    };
    if (verified) {
        return (_jsx(AuthShell, { title: "Verified", subtitle: "Demo OTP verification successful", children: _jsxs("div", { className: "text-center py-6", children: [_jsx("div", { className: "w-16 h-16 bg-green-100 rounded-full mx-auto flex items-center justify-center mb-4", children: _jsx(CheckCircle2, { size: 36, className: "text-green-600" }) }), _jsx("h2", { className: "font-headline text-xl font-bold text-news-ink", children: "Verification Complete" }), _jsx("p", { className: "text-sm text-news-slate mt-1", children: "Redirecting you now..." })] }) }));
    }
    return (_jsxs(AuthShell, { title: mode === 'reporter' ? 'Reporter OTP Verification' : 'OTP Verification', subtitle: "Demo verification \u2014 no real SMS is sent", children: [_jsxs("div", { className: "bg-news-red/10 border border-news-red/30 rounded-lg px-4 py-3 mb-5 flex items-start gap-2", children: [_jsx(ShieldCheck, { size: 18, className: "text-news-red shrink-0 mt-0.5" }), _jsxs("div", { className: "text-xs text-news-ink", children: [_jsx("strong", { className: "text-news-red", children: "Demo Verification." }), " Your simulated OTP is", ' ', _jsx("span", { className: "font-mono font-bold tracking-widest text-news-red text-base", children: DEMO_OTP }), ". Enter it below."] })] }), _jsxs("form", { onSubmit: verify, className: "space-y-5", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-news-ink mb-2", children: "Enter 6-digit OTP" }), _jsx("div", { className: "flex gap-2 justify-between", children: digits.map((d, i) => (_jsx("input", { ref: (el) => { inputs.current[i] = el; }, type: "text", inputMode: "numeric", maxLength: 1, value: d, onChange: (e) => setDigit(i, e.target.value), onKeyDown: (e) => onKey(i, e), className: "w-12 h-14 text-center text-xl font-bold border-2 border-news-ash rounded focus:outline-none focus:border-news-red transition-colors" }, i))) }), error && _jsx("p", { className: "text-xs text-news-red mt-2 font-medium", children: error })] }), _jsxs("button", { type: "submit", className: "w-full bg-news-red hover:bg-news-redDark text-white font-semibold py-2.5 rounded transition-colors flex items-center justify-center gap-2", children: [_jsx(KeyRound, { size: 18 }), " Verify OTP"] }), _jsx("div", { className: "text-center text-sm", children: _jsxs("button", { type: "button", onClick: resend, className: "text-news-red hover:underline inline-flex items-center gap-1", children: [_jsx(RefreshCw, { size: 14 }), " Resend OTP ", resends > 0 && _jsxs("span", { className: "text-news-slate", children: ["(sent ", resends, "x)"] })] }) }), _jsx("div", { className: "text-center text-xs text-news-slate pt-2 border-t border-news-ash", children: _jsx("button", { type: "button", onClick: () => { logout(); }, className: "hover:text-news-red", children: "Cancel and return to home" }) })] })] }));
}
