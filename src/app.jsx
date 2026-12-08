import { useState } from "react"
import EventFilters from "./components/eventFilters.jsx"
import EventResults from "./components/eventResults.jsx"
import { categories, events } from "./data/events.js"

const initialFilters = {
  search: "",
  category: "All",
  sortBy: "date",
  availableOnly: false,
  savedOnly: false,
}

export default function App() {
  // All Hooks at the top, before any condition
  const [filters, setFilters] = useState(initialFilters)
  const [savedIds, setSavedIds] = useState([])
  const [status, setStatus] = useState("ready") // demo only: no real fetching

  function updateFilter(name, value) {
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  function toggleSaved(id) {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]))
  }

  function resetFilters() {
    setFilters(initialFilters)
  }

  // Derived data: search -> filter -> sort, calculated on every render (not stored in state).
  // filter() creates a new array, so sort() never changes the original events array.
  const query = filters.search.trim().toLowerCase()
  const visibleEvents = events
    .filter((event) => `${event.title} ${event.location}`.toLowerCase().includes(query))
    .filter((event) => filters.category === "All" || event.category === filters.category)
    .filter((event) => !filters.availableOnly || event.seats > 0)
    .filter((event) => !filters.savedOnly || savedIds.includes(event.id))
    .sort((a, b) => {
      if (filters.sortBy === "title") return a.title.localeCompare(b.title)
      if (filters.sortBy === "seats") return b.seats - a.seats
      return a.date.localeCompare(b.date)
    })

  const availableCount = events.filter((event) => event.seats > 0).length

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-5xl p-5">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Kigali Events Board</h1>
          <p className="text-slate-600">Explore example events around Kigali.</p>
          <p className="mt-2 text-sm">
            {events.length} total · {availableCount} with places · {savedIds.length} saved
          </p>
        </header>

        <EventFilters filters={filters} categories={categories} onChange={updateFilter} />

        <div className="mb-4 flex flex-wrap gap-2 text-sm">
          <button type="button" onClick={resetFilters} className="rounded-lg border border-slate-300 bg-white px-3 py-2">
            Reset filters
          </button>
          <button type="button" onClick={() => setStatus("loading")} className="rounded-lg border border-slate-300 bg-white px-3 py-2">
            Demo loading
          </button>
          <button type="button" onClick={() => setStatus("error")} className="rounded-lg border border-slate-300 bg-white px-3 py-2">
            Demo error
          </button>
          <button type="button" onClick={() => setStatus("ready")} className="rounded-lg border border-slate-300 bg-white px-3 py-2">
            Show results
          </button>
        </div>

        <section aria-label="Event results" aria-live="polite">
          <EventResults
            status={status}
            visibleEvents={visibleEvents}
            savedIds={savedIds}
            onToggleSaved={toggleSaved}
            onReset={resetFilters}
            onRetry={() => setStatus("ready")}
          />
        </section>
      </main>
    </div>
  )
}