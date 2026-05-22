# Time Picker and Icon Overlap Fix

This update fixes the visual overlap in native date/time inputs.

## What changed

- Removed custom absolute-positioned icons from inside the date/time input boxes.
- Moved the date/time icons into the field labels instead.
- Added `native-picker-input` CSS so native browser picker controls remain on the right side.
- Kept the time field as a real native `<input type="time">` with `step="300"` for 5-minute intervals.
- Kept the search icon inside the search field, but wrapped it safely and preserved enough left padding.

## Why

Native date/time inputs already render their own browser-specific picker icons. Adding another icon inside the same field can visually overlap with placeholder text such as `--:-- --`, especially on Firefox/Linux and some Chromium themes.
