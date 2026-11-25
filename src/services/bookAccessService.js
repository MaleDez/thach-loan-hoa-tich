export const TOTAL_BOOK_PAGES = 64;
export const FREE_PREVIEW_LIMIT = 13; // Index 0 (Cover) + Index 1 (Flyleaf) + pages 1..11 (indices 2..12)

const UNLOCK_STORAGE_KEY = 'tlht_book_unlocked_v1';

/**
 * Checks whether the current user owns / unlocked the full 64-page edition.
 * Designed as an abstraction layer to be replaced with a server-side
 * authentication & order-verification API in production.
 */
export function getBookAccessState() {
  try {
    const isUnlocked = localStorage.getItem(UNLOCK_STORAGE_KEY) === 'true';
    return {
      isUnlocked,
      maxFreeIndex: FREE_PREVIEW_LIMIT - 1,
      status: isUnlocked ? 'unlocked' : 'free_preview',
    };
  } catch {
    return {
      isUnlocked: false,
      maxFreeIndex: FREE_PREVIEW_LIMIT - 1,
      status: 'free_preview',
    };
  }
}

export function isPageAccessible(pageIndex, isUnlocked = false) {
  if (isUnlocked) return true;
  return pageIndex < FREE_PREVIEW_LIMIT;
}

/**
 * Returns the asset URL only if the page is authorized.
 * Paid pages are never exposed or fetched to unauthenticated clients.
 */
export function getAuthorizedPageImage(page, isUnlocked = false) {
  if (!page || !isPageAccessible(page.index, isUnlocked)) {
    return null;
  }
  return page.image || null;
}
