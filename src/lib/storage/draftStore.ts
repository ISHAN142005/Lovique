import type { GiftProject } from "@/types/gift";

const DRAFT_KEY_PREFIX = "lovique:draft:";
const ACTIVE_DRAFT_ID_KEY = "lovique:active-draft-id";

export function saveLocalDraft(gift: GiftProject): void {
  if (typeof window === "undefined") return;
  try {
    const payload = JSON.stringify({
      ...gift,
      updatedAt: new Date().toISOString(),
    });
    window.localStorage.setItem(`${DRAFT_KEY_PREFIX}${gift.id}`, payload);
    window.localStorage.setItem(ACTIVE_DRAFT_ID_KEY, gift.id);
  } catch {
    // Ignore quota errors gracefully; server persistence handles large uploads.
  }
}

export function loadLocalDraft(id: string): GiftProject | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${DRAFT_KEY_PREFIX}${id}`);
    if (!raw) return null;
    return JSON.parse(raw) as GiftProject;
  } catch {
    return null;
  }
}

export function loadLatestLocalDraft(): GiftProject | null {
  if (typeof window === "undefined") return null;
  try {
    const activeId = window.localStorage.getItem(ACTIVE_DRAFT_ID_KEY);
    if (activeId) {
      const found = loadLocalDraft(activeId);
      if (found) return found;
    }
    const all = listLocalDrafts();
    return all[0] ?? null;
  } catch {
    return null;
  }
}

export function listLocalDrafts(): GiftProject[] {
  if (typeof window === "undefined") return [];
  try {
    const drafts: GiftProject[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(DRAFT_KEY_PREFIX)) {
        const raw = window.localStorage.getItem(key);
        if (raw) {
          drafts.push(JSON.parse(raw) as GiftProject);
        }
      }
    }
    return drafts.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  } catch {
    return [];
  }
}

export function deleteLocalDraft(id: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(`${DRAFT_KEY_PREFIX}${id}`);
    if (window.localStorage.getItem(ACTIVE_DRAFT_ID_KEY) === id) {
      window.localStorage.removeItem(ACTIVE_DRAFT_ID_KEY);
    }
  } catch {
    // noop
  }
}
