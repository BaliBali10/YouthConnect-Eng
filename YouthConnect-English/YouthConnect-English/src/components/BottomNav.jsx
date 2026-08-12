import React from "react";
import { Home, Mic, Users, Search, Heart, User } from "lucide-react";

const TABS = [
  { id: "inicio", label: "Home", icon: Home },
  { id: "podcasts", label: "Podcasts", icon: Mic },
  { id: "comunidades", label: "Community", icon: Users },
  { id: "buscar", label: "Search", icon: Search },
  { id: "causas", label: "Causes", icon: Heart },
  { id: "perfil", label: "Profile", icon: User },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="flex shrink-0 items-center justify-around border-t border-border bg-white py-2 shadow-nav">
      {TABS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className="flex flex-col items-center gap-0.5 px-1 py-1"
            aria-current={isActive ? "page" : undefined}
          >
            <Icon
              size={20}
              className={isActive ? "text-brand-primary" : "text-gray-400"}
              strokeWidth={isActive ? 2.4 : 2}
            />
            <span
              className={`text-[10px] font-medium ${
                isActive ? "text-brand-primary" : "text-gray-400"
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
