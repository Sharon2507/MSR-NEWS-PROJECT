
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import * as store from './storage';
import { tr } from './utils';
import i18n from './i18n';

import { getUserProfile } from './services/userService';

const AppContext = createContext(null);

// --------------------------------------------------
// USE APP HOOK
// --------------------------------------------------

export function useApp() {
  const ctx = useContext(AppContext);

  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }

  return ctx;
}

// --------------------------------------------------
// HASH ROUTING
// --------------------------------------------------

function parseHash() {
  const hash = window.location.hash.replace(/^#/, '');

  if (!hash || hash === '/') {
    return { name: 'home' };
  }

  if (hash === '/admin-login') {
    return { name: 'adminLogin' };
  }

  if (hash === '/admin/dashboard') {
    return { name: 'adminDashboard' };
  }

  if (hash === '/admin/categories') {
    return { name: 'adminCategories' };
  }

  const adminModuleMatch = hash.match(/^\/admin\/module\/([^/?]+)/);

  if (adminModuleMatch) {
    const moduleName = decodeURIComponent(adminModuleMatch[1]);

    const validModules = [
      'users',
      'reporters',
      'kyc',
      'newsQueue',
      'editor',
      'breakingNews',
      'categories',
      'locations',
      'notifications',
      'analytics',
      'auditLog',
    ];

    if (validModules.includes(moduleName)) {
      return {
        name: 'adminModule',
        module: moduleName,
      };
    }
  }

  const [path, query] = hash.split('?');
  const parts = path.split('/').filter(Boolean);

  if (!parts.length) {
    return { name: 'home' };
  }

  switch (parts[0]) {
    case 'home':
      return { name: 'home' };

    case 'audioNews':
      return { name: 'audioNews' };

    case 'games':
      return { name: 'games' };

    case 'category':
      return {
        name: 'category',
        category: decodeURIComponent(parts[1] ?? 'Home'),
      };

    case 'article':
      return {
        name: 'article',
        id: parts[1] ?? '',
      };

    case 'search':
      return {
        name: 'search',
        q: decodeURIComponent(query?.split('=')[1] ?? ''),
      };

    case 'calendar':
      return { name: 'calendar' };

    case 'notifications':
      return { name: 'notifications' };

    case 'profile':
      return { name: 'profile' };

    // SAVED NEWS
    case 'savedNews':
      return { name: 'savedNews' };

    case 'login':
      return { name: 'login' };

    case 'userRegister':
      return { name: 'userRegister' };

    case 'reporterLogin':
      return { name: 'reporterLogin' };

    case 'reporterRegister':
      return { name: 'reporterRegister' };

    case 'reporterDashboard':
      return { name: 'reporterDashboard' };

    case 'otp':
      return {
        name: 'otp',
        mode: parts[1] === 'reporter' ? 'reporter' : 'user',
      };

    default:
      return { name: 'home' };
  }
}

// --------------------------------------------------
// ROUTE TO HASH
// --------------------------------------------------

function routeToHash(r) {
  switch (r.name) {
    case 'home':
      return '#/';

    case 'audioNews':
      return '#/audioNews';

    case 'games':
      return '#/games';

    case 'category':
      return `#/category/${encodeURIComponent(r.category)}`;

    case 'article':
      return `#/article/${r.id}`;

    case 'search':
      return `#/search?q=${encodeURIComponent(r.q)}`;

    case 'calendar':
      return '#/calendar';

    case 'notifications':
      return '#/notifications';

    case 'profile':
      return '#/profile';

    // SAVED NEWS
    case 'savedNews':
      return '#/savedNews';

    case 'login':
      return '#/login';

    case 'userRegister':
      return '#/userRegister';

    case 'reporterLogin':
      return '#/reporterLogin';

    case 'reporterRegister':
      return '#/reporterRegister';

    case 'reporterDashboard':
      return '#/reporterDashboard';

    case 'otp':
      return `#/otp/${r.mode}`;

    case 'adminLogin':
      return '#/admin-login';

    case 'adminDashboard':
      return '#/admin/dashboard';

    case 'adminCategories':
      return '#/admin/categories';

    case 'adminModule':
      return `#/admin/module/${encodeURIComponent(r.module)}`;

    default:
      return '#/';
  }
}

// --------------------------------------------------
// LOAD ADMIN SESSION
// --------------------------------------------------

function loadAdminSession() {
  try {
    const saved = localStorage.getItem('msr_demo_admin_session');

    if (!saved) {
      return null;
    }

    const parsed = JSON.parse(saved);

    if (parsed?.loggedIn === true && parsed?.email) {
      return parsed;
    }

    return null;
  } catch {
    return null;
  }
}

// --------------------------------------------------
// APP PROVIDER
// --------------------------------------------------

export function AppProvider({ children }) {
  const [route, setRoute] = useState(parseHash);

  // Language resets to English after refresh.
  const [lang, setLangState] = useState('en');

  const [location, setLocationState] = useState(
    store.loadLocation()
  );

  const [district, setDistrictState] = useState(
    store.loadDistrict()
  );

  const [session, setSession] = useState(
    store.loadSession()
  );

  const [adminSession, setAdminSession] = useState(
    loadAdminSession
  );

  const [toast, setToast] = useState(null);

  // Authenticated backend user.
  const [currentUser, setCurrentUser] = useState(null);

  // --------------------------------------------------
  // INITIALIZE LANGUAGE
  // --------------------------------------------------

  useEffect(() => {
    void i18n.changeLanguage('en');
  }, []);

  // --------------------------------------------------
  // LISTEN TO BROWSER URL CHANGES
  // --------------------------------------------------

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
    };

    window.addEventListener('hashchange', onHash);

    return () => {
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  // --------------------------------------------------
  // SCROLL TO TOP AFTER NAVIGATION
  // --------------------------------------------------

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  const navigate = useCallback((r) => {
    const nextHash = routeToHash(r);

    if (window.location.hash === nextHash) {
      setRoute(parseHash());
    } else {
      window.location.hash = nextHash;
    }
  }, []);

  // --------------------------------------------------
  // GLOBAL LANGUAGE HANDLING
  // --------------------------------------------------

  const setLang = useCallback((l) => {
    if (!['en', 'te', 'hi'].includes(l)) {
      return;
    }

    setLangState(l);
    void i18n.changeLanguage(l);
  }, []);

  // --------------------------------------------------
  // LOCATION
  // --------------------------------------------------

  const setLocation = useCallback((l) => {
    setLocationState(l);
    store.saveLocation(l);
  }, []);

  // --------------------------------------------------
  // DISTRICT
  // --------------------------------------------------

  const setDistrict = useCallback((d) => {
    setDistrictState(d);
    store.saveDistrict(d);
  }, []);

  // --------------------------------------------------
  // USER AND REPORTER SESSION
  // --------------------------------------------------

  const refreshSession = useCallback(() => {
    setSession(store.loadSession());
  }, []);

  // --------------------------------------------------
  // REFRESH AUTHENTICATED USER PROFILE FROM FASTAPI
  // --------------------------------------------------

  const refreshUserProfile = useCallback(async () => {
    const token =
      localStorage.getItem('msr_access_token') ||
      sessionStorage.getItem('msr_access_token');

    if (!token) {
      setCurrentUser(null);
      return null;
    }

    const response = await getUserProfile();

    const profile = response?.data ?? response;

    if (!profile?.id) {
      setCurrentUser(null);
      return null;
    }

    const backendUser = {
      ...profile,
      id: profile.id,
      fullName: profile.full_name,
      mobile: profile.mobile_number,
      email: profile.email,
    };

    setCurrentUser(backendUser);

    // Restore local session when token is valid.
    const existingSession = store.loadSession();

    if (
      existingSession?.type !== 'user' ||
      existingSession?.id !== profile.id
    ) {
      const restoredSession = {
        type: 'user',
        id: profile.id,
      };

      store.saveSession(restoredSession);
      setSession(restoredSession);
    }

    return backendUser;
  }, []);

  // --------------------------------------------------
  // LOAD AUTHENTICATED USER FROM FASTAPI
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadBackendUser = async () => {
      // Keep reporter authentication unchanged.
      if (session?.type === 'reporter') {
        setCurrentUser(null);
        return;
      }

      const token =
        localStorage.getItem('msr_access_token') ||
        sessionStorage.getItem('msr_access_token');

      if (!token) {
        setCurrentUser(null);
        return;
      }

      try {
        const response = await getUserProfile();

        if (!active) {
          return;
        }

        const profile = response?.data ?? response;

        if (!profile?.id) {
          setCurrentUser(null);
          return;
        }

        const backendUser = {
          ...profile,
          id: profile.id,
          fullName: profile.full_name,
          mobile: profile.mobile_number,
          email: profile.email,
        };

        setCurrentUser(backendUser);

        // Restore frontend session if necessary.
        if (
          session?.type !== 'user' ||
          session?.id !== profile.id
        ) {
          const restoredSession = {
            type: 'user',
            id: profile.id,
          };

          store.saveSession(restoredSession);
          setSession(restoredSession);
        }
      } catch (error) {
        if (!active) {
          return;
        }

        console.error(
          'Unable to load user profile:',
          error
        );

        setCurrentUser(null);
      }
    };

    void loadBackendUser();

    return () => {
      active = false;
    };
  }, [session?.type, session?.id]);

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  const logout = useCallback(() => {
    localStorage.removeItem('msr_access_token');
    sessionStorage.removeItem('msr_access_token');

    const emptySession = {
      type: null,
      id: null,
    };

    store.saveSession(emptySession);

    setSession(emptySession);
    setCurrentUser(null);

    navigate({ name: 'home' });
  }, [navigate]);

  // --------------------------------------------------
  // ADMIN LOGIN - TEMPORARY FRONTEND DEMO
  // --------------------------------------------------

  const adminLogin = useCallback((email, password) => {
    const validEmail = 'admin@msrnews.com';
    const validPassword = 'Admin@123';

    if (
      email.trim().toLowerCase() === validEmail &&
      password === validPassword
    ) {
      const newSession = {
        email: validEmail,
        loggedIn: true,
      };

      localStorage.setItem(
        'msr_demo_admin_session',
        JSON.stringify(newSession)
      );

      setAdminSession(newSession);

      return true;
    }

    return false;
  }, []);

  // --------------------------------------------------
  // ADMIN LOGOUT
  // --------------------------------------------------

  const adminLogout = useCallback(() => {
    localStorage.removeItem('msr_demo_admin_session');

    setAdminSession(null);

    navigate({ name: 'adminLogin' });
  }, [navigate]);

  // --------------------------------------------------
  // TOAST NOTIFICATION
  // --------------------------------------------------

  const showToast = useCallback((msg) => {
    setToast(msg);

    window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  // --------------------------------------------------
  // CURRENT REPORTER
  // --------------------------------------------------

  const currentReporter =
    session?.type === 'reporter' && session?.id
      ? store
          .loadReporters()
          .find((reporter) => reporter.id === session.id) ?? null
      : null;

  // --------------------------------------------------
  // CONTEXT VALUE
  // --------------------------------------------------

  const ctx = {
    route,
    navigate,

    lang,
    setLang,
    t: (key) => tr(lang, key),

    location,
    setLocation,

    district,
    setDistrict,

    session,
    refreshSession,
    logout,

    currentUser,
    refreshUserProfile,
    currentReporter,

    adminSession,
    adminLogin,
    adminLogout,

    toast,
    showToast,
  };

  return (
    <AppContext.Provider value={ctx}>
      {children}
    </AppContext.Provider>
  );
}
