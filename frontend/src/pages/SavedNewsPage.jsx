
import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkX,
  Newspaper,
  ArrowLeft,
  CalendarDays,
  MapPin,
} from 'lucide-react';

import { useApp } from '../context';

import {
  loadArticles,
  loadSavedNews,
  removeSavedNews,
} from '../storage';

import { formatDateTime } from '../utils';
import { getArticleText } from '../articleTranslation';

export function SavedNewsPage() {
  const {
    navigate,
    session,
    currentUser,
    lang,
    t,
  } = useApp();

  const userId =
    session?.type === 'user'
      ? currentUser?.id ?? session?.id
      : null;

  const [savedItems, setSavedItems] = useState([]);
  const [articles, setArticles] = useState([]);

  const refreshSavedNews = () => {
    setArticles(loadArticles());

    if (
      userId === undefined ||
      userId === null ||
      userId === ''
    ) {
      setSavedItems([]);
      return;
    }

    setSavedItems(loadSavedNews(userId));
  };

  useEffect(() => {
    refreshSavedNews();

    window.addEventListener(
      'msr-saved-news-updated',
      refreshSavedNews
    );

    window.addEventListener(
      'storage',
      refreshSavedNews
    );

    return () => {
      window.removeEventListener(
        'msr-saved-news-updated',
        refreshSavedNews
      );

      window.removeEventListener(
        'storage',
        refreshSavedNews
      );
    };
  }, [userId]);

  const savedArticles = useMemo(() => {
    return savedItems
      .map((savedItem) => {
        const article = articles.find(
          (item) =>
            String(item.id) === String(savedItem.articleId)
        );

        if (!article || article.status !== 'published') {
          return null;
        }

        return {
          ...article,
          savedAt: savedItem.savedAt,
        };
      })
      .filter(Boolean)
      .sort(
        (a, b) =>
          new Date(b.savedAt || 0).getTime() -
          new Date(a.savedAt || 0).getTime()
      );
  }, [savedItems, articles]);

  const handleRemove = (articleId) => {
    removeSavedNews(userId, articleId);
    setSavedItems(loadSavedNews(userId));
  };

  const openArticle = (articleId) => {
    navigate({
      name: 'article',
      id: articleId,
    });
  };

  if (session?.type !== 'user' || !userId) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <Bookmark
          size={42}
          className="mx-auto text-slate-300 mb-4"
        />

        <h1 className="font-headline text-2xl font-bold text-news-ink mb-2">
          Login Required
        </h1>

        <p className="text-news-slate mb-6">
          Please log in to your MSR NEWS user account to view your saved news.
        </p>

        <button
          type="button"
          onClick={() => navigate({ name: 'login' })}
          className="bg-[#003478] hover:bg-[#00132F] text-white px-6 py-2.5 rounded-lg font-semibold"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8">

      {/* PAGE HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-4 mb-7">

        <div>
          <button
            type="button"
            onClick={() => navigate({ name: 'home' })}
            className="inline-flex items-center gap-2 text-sm text-news-slate hover:text-[#D90012] mb-4 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-[#8B1E3F]/10 flex items-center justify-center">
              <Bookmark
                size={23}
                className="text-[#8B1E3F]"
              />
            </div>

            <div>
              <h1 className="font-headline text-2xl sm:text-3xl font-black text-news-ink">
                Saved News
              </h1>

              <p className="text-sm text-news-slate mt-1">
                Your bookmarked MSR NEWS articles
              </p>
            </div>
          </div>
        </div>

        <div className="text-sm font-semibold text-news-slate bg-white border border-slate-200 rounded-lg px-4 py-2">
          {savedArticles.length}{' '}
          {savedArticles.length === 1 ? 'Article' : 'Articles'}
        </div>

      </div>

      {/* SAVED ARTICLES */}

      {savedArticles.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {savedArticles.map((article) => {
            const articleText = getArticleText(article, lang);

            return (
              <article
                key={article.id}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >

                {/* IMAGE */}

                <button
                  type="button"
                  onClick={() => openArticle(article.id)}
                  className="block w-full text-left"
                >
                  <div className="relative h-48 bg-slate-100 overflow-hidden">

                    {article.image ? (
                      <img
                        src={article.image}
                        alt={articleText.headline}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Newspaper size={40} />
                      </div>
                    )}

                    <span className="absolute top-3 left-3 bg-[#D90012] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                      {article.category}
                    </span>

                  </div>
                </button>

                {/* ARTICLE DETAILS */}

                <div className="p-4">

                  <button
                    type="button"
                    onClick={() => openArticle(article.id)}
                    className="text-left w-full"
                  >
                    <h2 className="font-headline text-lg font-bold text-news-ink leading-snug hover:text-[#D90012] transition-colors line-clamp-2">
                      {articleText.headline}
                    </h2>

                    <p className="text-sm text-news-slate mt-2 leading-relaxed line-clamp-3">
                      {articleText.summary}
                    </p>
                  </button>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 text-xs text-news-slate">

                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={13} />
                      {formatDateTime(article.date, lang)}
                    </span>

                    {article.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} />
                        {article.location}
                      </span>
                    )}

                  </div>

                  <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-100">

                    <button
                      type="button"
                      onClick={() => openArticle(article.id)}
                      className="text-sm font-bold text-[#003478] hover:text-[#D90012] transition-colors"
                    >
                      Read Article
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRemove(article.id)}
                      title="Remove from Saved News"
                      aria-label="Remove from Saved News"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-[#8B1E3F] transition-colors"
                    >
                      <BookmarkX size={17} />
                      Remove
                    </button>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      ) : (

        /* EMPTY STATE */

        <div className="bg-white border border-slate-200 rounded-xl px-5 py-16 text-center">

          <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <Bookmark
              size={30}
              className="text-slate-400"
            />
          </div>

          <h2 className="font-headline text-xl font-bold text-news-ink">
            No Saved News Yet
          </h2>

          <p className="text-sm text-news-slate max-w-md mx-auto mt-2">
            Articles you bookmark will appear here. Open any news article and tap the bookmark icon to save it.
          </p>

          <button
            type="button"
            onClick={() => navigate({ name: 'home' })}
            className="inline-flex items-center gap-2 mt-6 bg-[#003478] hover:bg-[#00132F] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            <Newspaper size={16} />
            Explore Latest News
          </button>

        </div>

      )}

    </div>
  );
}
