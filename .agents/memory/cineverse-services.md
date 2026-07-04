---
name: CineVerse Services mock layer
description: All CineVerse services are fully mocked — no real backend needed
---

## Mock Services (all in client/src/services/)

- `movies.service.ts` — full mock, sorted/paginated from mockData
- `reviews.service.ts` — full mock, reads from mockReviews
- `users.service.ts` — full mock, stats are hardcoded realistic values
- `notifications.service.ts` — 5 sample notifications (2 unread)
- `chat.service.ts` — mock chat messages per movieId
- `auth.service.ts` — any credentials work, always returns Alex Rivers (u1)

## mockData exports (client/src/lib/mockData.ts)
mockUsers, mockMovies (12 films), mockReviews (3), mockNotifications, mockChatMessages, mockActivity

**Why:** Frontend-only demo; backend is C# not yet built. Services are designed to match the real API shape so swapping in real apiClient later is a 1-line change per method.

**How to apply:** When adding new pages/features, import from `../lib/mockData` and wrap in `delay()`. Never call `apiClient` until the real backend exists.
