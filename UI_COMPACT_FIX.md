# UI compactness and icon-overlap fix

This update fixes the remaining visual issues reported during the live-demo UI review.

## Changes

- Replaced the native time input with a clean 15-minute interval time dropdown.
- Removed the native browser time-picker icon that overlapped the time placeholder in Firefox/Linux.
- Rebuilt the search input as a flex-based search shell, so the search icon has its own space and cannot overlap the text.
- Reduced oversized input heights, button padding, border radius, card padding, and task title size.
- Made form fields more consistent in height and spacing.
- Kept the date input native because the browser calendar picker is useful and does not overlap the text in the updated layout.

## Run

```bash
rm -rf .next
npm install
npm run db:generate
npm run dev
```
