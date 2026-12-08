import EventCard from "./eventCard.jsx"

// Pattern 1: early returns for whole states, in priority order: loading, error, empty, ready
export default function EventResults({ status, visibleEvents, savedIds, onToggleSaved, onReset, onRetry }) {
  if (status === "loading") {
    return (
      <p role="status" className="rounded-lg bg-white p-6 text-center text-slate-600">
        Loading events… (simulation)
      </p>
    )
  }

  if (status === "error") {
    return (
      <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-red-700">Could not load events. (simulation)</p>
        <button type="button" onClick={onRetry} className="mt-3 rounded-lg bg-red-600 px-3 py-2 text-white">
          Retry
        </button>
      </div>
    )
  }

  if (visibleEvents.length === 0) {
    return (
      <div className="rounded-lg bg-white p-6 text-center">
        <p className="text-slate-600">No matching events. Try changing or resetting the filters.</p>
        <button type="button" onClick={onReset} className="mt-3 rounded-lg border border-slate-300 px-3 py-2">
          Reset filters
        </button>
      </div>
    )
  }

  return (
    <>
      {/* The 0 fix: visibleEvents.length > 0 is a boolean, so "0" never appears */}
      {visibleEvents.length > 0 && <p className="mb-3 text-sm text-slate-600">Showing {visibleEvents.length} events</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {visibleEvents.map((event) => (
          // stable id key, never the array index
          <EventCard
            key={event.id}
            event={event}
            saved={savedIds.includes(event.id)}
            onToggleSaved={onToggleSaved}
          />
        ))}
      </div>
    </>
  )
}