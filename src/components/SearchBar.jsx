import { Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "../data/creators";

export default function SearchBar({
  query,
  setQuery,
  category,
  setCategory,
  sort,
  setSort,
  showSavedOnly,
  setShowSavedOnly,
  savedCount,
}) {
  return (
    <div className="space-y-4">
      {/* Search + sort row */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search creators by name, niche, or tag…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-gray-400 hidden sm:block" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30 cursor-pointer"
          >
            <option value="match">Best match</option>
            <option value="followers">Most followers</option>
            <option value="engagement">Highest engagement</option>
            <option value="views">Most views</option>
          </select>
          <button
            onClick={() => setShowSavedOnly((v) => !v)}
            className={`px-3 py-2.5 rounded-xl border text-sm font-medium transition-all whitespace-nowrap ${
              showSavedOnly
                ? "bg-violet-600 border-violet-600 text-white"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            Saved{savedCount > 0 ? ` (${savedCount})` : ""}
          </button>
        </div>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
              category === cat
                ? "bg-violet-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
