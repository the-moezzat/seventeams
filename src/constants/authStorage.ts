export const AUTH_TOKEN_KEY = "tuwaiqAuth" as const;
const LEGACY_AUTH_TOKEN_KEY = "sevenTeamAuth" as const;

/** One-time move from the old key so existing sessions keep working. */
export function migrateLegacyAuthToken(): void {
  const legacy = localStorage.getItem(LEGACY_AUTH_TOKEN_KEY);
  if (!legacy) return;
  if (!localStorage.getItem(AUTH_TOKEN_KEY)) {
    localStorage.setItem(AUTH_TOKEN_KEY, legacy);
  }
  localStorage.removeItem(LEGACY_AUTH_TOKEN_KEY);
}

migrateLegacyAuthToken();
