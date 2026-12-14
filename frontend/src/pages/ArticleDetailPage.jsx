
import { useMemo, useState, useEffect } from 'react';

import {
  MessageCircle,
  Send,
  UserCircle,
  Bookmark,
  Download,
} from 'lucide-react';

import { useApp } from '../context';

import {
  loadArticles,
  loadComments,
  addComment,
  loadUsers,
  genId,
  isArticleSaved,
  toggleSavedNews,
} from '../storage';

import {
  ArticleCard,
  ArticleMeta,
  BackButton,
  ShareButton,
  CommentButton,
  SectionTitle,
} from '../components/ui';

import { formatDateTime } from '../utils';
import { getArticleText } from '../articleTranslation';

// --------------------------------------------------
// HELPER: ESCAPE HTML FOR PDF PRINT WINDOW
// --------------------------------------------------

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
}

// --------------------------------------------------
// ARTICLE DETAIL PAGE
// --------------------------------------------------

export function ArticleDetailPage({ id }) {
  const {
    t,
    navigate,
    lang,
    session,
    currentUser,
  } = useApp();

  // ============================================
  // LOAD ARTICLES
  // ============================================

  const allArticles = useMemo(() => loadArticles(), []);

  const article = useMemo(
    () => allArticles.find((a) => String(a.id) === String(id)),
    [allArticles, id]
  );

  const publishedArticles = useMemo(
    () => allArticles.filter((a) => a.status === 'published'),
    [allArticles]
  );

  // ============================================
  // RELATED NEWS
  // ============================================

  const related = useMemo(() => {
    if (!article) return [];

    return publishedArticles
      .filter(
        (a) =>
          String(a.id) !== String(article.id) &&
          a.category === article.category
      )
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      )
      .slice(0, 4);
  }, [publishedArticles, article]);

  // ============================================
  // MORE READS
  // ============================================

  const moreReads = useMemo(() => {
    if (!article) return [];

    const excludedIds = new Set([
      String(article.id),
      ...related.map((a) => String(a.id)),
    ]);

    return publishedArticles
      .filter((a) => !excludedIds.has(String(a.id)))
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      )
      .slice(0, 4);
  }, [publishedArticles, article, related]);

  // ============================================
  // COMMENT STATES
  // ============================================

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentSuccess, setCommentSuccess] = useState('');
  const [commentsOpen, setCommentsOpen] = useState(false);

  // ============================================
  // CURRENT LOGGED-IN USER
  // ============================================

  const users = loadUsers();

  const sessionUserId =
    session?.userId ?? session?.id;

  const localUser =
    session?.type === 'user' &&
    sessionUserId !== undefined &&
    sessionUserId !== null
      ? users.find(
          (user) => String(user.id) === String(sessionUserId)
        )
      : null;

  const loggedInUser =
    session?.type === 'user'
      ? currentUser || localUser
      : null;

  const resolvedUserId =
    loggedInUser?.id ?? sessionUserId;

  const isLoggedIn = Boolean(
    session?.type === 'user' &&
    resolvedUserId !== undefined &&
    resolvedUserId !== null &&
    resolvedUserId !== ''
  );

  const userName =
    loggedInUser?.fullName ||
    loggedInUser?.full_name ||
    loggedInUser?.name ||
    loggedInUser?.username ||
    loggedInUser?.firstName ||
    'Reader';

  // ============================================
  // SAVED NEWS / BOOKMARK
  // ============================================

  const savedUserId = isLoggedIn
    ? resolvedUserId
    : null;

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const refreshSavedStatus = () => {
      const hasValidArticleId =
        article?.id !== undefined &&
        article?.id !== null &&
        article?.id !== '';

      if (
        savedUserId === undefined ||
        savedUserId === null ||
        savedUserId === '' ||
        !hasValidArticleId
      ) {
        setIsSaved(false);
        return;
      }

      setIsSaved(
        isArticleSaved(savedUserId, article.id)
      );
    };

    refreshSavedStatus();

    window.addEventListener(
      'msr-saved-news-updated',
      refreshSavedStatus
    );

    window.addEventListener(
      'storage',
      refreshSavedStatus
    );

    return () => {
      window.removeEventListener(
        'msr-saved-news-updated',
        refreshSavedStatus
      );

      window.removeEventListener(
        'storage',
        refreshSavedStatus
      );
    };
  }, [savedUserId, article?.id]);

  // ============================================
  // TOGGLE BOOKMARK
  // ============================================

  const handleBookmark = (event) => {
    // Prevent the bookmark click from triggering
    // any parent article click behavior.
    event?.stopPropagation();

    if (
      !isLoggedIn ||
      savedUserId === undefined ||
      savedUserId === null ||
      savedUserId === ''
    ) {
      navigate({ name: 'login' });
      return;
    }

    const hasValidArticleId =
      article?.id !== undefined &&
      article?.id !== null &&
      article?.id !== '';

    if (!hasValidArticleId) return;

    const nextSavedStatus = !isArticleSaved(
      savedUserId,
      article.id
    );

    toggleSavedNews(savedUserId, article.id);

    setIsSaved(nextSavedStatus);
  };

  // ============================================
  // DOWNLOAD ARTICLE AS PDF
  // ============================================

  const handleDownloadPDF = () => {
    const printWindow = window.open('', '_blank');

    if (!printWindow) {
      alert(
        'Please allow pop-ups for MSR NEWS to download this article.'
      );
      return;
    }

    const articleText = getArticleText(article, lang);

    const paragraphs = (articleText.content || '')
      .split('\n')
      .filter((paragraph) => paragraph.trim());

    const category = t(`nav.${article.category}`);

    const articleDate = formatDateTime(
      article.date,
      lang
    );

    const paragraphHtml = paragraphs
      .map(
        (paragraph) =>
          `<p>${escapeHtml(paragraph)}</p>`
      )
      .join('');

    const imageHtml = article.image
      ? `
        <div class="article-image">
          <img
            src="${escapeHtml(article.image)}"
            alt="${escapeHtml(articleText.headline)}"
          />
        </div>
      `
      : '';

    const documentHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />

          <title>${escapeHtml(articleText.headline)}</title>

          <style>
            * {
              box-sizing: border-box;
            }

            body {
              font-family: Arial, Helvetica, sans-serif;
              color: #172033;
              max-width: 850px;
              margin: 35px auto;
              padding: 0 28px;
              line-height: 1.8;
            }

            .brand {
              color: #00132F;
              font-size: 25px;
              font-weight: 900;
              letter-spacing: 1px;
              padding-bottom: 12px;
              border-bottom: 3px solid #D90012;
            }

            .category {
              color: #D90012;
              font-size: 12px;
              font-weight: bold;
              text-transform: uppercase;
              letter-spacing: 2px;
              margin-top: 28px;
            }

            h1 {
              font-family: Georgia, serif;
              font-size: 32px;
              line-height: 1.25;
              color: #00132F;
              margin: 12px 0;
            }

            .summary {
              font-size: 17px;
              color: #596579;
              line-height: 1.7;
            }

            .meta {
              font-size: 12px;
              color: #687386;
              margin: 18px 0 24px;
              padding-bottom: 16px;
              border-bottom: 1px solid #ddd;
            }

            .article-image {
              margin: 20px 0 28px;
            }

            .article-image img {
              width: 100%;
              max-height: 450px;
              object-fit: contain;
            }

            .content p {
              font-size: 15px;
              line-height: 1.9;
              margin-bottom: 18px;
              text-align: justify;
            }

            .footer {
              border-top: 1px solid #ddd;
              margin-top: 35px;
              padding-top: 15px;
              color: #687386;
              font-size: 11px;
              text-align: center;
            }

            @media print {
              body {
                margin: 0 auto;
                padding: 0;
              }

              .article-image,
              h1,
              .category {
                break-inside: avoid;
              }
            }
          </style>
        </head>

        <body>
          <div class="brand">MSR NEWS</div>

          <div class="category">
            ${escapeHtml(category || article.category || 'News')}
          </div>

          <h1>${escapeHtml(articleText.headline)}</h1>

          <div class="summary">
            ${escapeHtml(articleText.summary)}
          </div>

          <div class="meta">
            ${escapeHtml(article.reporter || 'MSR NEWS')}
            &nbsp; | &nbsp;
            ${escapeHtml(articleDate)}
            ${article.location ? ` &nbsp; | &nbsp; ${escapeHtml(article.location)}` : ''}
          </div>

          ${imageHtml}

          <div class="content">
            ${paragraphHtml}
          </div>

          <div class="footer">
            MSR NEWS — Trusted News. Always.
          </div>

          <script>
            window.onload = function () {
              const images = Array.from(document.images);

              Promise.all(
                images.map((image) => {
                  if (image.complete) return Promise.resolve();

                  return new Promise((resolve) => {
                    image.onload = resolve;
                    image.onerror = resolve;
                  });
                })
              ).then(() => {
                window.focus();
                window.print();
              });
            };
          </script>
        </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(documentHtml);
    printWindow.document.close();
  };

  // ============================================
  // LOAD ARTICLE COMMENTS
  // ============================================

  useEffect(() => {
    const hasValidArticleId =
      article?.id !== undefined &&
      article?.id !== null &&
      article?.id !== '';

    if (!hasValidArticleId) return;

    const refreshComments = () => {
      setComments(loadComments(article.id));
    };

    refreshComments();

    window.addEventListener(
      'msr-comments-updated',
      refreshComments
    );

    window.addEventListener('storage', refreshComments);

    return () => {
      window.removeEventListener(
        'msr-comments-updated',
        refreshComments
      );

      window.removeEventListener(
        'storage',
        refreshComments
      );
    };
  }, [article?.id]);

  // ============================================
  // TOGGLE COMMENTS
  // ============================================

  const toggleComments = () => {
    setCommentsOpen((previous) => !previous);
  };

  // ============================================
  // SUBMIT COMMENT
  // ============================================

  const handleCommentSubmit = (event) => {
    event.preventDefault();

    setCommentError('');
    setCommentSuccess('');

    const text = commentText.trim();

    if (!isLoggedIn) {
      setCommentError(
        'Please log in with your user account to post a comment.'
      );
      return;
    }

    if (!text) {
      setCommentError('Please enter your comment.');
      return;
    }

    if (text.length > 1000) {
      setCommentError(
        'Your comment cannot exceed 1000 characters.'
      );
      return;
    }

    if (!article?.id || !loggedInUser?.id) {
      setCommentError(
        'Unable to identify your account. Please log in again.'
      );
      return;
    }

    const newComment = {
      id: genId('comment'),
      articleId: article.id,
      userId: loggedInUser.id,
      userName,
      text,
      createdAt: new Date().toISOString(),
    };

    try {
      addComment(newComment);

      setComments(loadComments(article.id));
      setCommentText('');
      setCommentSuccess(
        'Your comment has been posted successfully.'
      );
    } catch (error) {
      console.error('Comment submission failed:', error);

      setCommentError(
        'Unable to post your comment. Please try again.'
      );
    }
  };

  // ============================================
  // ARTICLE NOT FOUND
  // ============================================

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-headline text-2xl font-bold text-news-ink mb-2">
          {t('common.articleNotFound') || 'Article not found'}
        </h1>

        <p className="text-news-slate mb-6">
          {t('common.articleRemoved') ||
            'This article may have been removed or never existed.'}
        </p>

        <button
          onClick={() => navigate({ name: 'home' })}
          className="bg-news-red hover:bg-news-redDark text-white px-5 py-2 rounded font-semibold"
        >
          {t('common.backToHome') || 'Back to Home'}
        </button>
      </div>
    );
  }

  // ============================================
  // ARTICLE CONTENT
  // ============================================

  const articleText = getArticleText(article, lang);

  const paragraphs = (articleText.content || '')
    .split('\n')
    .filter((p) => p.trim());

  // ============================================
  // PAGE
  // ============================================

  return (
    <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-6 pt-2 py-5">

      {/* BACK BUTTON */}

      <div className="mb-3">
        <BackButton label={t('common.back') || 'Back'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)] gap-5 lg:gap-6 items-start">

        {/* MAIN ARTICLE */}

        <article className="relative min-w-0 bg-white rounded-lg shadow-card overflow-hidden">

          {/* BOOKMARK - TOP RIGHT INSIDE ARTICLE CARD */}

          <button
            type="button"
            onClick={handleBookmark}
            title={
              isSaved
                ? 'Remove from Saved News'
                : 'Save to Saved News'
            }
            aria-label={
              isSaved
                ? 'Remove from Saved News'
                : 'Save to Saved News'
            }
            aria-pressed={isSaved}
            className={`absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-200 ${
              isSaved
                ? 'text-[#8B1E3F] border-[#8B1E3F]/30 bg-[#8B1E3F]/5'
                : 'text-gray-400 border-gray-200 bg-white hover:text-[#8B1E3F] hover:border-[#8B1E3F] hover:bg-[#8B1E3F]/5'
            }`}
          >
            <Bookmark
              size={19}
              strokeWidth={2}
              fill={isSaved ? 'currentColor' : 'none'}
            />
          </button>

          {article.breaking && (
            <div className="bg-news-red text-white px-5 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulseRed" />
              {t('common.breaking')}
            </div>
          )}

          {/* ARTICLE HEADING */}

          <div className="p-4 sm:p-6 lg:p-8">

            <div className="text-xs uppercase tracking-widest text-news-red font-bold mb-2">
              {t(`nav.${article.category}`)}
            </div>

            <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-black text-news-ink leading-tight pr-10">
              {articleText.headline}
            </h1>

            <p className="text-base sm:text-lg text-news-slate mt-3 leading-relaxed">
              {articleText.summary}
            </p>

            <ArticleMeta article={article} full />

          </div>

          {/* ARTICLE IMAGE */}

          {article.image ? (
            <img
              src={article.image}
              alt={articleText.headline}
              className="w-full h-64 sm:h-80 lg:h-[420px] object-cover"
            />
          ) : (
            <div className="w-full h-64 bg-slate-100 flex items-center justify-center text-slate-400">
              {t('common.noImage') || 'No image available'}
            </div>
          )}

          {/* ARTICLE BODY */}

          <div className="p-4 sm:p-6 lg:p-8">

            <div className="prose prose-lg max-w-none">

              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`text-news-ink leading-relaxed mb-5 text-[15px] sm:text-base ${
                    i === 0
                      ? 'text-lg first-letter:text-5xl first-letter:font-headline first-letter:font-bold first-letter:text-news-red first-letter:mr-1 first-letter:float-left'
                      : ''
                  }`}
                >
                  {p}
                </p>
              ))}

            </div>

            {/* REPORTER + COMMENTS + SHARE + DOWNLOAD */}

            <div className="flex flex-wrap items-center justify-between gap-3 mt-8 pt-5 border-t border-news-ash">

              <div className="text-sm">
                <div className="font-semibold text-news-ink">
                  {article.reporter}
                </div>

                <div className="text-xs text-news-slate mt-1">
                  {formatDateTime(article.date, lang)}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">

                <CommentButton onClick={toggleComments} />

                <ShareButton title={articleText.headline} />

                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  title="Download article as PDF"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#8B1E3F] hover:border-[#8B1E3F] transition-all text-sm font-semibold"
                >
                  <Download size={17} />
                  <span>Download</span>
                </button>

              </div>
            </div>

          </div>

          {/* ======================================
              ARTICLE COMMENTS SECTION
          ====================================== */}

          {commentsOpen && (
            <section
              id="article-comments"
              className="border-t border-news-ash p-4 sm:p-6 lg:p-8"
            >

              {/* COMMENT HEADING */}

              <div className="flex items-center gap-2 mb-5">

                <MessageCircle
                  size={23}
                  className="text-[#003478]"
                />

                <h2 className="font-headline text-xl sm:text-2xl font-bold text-news-ink">
                  Comments
                </h2>

                <span className="text-sm text-news-slate bg-slate-100 px-2.5 py-1 rounded-full">
                  {comments.length}
                </span>

              </div>

              {/* COMMENT FORM */}

              {isLoggedIn ? (

                <form
                  onSubmit={handleCommentSubmit}
                  className="mb-7"
                >

                  <div className="flex items-center gap-2 mb-3">

                    <UserCircle
                      size={22}
                      className="text-[#003478]"
                    />

                    <span className="text-sm font-semibold text-news-ink">
                      {userName}
                    </span>

                  </div>

                  <textarea
                    value={commentText}
                    onChange={(event) => {
                      setCommentText(event.target.value);
                      setCommentError('');
                      setCommentSuccess('');
                    }}
                    placeholder="Write your comment..."
                    rows={3}
                    maxLength={1000}
                    className="w-full border border-slate-200 rounded-lg p-3 text-sm text-news-ink outline-none focus:border-[#003478] focus:ring-1 focus:ring-[#003478] resize-y"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 mt-2">

                    <span className="text-xs text-news-slate">
                      {commentText.length}/1000 characters
                    </span>

                    <button
                      type="submit"
                      disabled={!commentText.trim()}
                      className="inline-flex items-center gap-2 bg-[#003478] hover:bg-[#00132F] disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <Send size={15} />
                      Post Comment
                    </button>

                  </div>

                  {commentError && (
                    <p className="text-sm text-red-600 mt-3">
                      {commentError}
                    </p>
                  )}

                  {commentSuccess && (
                    <p className="text-sm text-green-700 mt-3">
                      {commentSuccess}
                    </p>
                  )}

                </form>

              ) : (

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-7">

                  <p className="text-sm text-news-slate mb-3">
                    Please log in to your MSR NEWS user account to post a comment. You can still read comments without logging in.
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate({ name: 'login' })}
                    className="bg-[#003478] hover:bg-[#00132F] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Login to Comment
                  </button>

                </div>

              )}

              {/* COMMENTS LIST */}

              <div className="space-y-4">

                {comments.length > 0 ? (

                  comments.map((comment) => (

                    <div
                      key={comment.id}
                      className="flex gap-3 border-b border-slate-100 pb-4 last:border-0"
                    >

                      <div className="w-10 h-10 shrink-0 rounded-full bg-blue-50 flex items-center justify-center">

                        <UserCircle
                          size={23}
                          className="text-[#003478]"
                        />

                      </div>

                      <div className="flex-1 min-w-0">

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">

                          <span className="text-sm font-bold text-news-ink">
                            {comment.userName || 'Reader'}
                          </span>

                          <span className="text-xs text-news-slate">
                            {comment.createdAt
                              ? formatDateTime(comment.createdAt, lang)
                              : ''}
                          </span>

                        </div>

                        <p className="text-sm text-news-ink leading-relaxed mt-2 whitespace-pre-wrap break-words">
                          {comment.text}
                        </p>

                      </div>

                    </div>

                  ))

                ) : (

                  <div className="text-center py-8">

                    <MessageCircle
                      size={35}
                      className="mx-auto text-slate-300 mb-3"
                    />

                    <p className="text-sm font-semibold text-news-ink">
                      No comments yet
                    </p>

                    <p className="text-xs text-news-slate mt-1">
                      Be the first to share your thoughts on this article.
                    </p>

                  </div>

                )}

              </div>

            </section>
          )}

        </article>

        {/* RELATED NEWS SIDEBAR */}

        <aside className="min-w-0">

          <SectionTitle
            title={t('common.related') || 'Related News'}
          />

          {related.length > 0 ? (

            <div className="flex flex-col gap-3">

              {related.map((a) => (
                <ArticleCard
                  key={a.id}
                  article={a}
                  variant="compact"
                />
              ))}

            </div>

          ) : (

            <div className="bg-white rounded-lg shadow-card p-5 text-sm text-news-slate">
              {t('common.noRelatedNews') ||
                'No related news available.'}
            </div>

          )}

        </aside>

      </div>

      {/* MORE READS */}

      {moreReads.length > 0 && (

        <section className="mt-8 sm:mt-10">

          <div className="flex items-center gap-3 mb-5">

            <h2 className="font-headline text-xl sm:text-2xl font-bold text-news-ink whitespace-nowrap">
              {t('moreReads') || 'More Reads'}
            </h2>

            <div className="flex-1 h-0.5 bg-gradient-to-r from-news-red to-transparent" />

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('more-reads-list')
                  ?.scrollBy({
                    left: -320,
                    behavior: 'smooth',
                  });
              }}
              className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-news-ash bg-white text-news-ink hover:bg-news-red hover:text-white hover:border-news-red transition-all"
              aria-label="Previous news"
            >
              &lt;
            </button>

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('more-reads-list')
                  ?.scrollBy({
                    left: 320,
                    behavior: 'smooth',
                  });
              }}
              className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-news-ash bg-white text-news-ink hover:bg-news-red hover:text-white hover:border-news-red transition-all"
              aria-label="Next news"
            >
              &gt;
            </button>

          </div>

          <div
            id="more-reads-list"
            className="flex gap-4 overflow-x-auto scroll-smooth pb-3"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >

            {moreReads.map((a) => (

              <div
                key={a.id}
                className="w-[250px] sm:w-[280px] shrink-0"
              >

                <ArticleCard
                  article={a}
                  variant="image"
                />

              </div>

            ))}

          </div>

        </section>

      )}

    </div>
  );
}
