# Task UI Update

This version includes the requested classroom-demo UI improvements:

- Added a separate due date picker and due time picker in the task form.
- Added `/dashboard/tasks` as a dedicated All Tasks page.
- Main dashboard now shows only the latest four tasks.
- Search and status filtering now live on the All Tasks page.
- Fixed the search magnifying-glass icon overflow/alignment issue using `minmax(0, 1fr)`, `min-w-0`, `overflow-hidden`, and `pointer-events-none`.
- Added more sample seed tasks for a better live demonstration.

If your old local folder still shows a `proxy.ts` or `middleware.ts` warning, delete stale files from the old extraction:

```bash
rm -f middleware.ts proxy.ts src/middleware.ts src/proxy.ts
rm -rf .next
npm run dev
```
