import { useState, useMemo } from "react";
import { creators } from "./data/creators";
import { useSavedCreators } from "./hooks/useSavedCreators";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CreatorCard from "./components/CreatorCard";
import ProfileModal from "./components/ProfileModal";
import EmptyState from "./components/EmptyState";
import { Sparkles, TrendingUp, Users } from "lucide-react";

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("match");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState(null);

  const { saved, toggle: toggleSave } = useSavedCreators();

  const filtered = useMemo(() => {
    let list = creators;

    if (showSavedOnly) {
      list = list.filter((c) => saved.has(c.id));
    }

    if (category !== "All") {
      list = list.filter((c) => c.category === category);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.handle.toLowerCase().includes(q) ||
          c.bio.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.category.toLowerCase().includes(q)
      );
    }

    return [...list].sort((a, b) => {
      if (sort === "match") return b.matchScore - a.matchScore;
      if (sort === "followers") return b.followers - a.followers;
      if (sort === "engagement") return b.engagement - a.engagement;
      if (sort === "views") return b.avgViews - a.avgViews;
      return 0;
    });
  }, [query, category, sort, showSavedOnly, saved]);

  const handleClearFilters = () => {
    setQuery("");
    setCategory("All");
    setShowSavedOnly(false);
  };

  const totalFollowers = useMemo(
    () => creators.reduce((sum, c) => sum + c.followers, 0),
    []
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Hero */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center gap-1.5 text-xs font-medium text-violet-600 bg-violet-50 px-3 py-1 rounded-full">
              <Sparkles size={11} /> AI-powered matching
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500 bg-white border border-gray-200 px-3 py-1 rounded-full">
              <TrendingUp size={11} /> Updated daily
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-2">
            Discover your next{" "}
            <span className="text-violet-600">creator partner</span>
          </h1>
          <p className="text-gray-500 text-base max-w-xl">
            Browse vetted creators ranked by how well they match your brand. Every profile
            includes engagement data, past collabs, and a direct contact path.
          </p>

          {/* Quick stats */}
          <div className="flex gap-4 mt-6 flex-wrap">
            {[
              { label: "Creators", value: creators.length.toLocaleString(), icon: Users },
              {
                label: "Total reach",
                value:
                  totalFollowers >= 1000000
                    ? (totalFollowers / 1000000).toFixed(1) + "M"
                    : (totalFollowers / 1000).toFixed(0) + "K",
                icon: TrendingUp,
              },
              {
                label: "Open to collab",
                value: creators.filter((c) => c.openToCollab).length,
                icon: Sparkles,
              },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 bg-white border border-gray-100 rounded-xl px-4 py-2.5 shadow-sm"
              >
                <Icon size={14} className="text-violet-500" />
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-none">{value}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search + filters */}
        <div className="mb-6">
          <SearchBar
            query={query}
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
            sort={sort}
            setSort={setSort}
            showSavedOnly={showSavedOnly}
            setShowSavedOnly={setShowSavedOnly}
            savedCount={saved.size}
          />
        </div>

        {/* Result count */}
        {!showSavedOnly && (
          <p className="text-xs text-gray-400 mb-5">
            {filtered.length} creator{filtered.length !== 1 ? "s" : ""} found
            {query && ` for "${query}"`}
            {category !== "All" && ` in ${category}`}
          </p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.length === 0 ? (
            <EmptyState showSavedOnly={showSavedOnly} onClear={handleClearFilters} />
          ) : (
            filtered.map((creator) => (
              <CreatorCard
                key={creator.id}
                creator={creator}
                isSaved={saved.has(creator.id)}
                onToggleSave={toggleSave}
                onClick={() => setSelectedCreator(creator)}
              />
            ))
          )}
        </div>
      </main>

      {selectedCreator && (
        <ProfileModal
          creator={selectedCreator}
          isSaved={saved.has(selectedCreator.id)}
          onToggleSave={toggleSave}
          onClose={() => setSelectedCreator(null)}
        />
      )}
    </div>
  );
}
