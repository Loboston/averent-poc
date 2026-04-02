import { useEffect } from "react";
import {
  X,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  TrendingUp,
  Eye,
  Users,
  Clock,
  MapPin,
  ExternalLink,
  Zap,
} from "lucide-react";
import { formatFollowers } from "../data/creators";

const PLATFORM_COLORS = {
  YouTube: "bg-red-100 text-red-700",
  Instagram: "bg-pink-100 text-pink-700",
  TikTok: "bg-gray-100 text-gray-700",
  Twitter: "bg-sky-100 text-sky-700",
  Twitch: "bg-purple-100 text-purple-700",
  Substack: "bg-orange-100 text-orange-700",
};

function StatBlock({ label, value, icon: Icon }) {
  return (
    <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl">
      <Icon size={14} className="text-gray-400 mb-1" />
      <p className="text-xl font-bold text-gray-900 tracking-tight">{value}</p>
      <p className="text-xs text-gray-400 mt-0.5">{label}</p>
    </div>
  );
}

export default function ProfileModal({ creator, isSaved, onToggleSave, onClose }) {
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!creator) return null;

  const engagementColor =
    creator.engagement >= 8
      ? "text-emerald-600"
      : creator.engagement >= 5
      ? "text-amber-600"
      : "text-gray-600";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${creator.name} profile`}
        className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-white z-50 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100 flex-shrink-0">
          <span className="text-xs font-medium text-violet-600 bg-violet-50 px-2.5 py-1 rounded-full">
            Creator Profile
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(creator.id)}
              className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all border ${
                isSaved
                  ? "bg-violet-600 text-white border-violet-600"
                  : "text-gray-600 border-gray-200 hover:border-gray-300"
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck size={13} /> Saved
                </>
              ) : (
                <>
                  <Bookmark size={13} /> Save
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
              aria-label="Close profile"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* Identity hero */}
          <div className="p-6 pb-4">
            <div className="flex items-start gap-4 mb-4">
              <div className="relative flex-shrink-0">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-20 h-20 rounded-2xl bg-gray-100"
                />
                {creator.openToCollab && (
                  <span
                    className="absolute -bottom-1 -right-1 flex items-center gap-1 bg-emerald-400 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow"
                    title="Open to collaboration"
                  >
                    <Zap size={8} /> Open
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h2 className="text-xl font-bold text-gray-900 leading-tight">{creator.name}</h2>
                  {creator.verifiedReach && (
                    <CheckCircle2 size={16} className="text-violet-500 flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-gray-400 mb-2">{creator.handle}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} /> {creator.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} /> {creator.responseTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Match score */}
            <div className="flex items-center gap-3 p-3 bg-violet-50 rounded-xl mb-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-violet-700">Match score</span>
                  <span className="text-sm font-bold text-violet-700">{creator.matchScore}%</span>
                </div>
                <div className="h-1.5 bg-violet-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-500 rounded-full transition-all duration-700"
                    style={{ width: `${creator.matchScore}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">{creator.bio}</p>
          </div>

          {/* Stats */}
          <div className="px-6 pb-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Performance
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <StatBlock
                label="Followers"
                value={formatFollowers(creator.followers)}
                icon={Users}
              />
              <StatBlock
                label="Engagement"
                value={`${creator.engagement}%`}
                icon={TrendingUp}
              />
              <StatBlock
                label="Avg views"
                value={formatFollowers(creator.avgViews)}
                icon={Eye}
              />
            </div>
            {creator.engagement >= 8 && (
              <p className="text-[11px] text-emerald-600 mt-2 font-medium">
                ↑ Engagement rate is in the top 15% for this category
              </p>
            )}
          </div>

          {/* Platforms */}
          <div className="px-6 pb-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Active on
            </h3>
            <div className="flex gap-2 flex-wrap">
              {creator.platforms.map((p) => (
                <span
                  key={p}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg ${
                    PLATFORM_COLORS[p] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="px-6 pb-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Niche tags
            </h3>
            <div className="flex gap-1.5 flex-wrap">
              {creator.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-gray-600 bg-gray-100 px-2.5 py-1 rounded-lg"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Past collaborations */}
          <div className="px-6 pb-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Past collaborations
            </h3>
            <div className="flex gap-2 flex-wrap">
              {creator.collaborations.map((c) => (
                <span
                  key={c}
                  className="text-xs text-gray-700 bg-white border border-gray-200 px-3 py-1 rounded-lg font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio */}
          <div className="px-6 pb-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Portfolio
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {creator.portfolioImages.map((img, i) => (
                <div
                  key={i}
                  className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100"
                >
                  <img
                    src={img}
                    alt={`Portfolio ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Spacer so CTA doesn't overlap last content */}
          <div className="h-20" />
        </div>

        {/* Sticky CTA */}
        <div className="p-5 border-t border-gray-100 bg-white flex-shrink-0">
          <button className="w-full bg-violet-600 text-white py-3 rounded-xl font-medium text-sm hover:bg-violet-700 transition-colors flex items-center justify-center gap-2 shadow-sm shadow-violet-200">
            <ExternalLink size={15} />
            Reach out to {creator.name.split(" ")[0]}
          </button>
          <p className="text-center text-[11px] text-gray-400 mt-2">
            Avg. response time: {creator.responseTime}
          </p>
        </div>
      </div>
    </>
  );
}
