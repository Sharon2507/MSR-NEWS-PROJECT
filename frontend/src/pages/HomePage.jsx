import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState, useRef } from 'react';
import { useApp } from '../context';
import { loadArticles } from '../storage';
import { ArticleCard, BreakingBanner, SectionTitle, } from '../components/ui';
import { Sun, Cloud, CloudSun, CloudRain, CloudDrizzle, CloudSnow, CloudFog, CloudLightning, Droplets, Wind, MapPin, Thermometer, ChevronLeft, ChevronRight, Trophy, ExternalLink, Volume2, VolumeX, } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
export function HomePage() {
    const { district, navigate, location, session, currentUser, currentReporter, lang } = useApp();
    // ============================================
    // LOGGED-IN USER / REPORTER GREETING
    // ============================================
    const account = session?.type === 'reporter'
        ? currentReporter
        : session?.type === 'user'
            ? currentUser
            : null;
    const accountDetails = account;
    const greetingName = accountDetails?.fullName ||
        accountDetails?.name ||
        accountDetails?.reporterName ||
        'there';
    const greetingRole = session?.type === 'reporter' ? 'reporter' : 'user';
    const [weather, setWeather] = useState(null);
    const [weatherLoading, setWeatherLoading] = useState(true);
    const [weatherError, setWeatherError] = useState('');
    // ============================================
    // LOAD PUBLISHED ARTICLES
    // ============================================
    const [articles, setArticles] = useState(() => loadArticles().filter((article) => article.status === 'published'));
    useEffect(() => {
        const refreshArticles = () => {
            const updatedArticles = loadArticles().filter((article) => article.status === 'published');
            setArticles(updatedArticles);
        };
        window.addEventListener('storage', refreshArticles);
        window.addEventListener('focus', refreshArticles);
        const timer = window.setInterval(refreshArticles, 3000);
        return () => {
            window.removeEventListener('storage', refreshArticles);
            window.removeEventListener('focus', refreshArticles);
            window.clearInterval(timer);
        };
    }, []);
    // ============================================
    // BREAKING NEWS
    // ============================================
    const breaking = articles.filter((article) => {
        const news = article;
        return (news.breaking === true ||
            news.isBreakingNews === true);
    });
    // ============================================
    // FEATURED ARTICLES
    // ============================================
    const featured = articles.filter((article) => article.featured);
    // ============================================
    // MAIN HEADLINES
    // ============================================
    const mainHeadlines = featured.length > 0 ? featured : articles;
    // ============================================
    // LATEST NEWS
    // ============================================
    const latest = [...articles].sort((a, b) => +new Date(b.date) - +new Date(a.date));
    // ============================================
    // CATEGORY ARTICLES
    // ============================================
    const politics = articles.filter((article) => article.category === 'Politics');
    const sports = articles.filter((article) => article.category === 'Sports');
    const finance = articles.filter((article) => article.category === 'Finance' ||
        article.category === 'Business');
    const eduHealth = [
        ...articles.filter((article) => article.category === 'Education'),
        ...articles.filter((article) => article.category === 'Health'),
    ];
    const entCinema = [
        ...articles.filter((article) => article.category === 'Entertainment'),
        ...articles.filter((article) => article.category === 'Cinema'),
    ];
    const tech = articles.filter((article) => article.category === 'Technology');
    // ============================================
    // LOCAL NEWS
    // ============================================
    const local = articles.filter((article) => String(article.category || '').trim().toLowerCase() ===
        'local news');
    const localTop = local
        .filter((article) => {
        if (district === 'All Districts') {
            return true;
        }
        return (String(article.district || '').trim().toLowerCase() ===
            String(district || '').trim().toLowerCase());
    })
        .sort((a, b) => +new Date(b.date) - +new Date(a.date));
    // ============================================
    // WEATHER FORECAST
    // ============================================
    useEffect(() => {
        const controller = new AbortController();
        async function fetchWeather() {
            setWeatherLoading(true);
            setWeatherError('');
            try {
                const locationName = typeof location === 'string' && location.trim()
                    ? location
                    : 'Hyderabad';
                const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(locationName)}&count=1&language=en&format=json`, { signal: controller.signal });
                if (!geoResponse.ok) {
                    throw new Error('Unable to find the selected location.');
                }
                const geoData = await geoResponse.json();
                const place = geoData.results?.[0];
                if (!place) {
                    throw new Error('Location not found.');
                }
                const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=3&timezone=auto`, { signal: controller.signal });
                if (!weatherResponse.ok) {
                    throw new Error('Unable to load weather information.');
                }
                const data = await weatherResponse.json();
                setWeather({
                    location: place.name,
                    temperature: data.current.temperature_2m,
                    feelsLike: data.current.apparent_temperature,
                    humidity: data.current.relative_humidity_2m,
                    wind: data.current.wind_speed_10m,
                    weatherCode: data.current.weather_code,
                    forecast: data.daily.time.map((date, index) => ({
                        date,
                        max: data.daily.temperature_2m_max[index],
                        min: data.daily.temperature_2m_min[index],
                        code: data.daily.weather_code[index],
                    })),
                });
            }
            catch (error) {
                if (error instanceof Error &&
                    error.name === 'AbortError') {
                    return;
                }
                setWeatherError(error instanceof Error
                    ? error.message
                    : 'Weather information is unavailable.');
            }
            finally {
                if (!controller.signal.aborted) {
                    setWeatherLoading(false);
                }
            }
        }
        fetchWeather();
        return () => controller.abort();
    }, [location]);
    return (_jsxs("div", { className: "bg-news-paper min-h-screen", children: [_jsx("style", { children: `
        .news-inner-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior: contain;
        }

        .news-inner-scroll::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }

        /* TIME-BASED WELCOME GREETING CARD */
        .welcome-greeting-card {
          height: 75px;
          min-height: 75px;
          width: 100%;
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
          overflow: hidden;
          border: none;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
        }

        @media (max-width: 575px) {
          .welcome-greeting-card {
            height: 68px;
            min-height: 68px;
            background-size: cover;
            background-position: center center;
          }
        }
      ` }), _jsx("div", { className: "w-full mt-0 pt-0", children: _jsx(BreakingBanner, { articles: breaking }) }), _jsx("div", { className: "w-full px-0 pt-0 mt-0 mb-0 mx-0", children: _jsx(WelcomeGreeting, { name: greetingName, role: greetingRole, temperature: weather?.temperature ?? null, weatherLocation: weather?.location || String(location || 'Hyderabad'), weatherLoading: weatherLoading, lang: lang || 'en' }) }), _jsxs("div", { className: "max-w-7xl mx-auto px-3 sm:px-6 pt-1 pb-2", children: [_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-2 items-start", children: [_jsxs("div", { className: "lg:col-span-2 min-w-0 flex flex-col gap-3", children: [_jsxs("section", { "data-home-category": "Home", "data-header-category": "Home", children: [_jsx(SectionTitle, { title: "Main Headlines" }), mainHeadlines.length > 0 ? (_jsx(MainHeadlineCarousel, { articles: mainHeadlines })) : (_jsx(EmptyNews, { message: "No main headlines available." }))] }), _jsxs("section", { "data-home-category": "Home", "data-header-category": "Home", children: [_jsx(SectionTitle, { title: "Featured" }), featured.length > 0 ? (_jsx(NewsCarousel, { articles: featured, variant: "compact" })) : (_jsx(EmptyNews, { message: "No featured news available." }))] }), _jsx("div", { "data-home-category": "Politics", "data-header-category": "Politics", children: _jsx(CategoryRow, { title: "Politics", categoryKey: "Politics", articles: politics, variant: "image" }) }), _jsx("div", { "data-home-category": "Sports", "data-header-category": "Sports", children: _jsx(CategoryRow, { title: "Sports", categoryKey: "Sports", articles: sports, variant: "image" }) }), _jsx("div", { "data-home-category": "Finance", "data-header-category": "Finance", children: _jsx(CategoryRow, { title: "Finance & Business", categoryKey: "Finance", articles: finance, variant: "image" }) }), _jsx("div", { "data-home-category": "Education", "data-header-category": "Education", children: _jsx(CategoryRow, { title: "Education & Health", categoryKey: "Education", articles: eduHealth, variant: "image" }) })] }), _jsxs("aside", { className: "min-w-0 flex flex-col gap-3", children: [_jsxs("section", { children: [_jsx(SectionTitle, { title: "Latest News" }), _jsx("div", { className: "bg-white rounded-xl border border-news-ash shadow-sm overflow-hidden", children: latest.length > 0 ? (_jsx("div", { className: "news-inner-scroll h-[420px] overflow-y-auto divide-y divide-news-ash", children: latest.map((article, index) => (_jsxs("button", { type: "button", onClick: () => navigate({
                                                            name: 'article',
                                                            id: article.id,
                                                        }), className: "w-full flex items-start gap-2 p-3 text-left hover:bg-gray-50 transition-colors", children: [_jsx("span", { className: "w-6 h-6 min-w-6 rounded-full bg-news-red text-white flex items-center justify-center text-xs font-bold", children: index + 1 }), _jsx("span", { className: "text-sm font-semibold text-news-ink leading-snug", children: article.headline })] }, article.id))) })) : (_jsx("div", { className: "p-6 text-center text-news-slate", children: "No latest news available." })) })] }), _jsxs("section", { "data-home-category": "Local News", "data-header-category": "Local News", children: [_jsx(SectionTitle, { title: "Local News" }), localTop.length > 0 ? (_jsx("div", { className: "news-inner-scroll h-[520px] overflow-y-auto flex flex-col gap-3 pr-1", children: localTop.map((article) => (_jsx("div", { className: "shrink-0", children: _jsx(ArticleCard, { article: article, variant: "compact" }) }, article.id))) })) : (_jsx(EmptyNews, { message: district === 'All Districts'
                                                    ? 'No local news available yet.'
                                                    : `No local news available for ${district} yet.` }))] }), _jsxs("section", { children: [_jsx(SectionTitle, { title: "Weather Forecast" }), _jsxs("div", { className: "bg-white rounded-xl border border-news-ash shadow-sm overflow-hidden", children: [_jsxs("div", { className: "bg-gradient-to-r from-[#003478] to-[#00132F] text-white p-4", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-blue-100", children: [_jsx(MapPin, { size: 15 }), _jsx("span", { children: weather?.location ||
                                                                            (typeof location === 'string'
                                                                                ? location
                                                                                : 'Your Location') })] }), weatherLoading ? (_jsx("div", { className: "py-8 text-center text-sm text-blue-100", children: "Loading weather..." })) : weatherError || !weather ? (_jsx("div", { className: "py-6 text-center text-sm text-blue-100", children: weatherError || 'Weather unavailable' })) : (_jsxs("div", { className: "flex items-center justify-between mt-3", children: [_jsxs("div", { children: [_jsxs("div", { className: "text-4xl font-bold", children: [Math.round(weather.temperature), "\u00B0C"] }), _jsx("p", { className: "text-sm text-blue-100 mt-1", children: getWeatherDescription(weather.weatherCode) })] }), _jsx(WeatherIcon, { code: weather.weatherCode, size: 54 })] }))] }), weather && !weatherLoading && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid grid-cols-3 divide-x divide-news-ash py-3", children: [_jsx(WeatherInfo, { icon: _jsx(Thermometer, { size: 17 }), label: "Feels Like", value: `${Math.round(weather.feelsLike)}°C` }), _jsx(WeatherInfo, { icon: _jsx(Droplets, { size: 17 }), label: "Humidity", value: `${weather.humidity}%` }), _jsx(WeatherInfo, { icon: _jsx(Wind, { size: 17 }), label: "Wind", value: `${Math.round(weather.wind)} km/h` })] }), _jsxs("div", { className: "border-t border-news-ash p-3", children: [_jsx("p", { className: "text-xs font-bold text-gray-600 mb-3", children: "3-DAY FORECAST" }), _jsx("div", { className: "grid grid-cols-3 gap-2", children: weather.forecast.map((day, index) => (_jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-xs text-gray-500 mb-2", children: index === 0
                                                                                        ? 'Today'
                                                                                        : new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short' }) }), _jsx(WeatherIcon, { code: day.code, size: 23 }), _jsxs("p", { className: "text-sm font-bold text-gray-800 mt-2", children: [Math.round(day.max), "\u00B0"] }), _jsxs("p", { className: "text-xs text-gray-500", children: [Math.round(day.min), "\u00B0"] })] }, day.date))) })] })] }))] })] }), _jsxs("section", { children: [_jsx(SectionTitle, { title: "Sports Live Scores" }), _jsx(SportsScoreCard, {})] }), _jsxs("section", { children: [_jsx(SectionTitle, { title: "Advertisements" }), _jsx(AdvertisementCarousel, {})] }), _jsx("section", { children: _jsx(GoldSilverRates, {}) })] })] }), _jsx("section", { "data-home-category": "Entertainment", "data-header-category": "Entertainment", className: "mt-3 w-full", children: _jsx(CategoryRow, { title: "Entertainment & Cinema", categoryKey: "Entertainment", articles: entCinema, variant: "image" }) }), _jsx("section", { "data-home-category": "Technology", "data-header-category": "Technology", className: "mt-3 w-full", children: _jsx(CategoryRow, { title: "Technology", categoryKey: "Technology", articles: tech, variant: "image" }) })] })] }));
}
// ============================================
// PERSONALIZED TIME-BASED WELCOME GREETING
// ============================================
function WelcomeGreeting({ name, role, temperature, weatherLocation, weatherLoading, lang = 'en', }) {
    const [currentTime, setCurrentTime] = useState(() => new Date());
    const [isSpeaking, setIsSpeaking] = useState(false);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => window.clearInterval(timer);
    }, []);

    // Stop speech when this greeting is removed or the selected language changes.
    useEffect(() => {
        setIsSpeaking(false);
        return () => {
            if (typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        };
    }, [lang]);

    const hour = currentTime.getHours();
    let greetingKey = 'morning';
    let image = '/images/morning-bg.jpeg';

    if (hour >= 12 && hour < 17) {
        greetingKey = 'afternoon';
        image = '/images/afternoon-bg.jpeg';
    }
    else if (hour >= 17 || hour < 5) {
        greetingKey = 'evening';
        image = '/images/evening-bg.jpeg';
    }

    const displayName = name && name !== 'there' ? name : 'Reader';
    const selectedLanguage = ['te', 'hi'].includes(lang) ? lang : 'en';

    const greetingText = {
        en: {
            morning: 'Good Morning',
            afternoon: 'Good Afternoon',
            evening: 'Good Evening',
            reporter: `Welcome to MSR News!, Keep sharing news that matters.`,
            user: `Welcome to MSR News!, Sharing news that keeps you informed.`,
        },
        te: {
            morning: 'శుభోదయం',
            afternoon: 'శుభ మధ్యాహ్నం',
            evening: 'శుభ సాయంత్రం',
            reporter: `MSR News కు స్వాగతం!, ముఖ్యమైన వార్తలను పంచుకుంటూ ఉండండి.`,
            user: `MSR News కు స్వాగతం!, మీకు సమాచారం అందించే వార్తలను పంచుకుంటున్నాం.`,
        },
        hi: {
            morning: 'सुप्रभात',
            afternoon: 'शुभ दोपहर',
            evening: 'शुभ संध्या',
            reporter: `MSR News में आपका स्वागत है!, महत्वपूर्ण खबरें साझा करते रहें।`,
            user: `MSR News में आपका स्वागत है!, आपको जानकारी देने वाली खबरें साझा करते हैं।`,
        },
    };

    const languageCopy = greetingText[selectedLanguage];
    const greeting = languageCopy[greetingKey];
    const message = role === 'reporter' ? languageCopy.reporter : languageCopy.user;
    const speechText = `${greeting}, ${displayName}! ${message}`;

    const formattedTime = currentTime.toLocaleTimeString(
        selectedLanguage === 'te' ? 'te-IN' : selectedLanguage === 'hi' ? 'hi-IN' : 'en-IN',
        {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        }
    );

    const toggleGreetingSpeech = () => {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
            return;
        }

        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(speechText);
        utterance.lang = selectedLanguage === 'te'
            ? 'te-IN'
            : selectedLanguage === 'hi'
                ? 'hi-IN'
                : 'en-IN';
        utterance.rate = 0.9;
        utterance.pitch = 1;

        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        utterance.onstart = () => setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
    };

    return (_jsxs("div", {
        className: "welcome-greeting-card relative flex items-center justify-between px-3 sm:px-8",
        style: {
            backgroundImage: `
          linear-gradient(
            90deg,
            rgba(0, 19, 47, 0.82) 0%,
            rgba(0, 19, 47, 0.55) 55%,
            rgba(0, 19, 47, 0.18) 100%
          ),
          url("${image}")
        `,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        },
        children: [
            _jsxs("div", {
                className: "relative z-10 min-w-0 flex-1 pr-2",
                children: [
                    _jsxs("h2", {
                        className: "text-white text-sm sm:text-xl font-bold leading-tight mb-1 drop-shadow-md truncate inline-flex items-center gap-1.5 max-w-full",
                        children: [
                            `${greeting}, ${displayName}!`,
                            _jsx("button", {
                                type: "button",
                                onClick: toggleGreetingSpeech,
                                className: "inline-flex items-center justify-center shrink-0 rounded-full p-1 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/70 transition-colors",
                                "aria-label": isSpeaking ? "Mute greeting speech" : "Play greeting speech",
                                "aria-pressed": isSpeaking,
                                title: isSpeaking ? "Mute greeting" : "Play greeting",
                                children: isSpeaking
                                    ? _jsx(Volume2, { size: 15, strokeWidth: 2.4 })
                                    : _jsx(VolumeX, { size: 15, strokeWidth: 2.4 }),
                            }),
                        ],
                    }),
                    _jsx("p", {
                        className: "text-white text-[10px] sm:text-sm font-medium leading-tight drop-shadow-sm line-clamp-1",
                        children: message,
                    }),
                ],
            }),
            _jsxs("div", {
                className: "relative z-10 shrink-0 flex flex-col items-end justify-center gap-1 sm:gap-1.5 text-white drop-shadow-md",
                children: [
                    _jsx("span", {
                        className: "text-[10px] sm:text-sm font-bold whitespace-nowrap max-w-[115px] sm:max-w-[180px] truncate",
                        children: weatherLocation,
                    }),
                    _jsx("span", {
                        className: "text-[10px] sm:text-sm font-bold whitespace-nowrap",
                        children: formattedTime,
                    }),
                    _jsx("span", {
                        className: "text-[10px] sm:text-sm font-bold whitespace-nowrap",
                        children: weatherLoading || temperature === null
                            ? '--°C'
                            : `${Math.round(temperature)}°C`,
                    }),
                ],
            }),
        ],
    }));
}
// ============================================
// SPORTS LIVE SCORECARD - CRICKET ONLY
// ============================================
function SportsScoreCard() {
    const [activeTab, setActiveTab] = useState('inprogress');
    const tabContent = {
        inprogress: {
            status: 'LIVE MATCHES',
            teams: [
                { flag: '🇮🇳', name: 'India' },
                { flag: '🇦🇺', name: 'Australia' },
            ],
            action: 'View live scores',
            note: 'Check Cricbuzz for current live matches and scores.',
        },
        upcoming: {
            status: 'UPCOMING MATCHES',
            teams: [
                { flag: '🏴', name: 'England' },
                { flag: '🇿🇦', name: 'South Africa' },
            ],
            action: 'View fixtures',
            note: 'Check Cricbuzz for confirmed fixtures, dates and timings.',
        },
        recent: {
            status: 'RECENT RESULTS',
            teams: [
                { flag: '🇳🇿', name: 'New Zealand' },
                { flag: '🇵🇰', name: 'Pakistan' },
            ],
            action: 'View results',
            note: 'Check Cricbuzz for completed match results and scorecards.',
        },
    };
    const selected = tabContent[activeTab];
    return (_jsxs("div", { className: "bg-white rounded-xl border border-news-ash shadow-sm overflow-hidden", children: [_jsxs("div", { className: "bg-gradient-to-r from-[#003478] to-[#00132F] text-white px-4 py-3 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Trophy, { size: 19 }), _jsx("span", { className: "font-bold text-sm", children: "Cricket Score Centre" })] }), _jsxs("span", { className: "flex items-center gap-1.5 text-[10px] font-semibold text-blue-100", children: [_jsx("span", { className: "w-2 h-2 rounded-full bg-red-400 animate-pulse" }), "MATCH CENTRE"] })] }), _jsxs("div", { className: "p-3", children: [_jsxs("div", { className: "flex items-center gap-2 mb-3", children: [_jsx("span", { className: "text-xl", children: "\uD83C\uDFCF" }), _jsx("h3", { className: "text-sm font-bold text-news-ink", children: "Cricket" })] }), _jsx("div", { className: "grid grid-cols-3 gap-1.5 p-1 bg-gray-100 rounded-lg mb-3", children: [
                            ['inprogress', 'In Progress'],
                            ['upcoming', 'Upcoming'],
                            ['recent', 'Recent'],
                        ].map(([key, label]) => (_jsx("button", { type: "button", onClick: () => setActiveTab(key), className: `min-w-0 rounded-md px-1.5 py-2 text-[10px] sm:text-xs font-bold transition-colors ${activeTab === key
                                ? 'bg-[#D90012] text-white shadow-sm'
                                : 'text-gray-600 hover:bg-white hover:text-news-ink'}`, "aria-pressed": activeTab === key, children: label }, key))) }), _jsxs("div", { className: "rounded-lg border border-gray-200 overflow-hidden", children: [_jsxs("div", { className: "flex items-center justify-between gap-2 bg-gray-50 px-3 py-2 border-b border-gray-200", children: [_jsx("span", { className: "text-[10px] font-bold tracking-wide text-gray-600", children: selected.status }), activeTab === 'inprogress' && (_jsxs("span", { className: "inline-flex items-center gap-1 text-[9px] font-bold text-red-600", children: [_jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" }), "LIVE"] }))] }), _jsxs("div", { className: "grid grid-cols-[1fr_auto] items-center gap-3 p-3", children: [_jsx("div", { className: "flex flex-col gap-3 min-w-0", children: selected.teams.map((team) => (_jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [_jsx("span", { className: "text-xl leading-none", "aria-hidden": "true", children: team.flag }), _jsx("span", { className: "text-xs sm:text-sm font-bold text-news-ink truncate", children: team.name })] }, team.name))) }), _jsxs("div", { className: "min-w-[112px] text-right border-l border-gray-200 pl-3", children: [_jsx("p", { className: "text-[10px] text-gray-500 mb-1", children: activeTab === 'inprogress'
                                                    ? 'Live score'
                                                    : activeTab === 'upcoming'
                                                        ? 'Match schedule'
                                                        : 'Match result' }), _jsxs("a", { href: "https://www.cricbuzz.com/", target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center justify-end gap-1 text-[11px] font-bold text-news-red hover:underline", children: [selected.action, _jsx(ExternalLink, { size: 12 })] })] })] }), _jsx("div", { className: "px-3 py-2 bg-blue-50 border-t border-blue-100", children: _jsx("p", { className: "text-[10px] leading-relaxed text-blue-900", children: selected.note }) })] }), _jsx("p", { className: "text-[9px] text-gray-400 text-center mt-2", children: "Team names shown are illustrative. Scores and fixtures are not fetched in this card." })] })] }));
}
// ============================================
// EMPTY NEWS MESSAGE
// ============================================
function EmptyNews({ message }) {
    return (_jsx("div", { className: "bg-white rounded-lg border border-news-ash p-5 text-center text-sm text-news-slate", children: message }));
}
// ============================================
// MAIN HEADLINES LARGE IMAGE CAROUSEL
// ============================================
function MainHeadlineCarousel({ articles, }) {
    const { navigate } = useApp();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const activeArticle = articles[currentIndex];
    useEffect(() => {
        if (articles.length <= 1 || isPaused)
            return;
        const timer = window.setInterval(() => {
            setCurrentIndex((current) => (current + 1) % articles.length);
        }, 5000);
        return () => window.clearInterval(timer);
    }, [articles.length, isPaused]);
    useEffect(() => {
        setCurrentIndex(0);
    }, [articles.length]);
    if (!activeArticle)
        return null;
    const previousSlide = () => {
        setCurrentIndex((current) => current === 0 ? articles.length - 1 : current - 1);
    };
    const nextSlide = () => {
        setCurrentIndex((current) => (current + 1) % articles.length);
    };
    return (_jsx("div", { className: "w-full", onMouseEnter: () => setIsPaused(true), onMouseLeave: () => setIsPaused(false), children: _jsxs("div", { className: "relative w-full h-[260px] sm:h-[340px] lg:h-[410px] rounded-2xl overflow-hidden bg-[#00132F] shadow-lg group", children: [activeArticle.image ? (_jsx("img", { src: activeArticle.image, alt: activeArticle.headline, className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" }, activeArticle.id)) : (_jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[#003478] to-[#00132F]" })), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/5" }), _jsx("button", { type: "button", onClick: () => {
                        const category = String(activeArticle.category || '').trim();
                        if (category) {
                            navigate({
                                name: 'category',
                                category,
                            });
                        }
                        else {
                            navigate({
                                name: 'article',
                                id: activeArticle.id,
                            });
                        }
                    }, className: "absolute inset-0 z-10 w-full h-full text-left flex flex-col justify-end p-5 sm:p-8 pb-12 sm:pb-14", "aria-label": `View ${activeArticle.category || 'news'} category`, children: _jsxs("div", { className: "max-w-3xl", children: [_jsx("span", { className: "inline-block bg-news-red text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded mb-3", children: activeArticle.category || 'Top Headlines' }), _jsx("h2", { className: "text-white text-xl sm:text-3xl lg:text-4xl font-bold leading-tight drop-shadow-md line-clamp-3", children: activeArticle.headline }), activeArticle.summary && (_jsx("p", { className: "text-white/90 text-xs sm:text-sm lg:text-base mt-3 max-w-2xl leading-relaxed line-clamp-2", children: activeArticle.summary })), _jsxs("span", { className: "inline-flex items-center gap-2 text-white text-xs sm:text-sm font-semibold mt-4", children: ["Read Full Story", _jsx(ChevronRight, { size: 17 })] })] }) }), articles.length > 1 && (_jsx("button", { type: "button", onClick: previousSlide, "aria-label": "Previous headline", className: "absolute z-20 left-3 sm:left-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-news-red text-white flex items-center justify-center backdrop-blur-sm transition-all", children: _jsx(ChevronLeft, { size: 25 }) })), articles.length > 1 && (_jsx("button", { type: "button", onClick: nextSlide, "aria-label": "Next headline", className: "absolute z-20 right-3 sm:right-5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-news-red text-white flex items-center justify-center backdrop-blur-sm transition-all", children: _jsx(ChevronRight, { size: 25 }) })), articles.length > 1 && (_jsxs("div", { className: "absolute z-20 top-4 right-4 bg-black/50 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm", children: [currentIndex + 1, " / ", articles.length] })), articles.length > 1 && (_jsx("div", { className: "absolute z-20 bottom-4 left-0 right-0 flex items-center justify-center gap-2", children: articles.map((article, index) => (_jsx("button", { type: "button", onClick: () => setCurrentIndex(index), "aria-label": `Go to headline ${index + 1}`, className: `h-2 rounded-full transition-all duration-300 ${currentIndex === index
                            ? 'w-7 bg-news-red'
                            : 'w-2 bg-white/70 hover:bg-white'}` }, article.id))) }))] }) }));
}
// ============================================
// NEWS CAROUSEL
// ============================================
function NewsCarousel({ articles, variant = 'default', }) {
    return (_jsx(SlidingNewsCarousel, { articles: articles, variant: variant }));
}
// ============================================
// ONE-CARD-AT-A-TIME CAROUSEL
// ============================================
function SlidingNewsCarousel({ articles, variant = 'image', }) {
    const scrollRef = useRef(null);
    const moveOneCard = (direction) => {
        const container = scrollRef.current;
        if (!container)
            return;
        const firstCard = container.querySelector('[data-slide-card]');
        if (!firstCard)
            return;
        const gap = 12;
        const cardWidth = firstCard.getBoundingClientRect().width;
        container.scrollBy({
            left: direction === 'right'
                ? cardWidth + gap
                : -(cardWidth + gap),
            behavior: 'smooth',
        });
    };
    return (_jsxs("div", { className: "flex items-stretch gap-2 w-full min-w-0", children: [_jsx("button", { type: "button", onClick: () => moveOneCard('left'), "aria-label": "Previous article", className: "shrink-0 self-center w-8 h-10 sm:w-9 sm:h-12 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-news-ink shadow-sm hover:bg-news-red hover:text-white hover:border-news-red transition-all", children: _jsx(ChevronLeft, { size: 23, strokeWidth: 2.5 }) }), _jsx("div", { ref: scrollRef, className: "flex-1 min-w-0 flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory", style: {
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                }, children: articles.map((article) => (_jsx("div", { "data-slide-card": true, className: "flex-none w-full sm:w-[calc((100%-12px)/2)] lg:w-[calc((100%-24px)/3)] snap-start", children: _jsx(ArticleCard, { article: article, variant: variant }) }, article.id))) }), _jsx("button", { type: "button", onClick: () => moveOneCard('right'), "aria-label": "Next article", className: "shrink-0 self-center w-8 h-10 sm:w-9 sm:h-12 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-news-ink shadow-sm hover:bg-news-red hover:text-white hover:border-news-red transition-all", children: _jsx(ChevronRight, { size: 23, strokeWidth: 2.5 }) })] }));
}
// ============================================
// WEATHER DESCRIPTION
// ============================================
function getWeatherDescription(code) {
    if (code === 0)
        return 'Clear sky';
    if (code === 1)
        return 'Mainly clear';
    if (code === 2)
        return 'Partly cloudy';
    if (code === 3)
        return 'Overcast';
    if (code === 45 || code === 48)
        return 'Fog';
    if ([51, 53, 55, 56, 57].includes(code))
        return 'Drizzle';
    if ([61, 63, 65, 66, 67].includes(code))
        return 'Rain';
    if ([71, 73, 75, 77, 85, 86].includes(code))
        return 'Snow';
    if ([80, 81, 82].includes(code))
        return 'Rain showers';
    if ([95, 96, 99].includes(code))
        return 'Thunderstorm';
    return 'Weather information';
}
// ============================================
// WEATHER ICON
// ============================================
function WeatherIcon({ code, size = 24, }) {
    const iconProps = {
        size,
        strokeWidth: 1.8,
    };
    if (code === 0) {
        return _jsx(Sun, { ...iconProps, className: "text-yellow-400" });
    }
    if (code === 1 || code === 2) {
        return _jsx(CloudSun, { ...iconProps, className: "text-yellow-300" });
    }
    if (code === 3) {
        return _jsx(Cloud, { ...iconProps, className: "text-gray-400" });
    }
    if ([45, 48].includes(code)) {
        return _jsx(CloudFog, { ...iconProps, className: "text-gray-400" });
    }
    if ([51, 53, 55, 56, 57].includes(code)) {
        return _jsx(CloudDrizzle, { ...iconProps, className: "text-blue-400" });
    }
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return _jsx(CloudRain, { ...iconProps, className: "text-blue-500" });
    }
    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return _jsx(CloudSnow, { ...iconProps, className: "text-blue-200" });
    }
    if ([95, 96, 99].includes(code)) {
        return _jsx(CloudLightning, { ...iconProps, className: "text-yellow-500" });
    }
    return _jsx(Cloud, { ...iconProps, className: "text-gray-400" });
}
// ============================================
// WEATHER INFO
// ============================================
function WeatherInfo({ icon, label, value, }) {
    return (_jsxs("div", { className: "flex flex-col items-center text-center gap-1 px-1", children: [_jsx("span", { className: "text-news-red", children: icon }), _jsx("span", { className: "text-[10px] text-gray-500", children: label }), _jsx("span", { className: "text-xs font-bold text-gray-800", children: value })] }));
}
// ============================================
// AUTOMATIC ADVERTISEMENT CAROUSEL
// ============================================
function AdvertisementCarousel() {
    const advertisements = [
        {
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',
            alt: 'Smart watch advertisement',
        },
        {
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900',
            alt: 'Real estate advertisement',
        },
    ];
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
        const timer = window.setInterval(() => {
            setCurrentIndex((current) => (current + 1) % advertisements.length);
        }, 5000);
        return () => window.clearInterval(timer);
    }, []);
    const activeAd = advertisements[currentIndex];
    return (_jsxs("div", { className: "w-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden", children: [_jsx("div", { className: "bg-gray-100 text-gray-500 text-[10px] font-semibold tracking-widest text-center py-1", children: "ADVERTISEMENT" }), _jsxs("div", { className: "relative w-full h-[130px] sm:h-[150px] overflow-hidden bg-gray-100", children: [_jsx("img", { src: activeAd.image, alt: activeAd.alt, loading: "lazy", className: "block w-full h-full object-cover transition-opacity duration-700" }, activeAd.image), _jsx("div", { className: "absolute bottom-2 left-0 right-0 flex justify-center gap-1.5", children: advertisements.map((ad, index) => (_jsx("button", { type: "button", onClick: () => setCurrentIndex(index), "aria-label": `Show advertisement ${index + 1}`, "aria-pressed": currentIndex === index, className: `h-1.5 rounded-full transition-all duration-300 ${currentIndex === index
                                ? 'w-5 bg-white'
                                : 'w-1.5 bg-white/60'}` }, ad.image))) })] })] }));
}
// ============================================
// GOLD AND SILVER RATES
// ============================================
function GoldSilverRates() {
    const [activeMetal, setActiveMetal] = useState('gold');
    const [goldPrice, setGoldPrice] = useState(null);
    const [silverPrice, setSilverPrice] = useState(null);
    const [updatedAt, setUpdatedAt] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const formatPrice = (price) => new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(price);
    useEffect(() => {
        let active = true;
        async function fetchMetalPrices() {
            try {
                const [goldResponse, silverResponse] = await Promise.all([
                    fetch('https://api.gold-api.com/price/XAU/INR'),
                    fetch('https://api.gold-api.com/price/XAG/INR'),
                ]);
                if (!goldResponse.ok || !silverResponse.ok) {
                    throw new Error('Unable to fetch current metal prices.');
                }
                const goldData = await goldResponse.json();
                const silverData = await silverResponse.json();
                if (!Number.isFinite(goldData.price) ||
                    !Number.isFinite(silverData.price) ||
                    goldData.price <= 0 ||
                    silverData.price <= 0) {
                    throw new Error('Invalid price data received.');
                }
                if (!active)
                    return;
                const gramsPerTroyOunce = 31.1035;
                setGoldPrice(goldData.price / gramsPerTroyOunce);
                setSilverPrice(silverData.price / gramsPerTroyOunce);
                setUpdatedAt(goldData.updatedAt || new Date().toISOString());
                setError('');
            }
            catch (err) {
                if (!active)
                    return;
                setError(err instanceof Error
                    ? err.message
                    : 'Unable to load metal prices.');
            }
            finally {
                if (active)
                    setLoading(false);
            }
        }
        fetchMetalPrices();
        const timer = window.setInterval(fetchMetalPrices, 5 * 60 * 1000);
        return () => {
            active = false;
            window.clearInterval(timer);
        };
    }, []);
    const goldRates = goldPrice !== null
        ? [
            {
                label: '24K Gold',
                purity: '99.9%',
                price: goldPrice,
            },
            {
                label: '22K Gold',
                purity: '91.6%',
                price: (goldPrice * 22) / 24,
            },
            {
                label: '18K Gold',
                purity: '75%',
                price: (goldPrice * 18) / 24,
            },
        ]
        : [];
    const silverRates = silverPrice !== null
        ? [
            { label: '1 Gram', price: silverPrice },
            { label: '10 Grams', price: silverPrice * 10 },
            { label: '100 Grams', price: silverPrice * 100 },
            { label: '1 Kilogram', price: silverPrice * 1000 },
        ]
        : [];
    return (_jsxs("div", { className: "bg-white rounded-xl border border-news-ash shadow-sm overflow-hidden", children: [_jsx("div", { className: "bg-gradient-to-r from-[#003478] to-[#00132F] text-white px-3 py-2", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm font-bold", children: "Gold & Silver Rates" }), _jsx("p", { className: "text-[9px] text-blue-100 mt-0.5", children: "Daily precious metal prices" })] }), _jsx("span", { className: "text-xl", children: "\uD83D\uDCB0" })] }) }), _jsxs("div", { className: "p-2", children: [_jsxs("div", { className: "grid grid-cols-2 gap-2 mb-2", children: [_jsxs("button", { type: "button", onClick: () => setActiveMetal('gold'), "aria-pressed": activeMetal === 'gold', className: `flex items-center justify-center gap-1.5 py-2 rounded-lg border font-bold text-xs transition-all ${activeMetal === 'gold'
                                    ? 'bg-amber-100 border-amber-400 text-amber-900 shadow-sm'
                                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-amber-50'}`, children: [_jsx("span", { children: "\uD83D\uDFE1" }), "Gold"] }), _jsxs("button", { type: "button", onClick: () => setActiveMetal('silver'), "aria-pressed": activeMetal === 'silver', className: `flex items-center justify-center gap-1.5 py-2 rounded-lg border font-bold text-xs transition-all ${activeMetal === 'silver'
                                    ? 'bg-slate-200 border-slate-400 text-slate-900 shadow-sm'
                                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-slate-100'}`, children: [_jsx("span", { children: "\u26AA" }), "Silver"] })] }), loading && (_jsxs("div", { className: "py-5 text-center", children: [_jsx("div", { className: "mx-auto w-6 h-6 border-2 border-gray-200 border-t-news-red rounded-full animate-spin" }), _jsx("p", { className: "text-xs text-gray-500 mt-2", children: "Loading metal prices..." })] })), !loading && error && (_jsxs("div", { className: "py-4 text-center", children: [_jsx("p", { className: "text-xs text-red-600", children: error }), _jsx("button", { type: "button", onClick: () => window.location.reload(), className: "text-xs text-news-red font-semibold mt-2 hover:underline", children: "Try again" })] })), !loading &&
                        !error &&
                        activeMetal === 'gold' &&
                        goldPrice !== null && (_jsxs("div", { children: [_jsxs("div", { className: "flex items-center justify-between mb-2", children: [_jsxs("div", { children: [_jsx("h4", { className: "text-xs font-bold text-news-ink", children: "Gold Prices" }), _jsx("p", { className: "text-[9px] text-gray-500", children: "Price per gram" })] }), _jsx("span", { className: "text-xl", children: "\uD83D\uDFE1" })] }), _jsx("div", { className: "grid grid-cols-3 gap-2", children: goldRates.map((item, index) => (_jsxs("div", { className: `min-w-0 rounded-lg px-2 py-2.5 border text-center ${index === 0
                                        ? 'bg-amber-50 border-amber-200'
                                        : 'bg-gray-50 border-gray-100'}`, children: [_jsx("p", { className: "text-[10px] font-bold text-gray-800", children: item.label }), _jsxs("p", { className: "text-[9px] text-gray-500 mt-0.5", children: ["Purity ", item.purity] }), _jsx("p", { className: "text-xs font-bold text-amber-800 mt-1 break-words", children: formatPrice(item.price) }), _jsx("p", { className: "text-[9px] text-gray-500", children: "Per gram" })] }, item.label))) })] })), !loading &&
                        !error &&
                        activeMetal === 'silver' &&
                        silverPrice !== null && (_jsxs("div", { children: [_jsxs("div", { className: "flex items-center justify-between mb-2", children: [_jsxs("div", { children: [_jsx("h4", { className: "text-xs font-bold text-news-ink", children: "Silver Prices" }), _jsx("p", { className: "text-[9px] text-gray-500", children: "Indicative silver rates" })] }), _jsx("span", { className: "text-xl", children: "\u26AA" })] }), _jsx("div", { className: "grid grid-cols-2 gap-2", children: silverRates.map((item, index) => (_jsxs("div", { className: `min-w-0 rounded-lg px-2 py-2.5 border text-center ${index === 0
                                        ? 'bg-slate-100 border-slate-300'
                                        : 'bg-gray-50 border-gray-100'}`, children: [_jsx("p", { className: "text-[10px] font-bold text-gray-800", children: item.label }), _jsx("p", { className: "text-xs font-bold text-slate-800 mt-1 break-words", children: formatPrice(item.price) })] }, item.label))) })] })), !loading && !error && (_jsx("div", { className: "border-t border-news-ash mt-2 pt-1.5", children: _jsxs("p", { className: "text-[9px] text-gray-500 text-center", children: ["Updated:", ' ', updatedAt
                                    ? new Date(updatedAt).toLocaleString('en-IN')
                                    : 'Not available'] }) })), _jsx("p", { className: "text-[8px] text-gray-400 leading-relaxed mt-1.5", children: "Indicative spot prices only. Actual jewellery prices may vary due to GST, making charges and jeweller premiums." })] })] }));
}
// ============================================
// CATEGORY ROW
// ============================================
function CategoryRow({ title, categoryKey, articles, variant = 'default', }) {
    const { navigate } = useApp();
    return (_jsxs("section", { className: "w-full min-w-0", children: [_jsx(SectionTitle, { title: title }), articles.length > 0 ? (_jsx(NewsCarousel, { articles: articles, variant: variant })) : (_jsx(EmptyNews, { message: `No ${title.toLowerCase()} news available yet.` })), _jsxs("button", { type: "button", onClick: () => navigate({
                    name: 'category',
                    category: categoryKey,
                }), className: "text-sm text-news-red hover:text-news-redDark font-semibold mt-2 inline-flex items-center gap-1", children: ["More ", title, " \u2192"] })] }));
}
export default HomePage;
