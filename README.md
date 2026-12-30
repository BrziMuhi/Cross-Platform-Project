# MySalah

A cross-platform Expo app for tracking daily prayers (the five obligatory prayers and custom practices),
built for the Cross-Platform Development course at International Burch University.

## Features

- Light and dark theme from shared design tokens
- Data saved on the device
- Mark every prayer with one tap: **✓ On time**, **◷ Late** or **✕ Missed**
  (tap the selected button again to clear it back to *Not marked yet*)
- Summary row counts On time / Late / Missed / Not marked for the selected day
- Prayer history tracker on the home screen
  - Week strip that expands into a full month calendar
  - Each day coloured by how many of the 5 obligatory prayers were completed (with a legend)
  - Tap a day to see that day's prayers; **Today** jumps back
  - 60 days of generated mock history
- Navigation with Expo Router (Stack)
  - Tap a prayer to open its **details screen** (`/prayer/[id]`): photo, category, status, date and notes,
    with the prayer's name in the header
  - **About** screen opened from the home header
  - Friendly screens for an unknown prayer id and for wrong addresses (`+not-found`)
  - **Back to the list** works even when a details page is opened directly from its address
  - Typed routes catch broken links at compile time (`npx tsc --noEmit`)
- Home screen list built with a virtualized `FlatList`
  - Summary row (total / completed / pending) as the list header
  - Responsive grid: 1 column on phones, 2 from 600 px, 3 from 900 px
  - Loading spinner, error message with **Try again**, and an empty state
  - Pull-to-refresh that keeps the current items visible
  - Category filter chips (All, obligatory, custom) with a specific empty message
  - Sort chips (Default, Newest, A–Z) that sort a copy of the list
  - Long press on a card to delete it after a confirmation dialog
  - Screen-reader labels and hints on every card

- Shared create and edit form with input validation, category and status chips, optional notes, keyboard handling and immediate shared-state updates after saving.
- Global Zustand store loads prayers from the root layout and shares data and loading status across the list, details, edit and statistics screens. Create, update, delete and status changes use store actions with immutable array updates.
- Prayer repetitions can be edited; mock API changes are kept in memory until reload.

## Form plan

| Field | Input | Keyboard | Validation |
| --- | --- | --- | --- |
| Name | Text | Default | Required, max 60 characters |
| Description | Text | Default | Optional |
| Repetitions | Number | Number pad | Positive whole number |
| Category | Choice | None | Obligatory or custom |
| Status | Choice | None | Pending, on time, late or missed |
| Add notes | Switch | None | Boolean |
| Notes | Text | Default | Optional |

The app supplies the ID, user ID and date. Repetitions is a positive whole number; existing items without a count use 1 when edited. Notes are shown when Add notes is enabled.

## Get started

```bash
npm install
npx expo start
```

Press `w` for the web version, or scan the QR code with Expo Go.
Long press and dialogs (`Alert.alert`) only work on a phone, not in the browser.

## Saved on the device

The app will save the prayer list so additions, edits, status changes and deletions survive a restart. Each entry keeps its details, including the date, category, repetitions, status and any notes.

| State left out of storage | Reason |
| --- | --- |
| Totals and filtered or sorted lists | The app calculates these from the prayer list. |
| Loading status and refreshing | They describe the current request. |
| Category filter and sort order | They only affect the current list view. |
| Selected date and displayed month | The calendar opens on today’s date. |
| Expanded calendar | This only controls the current layout. |
| Form values | Drafts stay in the form until the user saves the prayer. |
| Validation messages | They depend on the current form values. |
| Saving and save errors | They apply to a single save attempt. |

## Restart test

The simulated restart used two separate Node.js processes and the web version of AsyncStorage. The first process added Evening Adhkar, changed Morning Adhkar to five repetitions with a late status, and deleted Quran Reading. The second process restored all three changes from local storage.

| Statistics | Before restart | After restart |
| --- | ---: | ---: |
| Total | 7 | 7 |
| Completed | 4 | 4 |
| On time | 3 | 3 |
| Late | 1 | 1 |
| Missed | 1 | 1 |
| Pending | 2 | 2 |

The Expo Go phone test is still pending. Repeat the three changes, note the statistics, swipe Expo Go away from recent apps, then reopen the project and compare the list and counts.

## State map

| State | Screens | Scope |
| --- | --- | --- |
| Prayers | List, calendar, details, edit, stats | Global |
| Loading status | List, details, edit, stats | Global |
| Retry attempt (replaced by load action) | List | Removed |
| Refreshing | List | Local |
| Category filter | List | Local |
| Sort order | List | Local |
| Selected date | List and its calendar | Local |
| Expanded calendar | Calendar | Local |
| Displayed month | Calendar | Local |
| Form values | Create or edit form | Local |
| Show validation errors | Create or edit form | Local |
| Saving | Create or edit form | Local |
| Save error | Create or edit form | Local |

A selector that returns a new object on every call can cause an endless re-render (Maximum update depth exceeded) because its reference changes even when its values are unchanged; `useShallow` reuses the previous result when the selected values are shallowly equal.
