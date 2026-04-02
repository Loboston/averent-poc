import { Bookmark, BookmarkCheck, TrendingUp, Eye, Users, CheckCircle2, Zap } from "lucide-react";
import { formatFollowers } from "../data/creators";

const PLATFORM_COLORS = {
  YouTube: "bg-red-100 text-red-700",
  Instagram: "bg-pink-100 text-pink-700",
  TikTok: "bg-gray-100 text-gray-700",
  Twitter: "bg-sky-100 text-sky-700",
  Twitch: "bg-purple-100 text-purple-700",
  Substack: "bg-orange-100 text-orange-700",
};

function MatchBadge({ score }) {
  const color =
    score >= 90
      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
      : score >= 75
      ? "bg-violet-50 text-violet-700 ring-1 ring-violet-200"
      : "bg-gray-50 text-gray-600 ring-1 ring-gray-200";
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color}`}>
      {score}% match
    </span>
  );
}

export default function CreatorCard({ creator, isSaved, onToggleSave, onClick }) {
  return (
    <article
      onClick={onClick}
      className="group relative bg-white rounded-2xl border border-gray-100 p-5 cursor-pointer hover:border-violet-200 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200"
    >
      {/* Save button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleSave(creator.id);
        }}
        className={`absolute top-4 right-4 p-1.5 rounded-lg transition-all z-10 ${
          isSaved
            ? "text-violet-600 bg-violet-50"
            : "text-gray-300 hover:text-gray-500 hover:bg-gray-50"
        }`}
        aria-label={isSaved ? "Unsave creator" : "Save creator"}
      >
        {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
      </button>

      {/* Creator identity */}
      <div className="flex items-start gap-3 mb-4 pr-8">
        <div className="relative flex-shrink-0">
          <img
            src={creator.avatar}
            alt={creator.name}
            className="w-12 h-12 rounded-full bg-gray-100"
          />
          {creator.openToCollab && (
            <span
              className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white"
              title="Open to collaboration"
            />
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="text-sm font-semibold text-gray-900 truncate">{creator.name}</h3>
            {creator.verifiedReach && (
              <CheckCircle2 size={13} className="text-violet-500 flex-shrink-0" />
            )}
          </div>
          <p className="text-xs text-gray-400">{creator.handle}</p>
          <p className="text-xs text-gray-400 mt-0.5">{creator.location}</p>
        </div>
      </div>

      {/* Match score + featured */}
      <div className="flex items-center gap-2 mb-3">
        <MatchBadge score={creator.matchScore} />
        {creator.featured && (
          <span className="flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 ring-1 ring-amber-200 px-2 py-0.5 rounded-full">
            <Zap size={10} /> Featured
          </span>
        )}
        {creator.openToCollab && (
          <span className="text-xs text-emerald-600 bg-emerald-50 ring-1 ring-emerald-200 px-2 py-0.5 rounded-full font-medium">
            Open
          </span>
        )}
      </div>

      {/* Bio */}
      <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">{creator.bio}</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center p-2 bg-gray-50 rounded-xl">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <Users size={10} className="text-gray-400" />
          </div>
          <p className="text-sm font-bold text-gray-900">{formatFollowers(creator.followers)}</p>
          <p className="text-[10px] text-gray-400">Followers</p>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded-xl">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <TrendingUp size={10} className="text-gray-400" />
          </div>
          <p className="text-sm font-bold text-gray-900">{creator.engagement}%</p>
          <p className="text-[10px] text-gray-400">Engagement</p>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded-xl">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <Eye size={10} className="text-gray-400" />
          </div>
          <p className="text-sm font-bold text-gray-900">{formatFollowers(creator.avgViews)}</p>
          <p className="text-[10px] text-gray-400">Avg views</p>
        </div>
      </div>

      {/* Platforms */}
      <div className="flex gap-1.5 flex-wrap mb-3">
        {creator.platforms.map((p) => (
          <span
            key={p}
            className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${
              PLATFORM_COLORS[p] || "bg-gray-100 text-gray-600"
            }`}
          >
            {p}
          </span>
        ))}
      </div>

      {/* Tags */}
      <div className="flex gap-1.5 flex-wrap">
        {creator.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 rounded-md">
            #{tag}
          </span>
        ))}
        {creator.tags.length > 3 && (
          <span className="text-[10px] text-gray-400">+{creator.tags.length - 3} more</span>
        )}
      </div>

      {/* Hover CTA */}
      <div className="mt-4 pt-4 border-t border-gray-50 opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-[11px] text-violet-600 font-medium text-center">
          View full profile →
        </p>
      </div>
    </article>
  );
}
