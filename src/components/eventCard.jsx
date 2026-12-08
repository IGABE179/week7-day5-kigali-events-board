import SeatsNotice from "./seatsNotice.jsx"

// Pattern 5: a lookup object for a fixed set of values (with a fallback)
const categoryColors = {
  Technology: "bg-indigo-100 text-indigo-800",
  Career: "bg-amber-100 text-amber-800",
  Arts: "bg-pink-100 text-pink-800",
  Community: "bg-teal-100 text-teal-800",
}

export default function EventCard({ event, saved, onToggleSaved }) {
  const categoryClass = categoryColors[event.category] ?? "bg-slate-100 text-slate-700"

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          {/* Pattern 3: && for optional content */}
          {event.featured && <span className="text-xs font-semibold uppercase text-teal-700">★ Featured</span>}
          <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
          <p className="text-sm text-slate-600">📍 {event.location}</p>
        </div>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => onToggleSaved(event.id)}
          className={`shrink-0 rounded-lg border px-3 py-1 text-sm ${
            saved ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300"
          }`}
        >
          {saved ? "Saved" : "Save"}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${categoryClass}`}>{event.category}</span>
        <span>📅 {event.date}</span>
        {/* Pattern 2: a ternary for one of two results (=== 0, not !price) */}
        <span className="font-medium">{event.price === 0 ? "Free" : `${event.price} RWF`}</span>
      </div>
      <SeatsNotice seats={event.seats} />
    </article>
  )
}