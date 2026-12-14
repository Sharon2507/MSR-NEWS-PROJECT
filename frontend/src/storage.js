
import { SAMPLE_ARTICLES, sampleNotifications } from './data';

const PREFIX = 'msrnews_';

const DEFAULT_ARTICLE_IMAGE =
  'https://images.pexels.com/photos/36376215/pexels-photo-36376215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

// --------------------------------------------------
// LOCAL STORAGE HELPERS
// --------------------------------------------------

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);

    if (!raw) return fallback;

    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors.
  }
}

// --------------------------------------------------
// CONVERT REPORTER SUBMISSION INTO ARTICLE
// --------------------------------------------------

function submissionToArticle(s) {
  const allImages =
    s.images && s.images.length > 0
      ? s.images
      : s.image
        ? [s.image]
        : [];

  const mentionReporterName = s.mentionReporterName !== false;

  return {
    id: `pub-${s.id}`,
    headline: s.headline,
    summary: s.summary,
    content: s.content,

    translations: s.translations,

    category: s.category,

    reporter: mentionReporterName ? s.reporterName : '',

    date: s.date,
    location: s.location,
    district: s.district,

    image: allImages[0] || DEFAULT_ARTICLE_IMAGE,
    images: allImages,

    status: 'published',
    breaking: s.isBreakingNews === true,
  };
}

// --------------------------------------------------
// SYNCHRONIZE SUBMISSION WITH HOMEPAGE ARTICLE
// --------------------------------------------------

function syncSubmissionArticle(s) {
  const customArticles = read('articles', []);

  const articleId = `pub-${s.id}`;

  const isPublished =
    s.status === 'published' && s.isDraft === false;

  if (isPublished) {
    const article = submissionToArticle(s);

    const index = customArticles.findIndex(
      (item) => item.id === articleId
    );

    if (index >= 0) {
      customArticles[index] = article;
    } else {
      customArticles.push(article);
    }
  } else {
    const updatedArticles = customArticles.filter(
      (item) => item.id !== articleId
    );

    write('articles', updatedArticles);
    return;
  }

  write('articles', customArticles);
}

// --------------------------------------------------
// ARTICLES
// --------------------------------------------------

export function loadArticles() {
  const custom = read('articles', []);

  const base = [...SAMPLE_ARTICLES];

  const merged = [...base];

  custom.forEach((article) => {
    const index = merged.findIndex(
      (item) => item.id === article.id
    );

    if (index >= 0) {
      merged[index] = article;
    } else {
      merged.push(article);
    }
  });

  return merged;
}

export function saveCustomArticle(article) {
  const custom = read('articles', []);

  const index = custom.findIndex(
    (item) => item.id === article.id
  );

  if (index >= 0) {
    custom[index] = article;
  } else {
    custom.push(article);
  }

  write('articles', custom);
}

export function deleteCustomArticle(id) {
  const custom = read('articles', []);

  const updated = custom.filter(
    (article) => article.id !== id
  );

  write('articles', updated);
}

// --------------------------------------------------
// ARTICLE COMMENTS
// --------------------------------------------------

export function loadComments(articleId) {
  const comments = read('comments', []);

  return comments
    .filter((comment) => comment.articleId === articleId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );
}

export function addComment(comment) {
  const comments = read('comments', []);

  comments.push(comment);

  write('comments', comments);

  window.dispatchEvent(new Event('msr-comments-updated'));
}

export function deleteComment(commentId) {
  const comments = read('comments', []);

  const updated = comments.filter(
    (comment) => comment.id !== commentId
  );

  write('comments', updated);

  window.dispatchEvent(new Event('msr-comments-updated'));
}

// --------------------------------------------------
// SAVED NEWS / BOOKMARKS
// --------------------------------------------------

export function loadSavedNews(userId) {
  if (
    userId === undefined ||
    userId === null ||
    userId === ''
  ) {
    return [];
  }

  const saved = read('savedNews', []);

  return saved.filter(
    (item) => String(item.userId) === String(userId)
  );
}

export function isArticleSaved(userId, articleId) {
  if (
    userId === undefined ||
    userId === null ||
    userId === '' ||
    articleId === undefined ||
    articleId === null
  ) {
    return false;
  }

  return loadSavedNews(userId).some(
    (item) => String(item.articleId) === String(articleId)
  );
}

export function toggleSavedNews(userId, articleId) {
  if (
    userId === undefined ||
    userId === null ||
    userId === '' ||
    articleId === undefined ||
    articleId === null
  ) {
    return false;
  }

  const saved = read('savedNews', []);

  const exists = saved.some(
    (item) =>
      String(item.userId) === String(userId) &&
      String(item.articleId) === String(articleId)
  );

  let updated;

  if (exists) {
    updated = saved.filter(
      (item) =>
        !(
          String(item.userId) === String(userId) &&
          String(item.articleId) === String(articleId)
        )
    );
  } else {
    updated = [
      ...saved,
      {
        userId,
        articleId,
        savedAt: new Date().toISOString(),
      },
    ];
  }

  write('savedNews', updated);

  window.dispatchEvent(
    new Event('msr-saved-news-updated')
  );

  return !exists;
}

export function removeSavedNews(userId, articleId) {
  if (
    userId === undefined ||
    userId === null ||
    userId === '' ||
    articleId === undefined ||
    articleId === null
  ) {
    return;
  }

  const saved = read('savedNews', []);

  const updated = saved.filter(
    (item) =>
      !(
        String(item.userId) === String(userId) &&
        String(item.articleId) === String(articleId)
      )
  );

  write('savedNews', updated);

  window.dispatchEvent(
    new Event('msr-saved-news-updated')
  );
}

// --------------------------------------------------
// USERS
// --------------------------------------------------

export function loadUsers() {
  return read('users', []);
}

export function saveUsers(users) {
  write('users', users);
}

export function addUser(user) {
  const users = loadUsers();

  users.push(user);

  saveUsers(users);
}

export function updateUser(user) {
  const users = loadUsers();

  const index = users.findIndex(
    (item) => item.id === user.id
  );

  if (index >= 0) {
    users[index] = user;
  } else {
    users.push(user);
  }

  saveUsers(users);
}

// --------------------------------------------------
// REPORTERS
// --------------------------------------------------

export function loadReporters() {
  const existing = read('reporters', null);

  if (!existing) {
    const seed = [
      {
        id: 'rep-demo',
        fullName: 'Anitha Reddy',
        email: 'reporter@msrnews.demo',
        mobile: '9000000001',
        password: 'reporter123',
        reporterId: 'MSR-REP-001',
        address: 'Banjara Hills, Hyderabad',
        district: 'Hyderabad',
        verificationStatus: 'Approved',
        createdAt: new Date().toISOString(),
      },
    ];

    write('reporters', seed);

    return seed;
  }

  return existing;
}

export function saveReporters(reporters) {
  write('reporters', reporters);
}

export function addReporter(reporter) {
  const reporters = loadReporters();

  reporters.push(reporter);

  saveReporters(reporters);
}

export function updateReporter(reporter) {
  const reporters = loadReporters();

  const index = reporters.findIndex(
    (item) => item.id === reporter.id
  );

  if (index >= 0) {
    reporters[index] = reporter;
  } else {
    reporters.push(reporter);
  }

  saveReporters(reporters);
}

// --------------------------------------------------
// SESSION
// --------------------------------------------------

export function loadSession() {
  return read('session', {
    type: null,
    id: null,
  });
}

export function saveSession(session) {
  write('session', session);
}

// --------------------------------------------------
// NOTIFICATIONS
// --------------------------------------------------

export function loadNotifications() {
  const existing = read('notifications', null);

  if (!existing) {
    const seed = sampleNotifications();

    write('notifications', seed);

    return seed;
  }

  return existing;
}

export function saveNotifications(notifications) {
  write('notifications', notifications);
}

// --------------------------------------------------
// NEWS SUBMISSIONS
// --------------------------------------------------

export function loadSubmissions() {
  return read('submissions', []);
}

export function saveSubmissions(submissions) {
  write('submissions', submissions);

  submissions.forEach((submission) => {
    syncSubmissionArticle(submission);
  });
}

export function addSubmission(submission) {
  const all = loadSubmissions();

  all.push(submission);

  saveSubmissions(all);
}

export function updateSubmission(submission) {
  const all = loadSubmissions();

  const index = all.findIndex(
    (item) => item.id === submission.id
  );

  if (index >= 0) {
    all[index] = submission;
  } else {
    all.push(submission);
  }

  write('submissions', all);

  syncSubmissionArticle(submission);
}

export function deleteSubmission(id) {
  const all = loadSubmissions().filter(
    (submission) => submission.id !== id
  );

  write('submissions', all);

  deleteCustomArticle(`pub-${id}`);
}

// --------------------------------------------------
// LANGUAGE PREFERENCE
// --------------------------------------------------

// Language is kept in React state only.
// Refreshing the page resets it to English.

export function loadLanguage() {
  return 'en';
}

export function saveLanguage(_language) {
  // Intentionally do not save language in localStorage.
}

// --------------------------------------------------
// LOCATION PREFERENCE
// --------------------------------------------------

export function loadLocation() {
  return read('location', 'Telangana');
}

export function saveLocation(location) {
  write('location', location);
}

// --------------------------------------------------
// DISTRICT PREFERENCE
// --------------------------------------------------

export function loadDistrict() {
  return read('district', 'All Districts');
}

export function saveDistrict(district) {
  write('district', district);
}

// --------------------------------------------------
// RESET
// --------------------------------------------------

export function resetAll() {
  const keys = [
    'articles',
    'users',
    'reporters',
    'session',
    'notifications',
    'submissions',
    'comments',
    'savedNews',
    'language',
    'location',
    'district',
  ];

  keys.forEach((key) => {
    localStorage.removeItem(PREFIX + key);
  });
}

// --------------------------------------------------
// GENERATE ID
// --------------------------------------------------

export function genId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}
