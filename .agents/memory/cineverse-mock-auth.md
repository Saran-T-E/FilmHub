---
name: CineVerse mock auth
description: The auth service uses mock data only — no real API. Login accepts any credentials.
---

**Rule:** `client/src/services/auth.service.ts` is a pure mock — no axios/apiClient calls. All methods resolve after a fake delay with mock user data from `mockData.ts`.

**Why:** There is no C# backend yet. The service layer is written to match the real API contract (same method signatures, same return types) so swapping in real API calls later is a drop-in replacement. The AuthContext persists the mock token/user to localStorage exactly as it would with real auth.

**How to apply:**
- Login: any email/password resolves to `mockUsers[0]` (Alex Rivers, id: u1)
- Token: `mock-jwt-token-<timestamp>` stored in `localStorage.cineverse_token`
- To wire up real API: replace each method body with `apiClient.post(...)` calls — the interfaces and return types are already correct
- `client/src/services/api.ts` still exists with the axios client + auth interceptors — it's ready for use
