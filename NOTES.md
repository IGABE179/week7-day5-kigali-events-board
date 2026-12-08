# NOTES: Kigali Events Board

Week 7 · Day 5 classwork: conditional rendering and rendering lists.

## Part A. Build and explain

```
App
├── EventFilters   (props: filters, categories, onChange)
└── EventResults   (props: status, visibleEvents, savedIds, onToggleSaved, onReset, onRetry)
    └── EventCard × n   (props: event, saved, onToggleSaved)
        └── SeatsNotice (props: seats)
```

**State (all in App):** `filters` (search, category, sortBy, availableOnly, savedOnly), `savedIds`, `status`.
**Callbacks:** `updateFilter`, `toggleSaved`, `resetFilters`, and `setStatus` for Retry.
**Derived, not stored:** `visibleEvents` and `availableCount` are calculated on every render.

## Part B. Sample data

`src/data/events.js` has seven events with stable IDs (`ev-101` … `ev-107`). `EventResults` renders them with `visibleEvents.map((event) => <EventCard key={event.id} … />)`.

## Part C. The five conditional patterns I used

| Pattern | Where | Why |
| --- | --- | --- |
| `if` + early return | `EventResults`: loading → error → empty → ready | Each is a whole different screen; the error must show before "no results" |
| Ternary | `EventCard`: `price === 0 ? "Free" : "… RWF"`, Save/Saved | Exactly one of two results |
| `&&` | `EventCard`: `{event.featured && <span>★ Featured</span>}` | Optional content with no alternative |
| JSX variable | `SeatsNotice`: Fully booked / Only X seats left / X seats left | Three branches are clearer with `if` before `return` |
| Lookup object | `EventCard`: `categoryColors[event.category] ?? fallback` | A fixed set of categories, with a fallback |

**The 0 fix:** `{visibleEvents.length > 0 && <p>Showing …</p>}`. With `{visibleEvents.length && …}`, React would display "0" when the list is empty, because `0 && x` returns `0`.

## Part D. Search, filter and sort

`search → filter → sort → map`: the query is `trim().toLowerCase()`, so "  KACYIRU " matches "Kacyiru". Category, available-only and saved-only filters work together. Sorting by date, title or seats happens on the new array created by `filter()`, so the original `events` array is never changed.

## Part E. Tests

- **Empty:** search "design" with Available only → "No matching events…" with a Reset button.
- **Filtered:** search " KACYIRU " → 2 events; Available only removes the fully booked ones.
- **Reordered:** Sort by "Title A–Z" puts "Career CV Clinic" first; cards keep their identity because the key is `event.id`, not the index.
- **States:** "Demo loading" and "Demo error" (with Retry) replace the results; "Show results" brings them back.
- **Zero seats:** the two events with `seats: 0` say "Fully booked".
- No console warnings about keys or JSX.

## Self-check answers

1. **Five patterns:** early return (loading/error screen), ternary (Free/Paid), `&&` (Featured badge), JSX variable (seat message with several rules), lookup object (category colours).
2. **`{count && <p>Found</p>}` with 0:** shows "0". Fix: `{count > 0 && …}` or `{count === 0 ? null : …}`.
3. **Ternary vs `&&`:** a ternary picks one of two results; `&&` shows something or nothing.
4. **`if` before return but not in `{}`:** `if` is a statement; JSX braces only accept expressions.
5. **map vs filter:** `map` turns each item into something new (same length); `filter` keeps only the items that pass a test.
6. **Braces without return:** `items.map((x) => { <Card /> })` returns `undefined`, so nothing shows.
7. **Good key:** unique and never changes for that item, like `event.id`. Risky: the array index, `Math.random()`.
8. **Index keys after deletion:** the remaining items shift positions, so React may attach one item's state to another.
9. **Where the key goes:** on `<EventCard key={event.id} />`, the element returned by `map()`.
10. **No `sort()` on state:** `sort()` changes the array in place, mutating state or props. Copy first: `[...events].sort(…)`.
11. **Seats filter:** `events.filter((event) => event.seats > 0)`.
12. **Case-insensitive search:** lowercase both sides: `event.title.toLowerCase().includes(query.toLowerCase())`.
13. **visibleEvents as derived:** it can always be calculated from `events` and the filters; storing it would create a second copy that can get out of sync.
14. **Order of states:** error first, then empty, then the list. "No results" would be misleading if the real problem was an error.
15. **How it fits together:** controlled inputs show state values; `onChange` calls a setter from `App`; `App` re-renders, recalculates `visibleEvents`, and passes the new list and callbacks down as props to the cards.
16. **useState with an early return:** at the top of the component, before any `return`.