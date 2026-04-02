import { Search, Bookmark } from "lucide-react";

export default function EmptyState({ showSavedOnly, onClear }) {
  if (showSavedOnly) {
    return (
      <div className="col-span-full flex flex-col items-center py-20 text-center">
        <div className="w-12 h-12 bg-violet-50 rounded-2xl flex items-center justify-center mb-4">
          <Bookmark size={22} className="text-violet-400" />
        </div>
        <p className="text-gray-700 font-medium mb-1">No saved creators yet</p>
        <p className="text-sm text-gray-400 mb-4">
          Bookmark creators you like — they'll appear here.
        </p>
        <button
          onClick={onClear}
          className="text-sm text-violet-600 hover:underline font-medium"
        >
          Browse all creators
        </button>
      </div>
    );
  }

  return (
    <div className="col-span-full flex flex-col items-center py-20 text-center">
      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
        <Search size={22} className="text-gray-300" />
      </div>
      <p className="text-gray-700 font-medium mb-1">No creators found</p>
      <p className="text-sm text-gray-400 mb-4">
        Try adjusting your search or filters.
      </p>
      <button
        onClick={onClear}
        className="text-sm text-violet-600 hover:underline font-medium"
      >
        Clear filters
      </button>
    </div>
  );
}
