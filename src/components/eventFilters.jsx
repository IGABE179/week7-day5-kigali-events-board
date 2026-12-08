// Controlled inputs: each value comes from state in App and each change calls a setter from App
export default function EventFilters({ filters, categories, onChange }) {
  const { search, category, sortBy, availableOnly, savedOnly } = filters

  return (
    <section aria-label="Event filters" className="mb-5 grid gap-3 rounded-xl bg-white p-4 shadow-sm sm:grid-cols-2">
      <label className="text-sm font-medium">
        Search by title or location
        <input
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          value={search}
          onChange={(e) => onChange("search", e.target.value)}
          placeholder="Search events"
        />
      </label>
      <label className="text-sm font-medium">
        Category
        <select
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          value={category}
          onChange={(e) => onChange("category", e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium">
        Sort by
        <select
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          value={sortBy}
          onChange={(e) => onChange("sortBy", e.target.value)}
        >
          <option value="date">Earliest date</option>
          <option value="title">Title A–Z</option>
          <option value="seats">Most seats</option>
        </select>
      </label>
      <div className="flex flex-wrap items-end gap-4 pb-2 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={availableOnly} onChange={(e) => onChange("availableOnly", e.target.checked)} />
          Available only
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={savedOnly} onChange={(e) => onChange("savedOnly", e.target.checked)} />
          Saved only
        </label>
      </div>
    </section>
  )
}