export const AUTH_TOKEN_KEY = "7teamsAuth" as const;
const LEGACY_AUTH_TOKEN_KEYS = ["sevenTeamAuth", "tuwaiqAuth"] as const;

/** One-time move from older keys so existing sessions keep working. */
export function migrateLegacyAuthToken(): void {
  for (const legacyKey of LEGACY_AUTH_TOKEN_KEYS) {
    const legacy = localStorage.getItem(legacyKey);
    if (!legacy) continue;
    if (!localStorage.getItem(AUTH_TOKEN_KEY)) {
      localStorage.setItem(AUTH_TOKEN_KEY, legacy);
    }
    localStorage.removeItem(legacyKey);
  }
}

migrateLegacyAuthToken();
