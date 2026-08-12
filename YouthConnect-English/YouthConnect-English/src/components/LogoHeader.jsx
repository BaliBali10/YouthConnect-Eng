import React from "react";
import { Bell, Globe2 } from "lucide-react";

export default function LogoHeader() {
  return (
    <header className="flex items-center justify-between border-b border-border px-4 py-3">
      <div className="flex items-center gap-2">
        {/* Ícono principal de la app (insignia genérica, no reproduce logos de terceros) */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-white">
          <Globe2 size={18} />
        </div>
        <span className="text-lg font-extrabold text-gray-900">
          Youth<span className="text-brand-primary">Connect</span>
        </span>
      </div>
      <button aria-label="Notifications" className="icon-btn">
        <Bell size={22} />
      </button>
    </header>
  );
}
