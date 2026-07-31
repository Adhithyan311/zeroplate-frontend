import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Package,
  Building2,
  Users,
  FileText,
  MessageSquare,
  Home,
  ArrowRight,
  Command
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const searchDataset = [
  { id: "S-1", type: "Donations", title: "180 Cooked Buffet Meals", subtitle: "Grand Palace Hotel • Marine Drive", path: "/donations/DON-301", icon: Package },
  { id: "S-2", type: "Donations", title: "Fresh Fruit Crates (50 kg)", subtitle: "Metro Supermarket • Palarivattom", path: "/donations/DON-302", icon: Package },
  { id: "S-3", type: "NGOs", title: "Kerala Food Bank", subtitle: "Verified Partner • 1,200 Meals/Day", path: "/ngos", icon: Building2 },
  { id: "S-4", type: "NGOs", title: "Hope Welfare Trust", subtitle: "Trivandrum • Pending Verification", path: "/ngos", icon: Building2 },
  { id: "S-5", type: "Volunteers", title: "Arjun Kumar", subtitle: "Electric Scooter • 48 Missions", path: "/volunteers", icon: Users },
  { id: "S-6", type: "Volunteers", title: "Ramesh P.", subtitle: "Mini Van • 62 Missions", path: "/volunteers", icon: Users },
  { id: "S-7", type: "Beneficiaries", title: "Anand Haven Orphanage", subtitle: "Edappally • 80 Children", path: "/beneficiaries", icon: Home },
  { id: "S-8", type: "Beneficiaries", title: "Community Destitute Center", subtitle: "Kadavanthra • 120 Adults", path: "/beneficiaries", icon: Home },
  { id: "S-9", type: "Reports", title: "July 2026 Monthly Impact Report", subtitle: "18,450 kg Rescued • PDF", path: "/reports", icon: FileText },
  { id: "S-10", type: "Messages", title: "Kerala Food Bank Chat", subtitle: "Direct NGO Channel", path: "/messages", icon: MessageSquare },
];

function GlobalSearchModal({
  isOpen = false,
  onClose,
  dataset = searchDataset,
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  // Handle Keyboard Shortcuts (Ctrl+K / Cmd+K / Esc / Arrow Keys)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open signal
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredResults = dataset.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.type.toLowerCase().includes(query.toLowerCase())
  );

  // Group results by category
  const groupedResults = filteredResults.reduce((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {});

  const handleSelect = (path) => {
    onClose();
    if (path) navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-[12%] left-1/2 -translate-x-1/2 w-full max-w-2xl bg-white rounded-3xl z-50 shadow-2xl overflow-hidden border border-slate-200"
          >
            {/* Search Input Bar Header */}
            <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-white">
              <Search className="w-5 h-5 text-emerald-600 shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search donations, NGOs, volunteers, beneficiaries, reports, messages..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none placeholder:text-slate-400 placeholder:font-normal"
              />

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-500 border border-slate-200">
                  <Command className="w-3 h-3" /> K
                </span>
                <button
                  onClick={onClose}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Results Body */}
            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4 divide-y divide-slate-100">
              {filteredResults.length === 0 ? (
                <div className="py-12 text-center text-slate-400 space-y-2">
                  <Search className="w-8 h-8 mx-auto text-slate-300 stroke-[1.5]" />
                  <p className="text-sm font-bold text-slate-700">No results found</p>
                  <p className="text-xs text-slate-400">Try searching for keywords like "Cooked Meals", "Kochi", or "Arjun".</p>
                </div>
              ) : (
                Object.keys(groupedResults).map((groupKey) => (
                  <div key={groupKey} className="pt-3 first:pt-0 space-y-2">
                    <h4 className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider px-2">
                      {groupKey}
                    </h4>

                    <div className="space-y-1">
                      {groupedResults[groupKey].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.id}
                            onClick={() => handleSelect(item.path)}
                            className="p-2.5 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-between group border border-transparent hover:border-slate-200/80"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-slate-100 text-slate-600 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <h5 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition">
                                  {item.title}
                                </h5>
                                <p className="text-[11px] text-slate-500 font-medium">{item.subtitle}</p>
                              </div>
                            </div>

                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 px-5 border-t border-slate-100 bg-slate-50/70 text-[11px] text-slate-500 flex items-center justify-between font-medium">
              <span>Press <strong className="font-extrabold text-slate-700">ESC</strong> to exit search</span>
              <span className="text-emerald-700 font-bold">ZeroPlate AI Search</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default GlobalSearchModal;
