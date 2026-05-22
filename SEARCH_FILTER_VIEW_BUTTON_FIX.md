# Search/filter and View All Tasks fix

## Fixed

- The dashboard **View all tasks** button now stays on one line.
- The All Tasks search form is now a controlled client component using `router.push()`.
- Search now trims text before sending it to the URL.
- Status filtering now uses valid Prisma `TaskStatus` enum values.
- Added a **Clear** button to reset search/filter state.
- Forced the All Tasks page to render dynamically so search/filter results are always fresh during the live demo.

## Search supports

- Task title
- Task description
- Course/module
- Status filter: To do, In progress, Done
