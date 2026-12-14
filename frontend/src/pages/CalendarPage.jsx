import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Newspaper, Clock, Star, PartyPopper, } from 'lucide-react';
import { loadArticles } from '../storage';
import { ArticleCard, BackButton } from '../components/ui';
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// Upcoming Indian and Telangana festival events.
// Dates are planning dates and should be verified against
// the relevant local Panchang / official holiday notification.
const FESTIVAL_EVENTS = [
    // DECEMBER 2026
    {
        date: '2026-12-15',
        name: 'Subramanya Shashti',
        description: 'A day dedicated to Lord Subramanya, observed with prayers and special worship.',
        category: 'Festival',
    },
    {
        date: '2026-12-20',
        name: 'Vaikuntha Ekadashi',
        description: 'An important day dedicated to Lord Vishnu, observed with fasting and prayers.',
        category: 'Festival',
    },
    {
        date: '2026-12-25',
        name: 'Christmas',
        description: 'Celebration of the birth of Jesus Christ.',
        category: 'National & Religious',
    },
    {
        date: '2026-12-31',
        name: "New Year's Eve",
        description: 'The final day of the year, celebrated around the world.',
        category: 'Special Day',
    },
    // JANUARY 2027
    {
        date: '2027-01-01',
        name: "New Year's Day",
        description: 'The first day of the new calendar year.',
        category: 'Special Day',
    },
    {
        date: '2027-01-14',
        name: 'Bhogi',
        description: 'The first day of the Sankranti festival celebrations.',
        category: 'Telangana Festival',
    },
    {
        date: '2027-01-15',
        name: 'Makara Sankranti / Pongal',
        description: 'Harvest festival celebrated with traditional foods, decorations and family gatherings.',
        category: 'Telangana Festival',
    },
    {
        date: '2027-01-16',
        name: 'Kanuma',
        description: 'A traditional harvest festival day celebrating cattle and agriculture.',
        category: 'Telangana Festival',
    },
    {
        date: '2027-01-26',
        name: 'Republic Day',
        description: 'India celebrates the day its Constitution came into effect.',
        category: 'National Holiday',
    },
    // FEBRUARY 2027
    {
        date: '2027-02-05',
        name: 'Nagoba Jatara (Expected)',
        description: 'A significant tribal festival celebrated by the Mesram clan in Telangana. The exact observance date should be confirmed locally.',
        category: 'Telangana Festival',
        provisional: true,
    },
    // MARCH 2027
    {
        date: '2027-03-06',
        name: 'Maha Shivaratri',
        description: 'A major Hindu festival dedicated to Lord Shiva.',
        category: 'Festival',
    },
    {
        date: '2027-03-10',
        name: 'Eid ul-Fitr (Expected)',
        description: 'Celebration marking the end of Ramadan. The date depends on moon sighting.',
        category: 'Religious Festival',
        provisional: true,
    },
    {
        date: '2027-03-22',
        name: 'Holi',
        description: 'The festival of colours, celebrating joy, unity and the arrival of spring.',
        category: 'Festival',
    },
    {
        date: '2027-03-26',
        name: 'Good Friday',
        description: 'A Christian observance commemorating the crucifixion of Jesus Christ.',
        category: 'Religious Festival',
    },
    // APRIL 2027
    {
        date: '2027-04-07',
        name: 'Ugadi',
        description: 'Telugu New Year, celebrated with Ugadi Pachadi and traditional festivities.',
        category: 'Telangana Festival',
    },
    {
        date: '2027-04-14',
        name: 'Dr. B. R. Ambedkar Jayanti',
        description: 'Birth anniversary of Dr. B. R. Ambedkar.',
        category: 'National Observance',
    },
    {
        date: '2027-04-15',
        name: 'Sri Rama Navami',
        description: 'Celebration of the birth of Lord Sri Rama.',
        category: 'Festival',
    },
    // MAY 2027
    {
        date: '2027-05-01',
        name: 'May Day / Labour Day',
        description: 'International Workers’ Day, recognizing workers and their contributions.',
        category: 'National Observance',
    },
    {
        date: '2027-05-08',
        name: 'Akshaya Tritiya',
        description: 'An auspicious Hindu and Jain festival associated with prosperity and new beginnings.',
        category: 'Festival',
    },
    {
        date: '2027-05-17',
        name: 'Eid ul-Adha / Bakrid (Expected)',
        description: 'An important Islamic festival. The date depends on moon sighting.',
        category: 'Religious Festival',
        provisional: true,
    },
    // JUNE 2027
    {
        date: '2027-06-16',
        name: 'Muharram (Expected)',
        description: 'An important Islamic observance. The date depends on moon sighting.',
        category: 'Religious Observance',
        provisional: true,
    },
    {
        date: '2027-06-21',
        name: 'International Yoga Day',
        description: 'A global observance promoting yoga, health and well-being.',
        category: 'International Day',
    },
    // JULY 2027
    {
        date: '2027-07-11',
        name: 'Bonalu',
        description: 'A traditional Telangana festival dedicated to Goddess Mahakali.',
        category: 'Telangana Festival',
        provisional: true,
    },
    {
        date: '2027-07-14',
        name: 'Tholi Ekadashi',
        description: 'An important Ekadashi observed with devotion and fasting.',
        category: 'Festival',
    },
    // AUGUST 2027
    {
        date: '2027-08-13',
        name: 'Varalakshmi Vratam',
        description: 'A special observance dedicated to Goddess Lakshmi.',
        category: 'Festival',
    },
    {
        date: '2027-08-15',
        name: 'Independence Day',
        description: 'India celebrates its independence.',
        category: 'National Holiday',
    },
    {
        date: '2027-08-24',
        name: 'Sri Krishna Janmashtami',
        description: 'Celebration of the birth of Lord Krishna.',
        category: 'Festival',
    },
    // SEPTEMBER 2027
    {
        date: '2027-09-04',
        name: 'Vinayaka Chavithi',
        description: 'Festival celebrating the birth of Lord Ganesha.',
        category: 'Festival',
    },
    {
        date: '2027-09-29',
        name: 'Bathukamma Begins',
        description: 'Beginning of the nine-day floral festival celebrated by women across Telangana.',
        category: 'Telangana Festival',
    },
    // OCTOBER 2027
    {
        date: '2027-10-02',
        name: 'Gandhi Jayanti',
        description: 'Birth anniversary of Mahatma Gandhi.',
        category: 'National Holiday',
    },
    {
        date: '2027-10-07',
        name: 'Saddula Bathukamma',
        description: 'The grand concluding celebration of the Bathukamma festival.',
        category: 'Telangana Festival',
        provisional: true,
    },
    {
        date: '2027-10-10',
        name: 'Vijayadashami / Dasara',
        description: 'Festival celebrating the victory of good over evil.',
        category: 'Festival',
        provisional: true,
    },
    {
        date: '2027-10-29',
        name: 'Diwali / Deepavali',
        description: 'Festival of lights, celebrated with lamps, sweets and family gatherings.',
        category: 'Festival',
    },
    // NOVEMBER 2027
    {
        date: '2027-11-14',
        name: 'Karthika Purnima',
        description: 'A sacred full-moon observance celebrated with prayers and lamps.',
        category: 'Festival',
    },
    // DECEMBER 2027
    {
        date: '2027-12-09',
        name: 'Vaikuntha Ekadashi',
        description: 'An important day dedicated to Lord Vishnu.',
        category: 'Festival',
    },
    {
        date: '2027-12-25',
        name: 'Christmas',
        description: 'Celebration of the birth of Jesus Christ.',
        category: 'National & Religious',
    },
];
// Convert local date into YYYY-MM-DD without timezone shifting.
function toDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
// Format archive date.
function formatArchiveDate(dateKey) {
    const [year, month, day] = dateKey.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}
export function CalendarPage() {
    const [todayKey] = useState(() => toDateKey(new Date()));
    const [cursor, setCursor] = useState(() => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1);
    });
    const [selected, setSelected] = useState(todayKey);
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date(`${todayKey}T00:00:00`);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = toDateKey(yesterday);
    // Festival lookup by date.
    const festivalMap = useMemo(() => {
        const map = {};
        FESTIVAL_EVENTS.forEach((event) => {
            if (!map[event.date]) {
                map[event.date] = [];
            }
            map[event.date].push(event);
        });
        return map;
    }, []);
    // Get events for selected date.
    const selectedEvents = festivalMap[selected] ?? [];
    // Load only published articles.
    const articles = useMemo(() => loadArticles().filter((article) => article.status === 'published'), []);
    // Count published articles for each date.
    const dateCount = useMemo(() => {
        const map = {};
        articles.forEach((article) => {
            const key = article.date.slice(0, 10);
            map[key] = (map[key] ?? 0) + 1;
        });
        return map;
    }, [articles]);
    // Get articles for selected date.
    const selectedArticles = useMemo(() => {
        if (!selected)
            return [];
        return articles
            .filter((article) => article.date.slice(0, 10) === selected)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [articles, selected]);
    // Navigate to previous month.
    const previousMonth = () => {
        setCursor(new Date(year, month - 1, 1));
    };
    // Navigate to future months.
    const nextMonth = () => {
        setCursor(new Date(year, month + 1, 1));
    };
    // Select a date.
    // Past dates remain selectable for news archives.
    // Future dates are selectable only when an event exists.
    const selectDate = (dateKey) => {
        const isFuture = dateKey > todayKey;
        const hasEvent = (festivalMap[dateKey] ?? []).length > 0;
        if (isFuture && !hasEvent)
            return;
        setSelected(dateKey);
        const [y, m] = dateKey.split('-').map(Number);
        setCursor(new Date(y, m - 1, 1));
    };
    const isCurrentMonth = year === today.getFullYear() &&
        month === today.getMonth();
    return (_jsxs("div", { className: "max-w-6xl mx-auto px-3 sm:px-6 py-6", children: [_jsx(BackButton, { label: "Back to Home" }), _jsxs("div", { className: "bg-gradient-to-r from-[#00132F] via-[#003478] to-[#1565C0] text-white rounded-lg px-5 sm:px-6 py-4 mb-5", children: [_jsx("h1", { className: "font-headline text-3xl sm:text-4xl font-black", children: "News Calendar & Archives" }), _jsx("p", { className: "text-sm opacity-75 mt-2", children: "Explore published news, upcoming Indian festivals and important events. Select any date to view its details." }), _jsxs("div", { className: "flex flex-wrap gap-2 mt-4", children: [_jsx("button", { type: "button", onClick: () => selectDate(todayKey), className: "bg-white text-news-ink px-4 py-2 rounded-md text-xs font-bold hover:bg-news-ash transition-colors", children: "Today's News" }), _jsx("button", { type: "button", onClick: () => selectDate(yesterdayKey), className: "bg-news-red text-white px-4 py-2 rounded-md text-xs font-bold hover:bg-news-redDark transition-colors", children: "Yesterday's News" })] })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6", children: [_jsxs("div", { className: "bg-white rounded-lg shadow-card p-4 sm:p-5 h-fit", children: [_jsxs("div", { className: "flex items-center justify-between mb-5", children: [_jsx("button", { type: "button", onClick: previousMonth, className: "p-2 hover:bg-news-ash rounded-md transition-colors", "aria-label": "Previous month", children: _jsx(ChevronLeft, { size: 21 }) }), _jsx("h2", { className: "font-headline text-lg font-bold text-news-ink", children: cursor.toLocaleDateString('en-IN', {
                                            month: 'long',
                                            year: 'numeric',
                                        }) }), _jsx("button", { type: "button", onClick: nextMonth, className: "p-2 hover:bg-news-ash rounded-md transition-colors", "aria-label": "Next month", children: _jsx(ChevronRight, { size: 21 }) })] }), _jsx("div", { className: "grid grid-cols-7 gap-1 mb-2", children: WEEKDAYS.map((day) => (_jsx("div", { className: "text-center text-[11px] font-bold text-news-slate py-2", children: day }, day))) }), _jsxs("div", { className: "grid grid-cols-7 gap-1", children: [Array.from({ length: firstDay }).map((_, index) => (_jsx("div", {}, `empty-${index}`))), Array.from({ length: daysInMonth }).map((_, index) => {
                                        const day = index + 1;
                                        const date = new Date(year, month, day);
                                        const dateKey = toDateKey(date);
                                        const count = dateCount[dateKey] ?? 0;
                                        const events = festivalMap[dateKey] ?? [];
                                        const isSelected = selected === dateKey;
                                        const isToday = todayKey === dateKey;
                                        const isFuture = dateKey > todayKey;
                                        const hasArticles = count > 0;
                                        const hasEvent = events.length > 0;
                                        const isDisabled = isFuture && !hasEvent;
                                        return (_jsxs("button", { type: "button", disabled: isDisabled, onClick: () => selectDate(dateKey), title: hasEvent
                                                ? events.map((event) => event.name).join(', ')
                                                : isDisabled
                                                    ? 'No event on this future date'
                                                    : `${count} published article(s)`, className: `aspect-square rounded-md text-sm flex flex-col items-center justify-center relative transition-all duration-200 ${isDisabled
                                                ? 'text-gray-300 cursor-not-allowed'
                                                : hasEvent
                                                    ? isSelected
                                                        ? 'bg-green-700 text-white font-bold ring-2 ring-green-300'
                                                        : 'bg-green-100 text-green-800 font-bold hover:bg-green-200 border border-green-300'
                                                    : isSelected
                                                        ? 'bg-news-red text-white font-bold'
                                                        : isToday
                                                            ? 'border-2 border-news-red text-news-red font-bold'
                                                            : hasArticles
                                                                ? 'bg-news-red/10 hover:bg-news-red/20 text-news-ink'
                                                                : 'hover:bg-news-ash text-news-slate'}`, children: [day, hasEvent && (_jsx(Star, { size: 10, fill: "currentColor", className: `absolute top-0.5 right-0.5 ${isSelected ? 'text-yellow-200' : 'text-green-700'}` })), hasArticles && (_jsx("span", { className: `absolute bottom-1 w-1 h-1 rounded-full ${isSelected ? 'bg-white' : 'bg-news-red'}` }))] }, day));
                                    })] }), _jsxs("div", { className: "mt-5 pt-4 border-t border-news-ash space-y-2", children: [_jsxs("div", { className: "flex items-center gap-2 text-xs text-news-slate", children: [_jsx("span", { className: "w-3 h-3 bg-green-100 border border-green-400 rounded-sm flex items-center justify-center", children: _jsx(Star, { size: 8, fill: "currentColor", className: "text-green-700" }) }), "Festival / Event"] }), _jsxs("div", { className: "flex items-center gap-2 text-xs text-news-slate", children: [_jsx("span", { className: "w-2 h-2 bg-news-red rounded-full" }), "Published news available"] }), _jsxs("div", { className: "flex items-center gap-2 text-xs text-news-slate", children: [_jsx("span", { className: "w-3 h-3 border-2 border-news-red rounded-sm" }), "Today"] }), _jsxs("div", { className: "flex items-center gap-2 text-xs text-news-slate", children: [_jsx("span", { className: "w-3 h-3 bg-gray-200 rounded-sm" }), "Future date without an event"] })] })] }), _jsxs("div", { children: [_jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-4", children: [_jsxs("div", { children: [_jsx("h2", { className: "font-headline text-xl font-bold text-news-ink", children: selected ? 'Selected Date' : 'Select a Date' }), selected && (_jsx("p", { className: "text-sm text-news-slate mt-1", children: formatArchiveDate(selected) }))] }), selected && (_jsxs("span", { className: "bg-news-red/10 text-news-red px-3 py-1.5 rounded-full text-xs font-bold", children: [selectedArticles.length, " Articles"] }))] }), selectedEvents.length > 0 && (_jsx("div", { className: "space-y-3 mb-5", children: selectedEvents.map((event) => (_jsxs("div", { className: "bg-green-50 border border-green-200 rounded-lg p-5", children: [_jsxs("div", { className: "flex items-center gap-2 text-green-800 text-xs font-bold uppercase tracking-wide mb-2", children: [_jsx(PartyPopper, { size: 16 }), event.category] }), _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "bg-green-100 p-3 rounded-full text-green-700", children: _jsx(Star, { size: 22, fill: "currentColor" }) }), _jsxs("div", { className: "flex-1", children: [_jsx("h3", { className: "font-headline text-xl font-bold text-green-900", children: event.name }), _jsx("p", { className: "text-sm text-green-800 mt-2 leading-relaxed", children: event.description }), event.provisional && (_jsx("p", { className: "text-xs text-amber-700 font-semibold mt-3", children: "Date is provisional. Please verify with the official local calendar." })), _jsx("p", { className: "text-xs text-green-700 mt-3 font-medium", children: formatArchiveDate(event.date) })] })] })] }, event.date + event.name))) })), selectedArticles.length > 0 ? (_jsxs("div", { children: [_jsx("h3", { className: "font-headline text-lg font-bold text-news-ink mb-3", children: "Published News" }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: selectedArticles.map((article) => (_jsx(ArticleCard, { article: article }, article.id))) })] })) : (_jsxs("div", { className: "bg-white rounded-lg p-8 sm:p-12 text-center text-news-slate border border-news-ash", children: [_jsx(Newspaper, { size: 42, className: "mx-auto mb-3 opacity-40" }), _jsx("h3", { className: "font-bold text-news-ink", children: "No published news on this date" }), _jsx("p", { className: "text-sm mt-2", children: selectedEvents.length > 0
                                            ? 'This date has a festival or special event, but no published news articles yet.'
                                            : 'Please select another date to explore the news archive or upcoming events.' }), selected > todayKey && (_jsx("button", { type: "button", onClick: () => selectDate(todayKey), className: "mt-5 bg-news-red text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-news-redDark", children: "Back to Today's News" }))] })), _jsxs("div", { className: "mt-6 bg-white border border-news-ash rounded-lg p-4", children: [_jsxs("div", { className: "flex items-center gap-2 text-news-ink font-bold text-sm", children: [_jsx(Clock, { size: 17, className: "text-news-red" }), "About News Archives & Events"] }), _jsx("p", { className: "text-xs text-news-slate mt-2 leading-relaxed", children: "MSR NEWS archives display published articles according to their publication date. Festival and special-event dates are highlighted separately in green. Some festival dates may change according to local Panchang calculations or official announcements." })] })] })] })] }));
}
