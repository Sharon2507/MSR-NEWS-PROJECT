
import {
  jsx as _jsx,
  jsxs as _jsxs,
  Fragment as _Fragment,
} from 'react/jsx-runtime';

import { useEffect } from 'react';

import { AppProvider, useApp } from './context';

import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import SearchPage from './pages/SearchPage';

import { CalendarPage } from './pages/CalendarPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SavedNewsPage } from './pages/SavedNewsPage';

import { UserLoginPage } from './pages/UserAuth';
import { UserRegisterPage } from './pages/UserRegister';

import { ReporterLoginPage } from './pages/ReporterLogin';
import { ReporterRegisterPage } from './pages/ReporterRegister';
import { ReporterDashboardPage } from './pages/ReporterDashboard';

import { AudioNewsPage } from './pages/AudioNewsPage';
import GamesPage from './pages/GamesPage';

// Admin pages
import { AdminLoginPage } from './pages/admin/AdminLogin';
import { AdminDashboardPage } from './pages/admin/AdminDashboard';
import { AdminModulePage } from './pages/admin/AdminModulePage';

// --------------------------------------------------
// ADMIN ROUTE GUARD
// --------------------------------------------------

function AdminRouteGuard({ children }) {
  const { adminSession, navigate } = useApp();

  useEffect(() => {
    if (!adminSession?.loggedIn) {
      navigate({ name: 'adminLogin' });
    }
  }, [adminSession, navigate]);

  if (!adminSession?.loggedIn) {
    return _jsx('div', {
      className:
        'flex min-h-screen items-center justify-center bg-[#F3F6FB]',
      children: _jsxs('div', {
        className: 'text-center',
        children: [
          _jsx('div', {
            className:
              'mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-[#102B55]',
          }),
          _jsx('p', {
            className: 'font-semibold text-gray-600',
            children: 'Redirecting to admin login...',
          }),
        ],
      }),
    });
  }

  return _jsx(_Fragment, {
    children: children,
  });
}

// --------------------------------------------------
// MAIN ROUTER
// --------------------------------------------------

function Router() {
  const { route } = useApp();

  switch (route.name) {
    case 'home':
      return _jsx(HomePage, {});

    case 'category':
      return _jsx(CategoryPage, {
        category: route.category,
      });

    case 'audioNews':
      return _jsx(AudioNewsPage, {});

    case 'games':
      return _jsx(GamesPage, {});

    case 'article':
      return _jsx(ArticleDetailPage, {
        id: route.id,
      });

    case 'search':
      return _jsx(SearchPage, {});

    case 'calendar':
      return _jsx(CalendarPage, {});

    case 'notifications':
      return _jsx(NotificationsPage, {});

    case 'profile':
      return _jsx(ProfilePage, {});

    case 'savedNews':
      return _jsx(SavedNewsPage, {});

    case 'login':
      return _jsx(UserLoginPage, {});

    case 'userRegister':
      return _jsx(UserRegisterPage, {});

    case 'reporterLogin':
      return _jsx(ReporterLoginPage, {});

    case 'reporterRegister':
      return _jsx(ReporterRegisterPage, {});

    case 'reporterDashboard':
      return _jsx(ReporterDashboardPage, {});

    case 'otp':
      return _jsx(HomePage, {});

    case 'adminLogin':
      return _jsx(AdminLoginPage, {});

    case 'adminDashboard':
      return _jsx(AdminRouteGuard, {
        children: _jsx(AdminDashboardPage, {}),
      });

    case 'adminModule':
      return _jsx(AdminRouteGuard, {
        children: _jsx(AdminModulePage, {
          module: route.module,
        }),
      });

    default:
      return _jsx(HomePage, {});
  }
}

// --------------------------------------------------
// TOAST NOTIFICATION
// --------------------------------------------------

function Toast() {
  const { toast } = useApp();

  if (!toast) {
    return null;
  }

  return _jsx('div', {
    className:
      'fixed bottom-6 left-1/2 z-[100] max-w-[90vw] -translate-x-1/2 animate-fadeIn rounded-lg bg-news-ink px-5 py-3 text-sm font-medium text-white shadow-headline',
    children: toast,
  });
}

// --------------------------------------------------
// APPLICATION SHELL
// --------------------------------------------------

function Shell() {
  const { route } = useApp();

  const isAuthPage =
    route.name === 'login' ||
    route.name === 'userRegister' ||
    route.name === 'reporterLogin' ||
    route.name === 'reporterRegister' ||
    route.name === 'otp';

  const isAdminPage =
    route.name === 'adminLogin' ||
    route.name === 'adminDashboard' ||
    route.name === 'adminModule';

  // Games page is displayed without the main MSR NEWS header/footer.
  const isGamesPage = route.name === 'games';

  return _jsxs('div', {
    className: `flex min-h-screen flex-col ${
      isGamesPage ? 'bg-[#F7F9FC]' : 'bg-news-paper'
    }`,
    children: [
      !isAuthPage && !isAdminPage && !isGamesPage && _jsx(Header, {}),

      _jsx('main', {
        className: 'flex-1',
        children: _jsx(Router, {}),
      }),

      !isAuthPage && !isAdminPage && !isGamesPage && _jsx(Footer, {}),

      _jsx(Toast, {}),
    ],
  });
}

// --------------------------------------------------
// ROOT APP
// --------------------------------------------------

export default function App() {
  return _jsx(AppProvider, {
    children: _jsx(Shell, {}),
  });
}
