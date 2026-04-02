import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="text-gray-900 font-semibold text-[15px] tracking-tight">averent</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-500">
          <span className="text-violet-600 font-medium cursor-pointer">Discover</span>
          <span className="hover:text-gray-700 cursor-pointer transition-colors">Campaigns</span>
          <span className="hover:text-gray-700 cursor-pointer transition-colors">Analytics</span>
        </nav>
        <div className="flex items-center gap-3">
          <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors hidden md:block">
            Log in
          </button>
          <button className="bg-violet-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-violet-700 transition-colors font-medium">
            Get started
          </button>
        </div>
      </div>
    </header>
  );
}
