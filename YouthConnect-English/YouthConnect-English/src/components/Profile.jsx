import React, { useState } from "react";
import {
  Menu,
  X,
  Settings,
  Globe,
  ShieldAlert,
  Activity,
  HelpCircle,
  LogOut,
  Play,
  Grid3x3,
  Clapperboard,
  Users,
  Heart,
} from "lucide-react";
import SafeImage from "./SafeImage";
import {
  PERFIL,
  PERFIL_POSTS,
  PERFIL_SHORTS,
  PERFIL_COMUNIDADES,
  PERFIL_CAUSAS,
} from "../data/mock";

const MENU_OPCIONES = [
  { id: "config", label: "Settings", icon: Settings },
  { id: "idioma", label: "Language", icon: Globe },
  { id: "restricciones", label: "Restrictions", icon: ShieldAlert },
  { id: "actividad", label: "Activity", icon: Activity },
  { id: "ayuda", label: "Help", icon: HelpCircle },
];

const TABS = [
  { id: "posts", label: "Posts", icon: Grid3x3 },
  { id: "shorts", label: "Shorts", icon: Clapperboard },
  { id: "comunidades", label: "Communities", icon: Users },
  { id: "causas", label: "Causes", icon: Heart },
];

function MenuLateral({ abierto, onClose }) {
  if (!abierto) return null;
  return (
    <>
      <div
        className="absolute inset-0 z-20 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute right-0 top-0 z-30 flex h-full w-64 flex-col bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <span className="text-sm font-bold text-gray-900">Menu</span>
          <button onClick={onClose} aria-label="Close menu" className="icon-btn">
            <X size={18} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-2 py-2">
          {MENU_OPCIONES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-gray-700 hover:bg-brand-light"
            >
              <Icon size={18} className="text-gray-500" />
              {label}
            </button>
          ))}
        </nav>
        <div className="border-t border-border p-2">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-500 hover:bg-red-50">
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </div>
    </>
  );
}

function ContenidoTab({ tab }) {
  if (tab === "posts") {
    return (
      <div className="grid grid-cols-3 gap-0.5">
        {PERFIL_POSTS.map((src, i) => (
          <SafeImage
            key={i}
            src={src}
            alt={`Post ${i + 1}`}
            className="aspect-square w-full object-cover"
            iconSize={16}
          />
        ))}
      </div>
    );
  }

  if (tab === "shorts") {
    return (
      <div className="grid grid-cols-3 gap-1 p-1">
        {PERFIL_SHORTS.map((s) => (
          <div key={s.id} className="relative aspect-[9/16] overflow-hidden rounded-lg">
            <SafeImage
              src={s.miniatura}
              alt="Short"
              className="h-full w-full object-cover"
              iconSize={16}
            />
            <div className="pointer-events-none absolute inset-0 bg-black/10" />
            <span className="absolute bottom-1 left-1 flex items-center gap-1 rounded-full bg-black/50 px-1.5 py-0.5 text-[10px] font-medium text-white">
              <Play size={10} fill="currentColor" /> {s.views}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (tab === "comunidades") {
    return (
      <div className="flex flex-col gap-3 p-4">
        {PERFIL_COMUNIDADES.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between rounded-2xl border border-border p-3 shadow-card"
          >
            <div>
              <p className="text-sm font-semibold text-brand-primary">{c.nombre}</p>
              <p className="text-xs text-gray-500">{c.members} members</p>
            </div>
            <span className="pill">{c.rol}</span>
          </div>
        ))}
      </div>
    );
  }

  // causas
  return (
    <div className="flex flex-col gap-4 p-4">
      {PERFIL_CAUSAS.map((c) => (
        <div key={c.id} className="rounded-2xl border border-border p-3 shadow-card">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-900">{c.nombre}</p>
            <span className="text-xs font-semibold text-brand-primary">
              {c.progreso}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-gray-200">
            <div
              className="h-1.5 rounded-full bg-brand-primary"
              style={{ width: `${c.progreso}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Profile() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [tab, setTab] = useState("posts");

  return (
    <div className="relative flex-1 overflow-y-auto bg-white">
      <header className="flex items-center justify-between bg-brand-primary px-4 py-4">
        <div className="flex items-center gap-3">
          <SafeImage
            src={PERFIL.avatar}
            alt={PERFIL.nombre}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
            iconSize={16}
          />
          <span className="text-lg font-extrabold text-white">
            {PERFIL.nombre}
          </span>
        </div>
        <button
          onClick={() => setMenuAbierto(true)}
          aria-label="Open menu"
          className="text-white"
        >
          <Menu size={24} />
        </button>
      </header>

      <section className="px-4 py-4">
        <p className="text-xs text-gray-500">{PERFIL.usuario}</p>
        <p className="mt-1 text-sm leading-relaxed text-gray-700">{PERFIL.bio}</p>
        <div className="mt-4 flex gap-6">
          <div>
            <p className="text-sm font-bold text-gray-900">
              {PERFIL.stats.publicaciones}
            </p>
            <p className="text-xs text-gray-500">Posts</p>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">
              {PERFIL.stats.seguidores}
            </p>
            <p className="text-xs text-gray-500">Followers</p>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">
              {PERFIL.stats.siguiendo}
            </p>
            <p className="text-xs text-gray-500">Following</p>
          </div>
        </div>
      </section>

      <div className="flex border-y border-border">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            aria-current={tab === id ? "page" : undefined}
            className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
              tab === id
                ? "border-b-2 border-brand-primary text-brand-primary"
                : "text-gray-400"
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>

      <div className="pb-6">
        <ContenidoTab tab={tab} />
      </div>

      <MenuLateral abierto={menuAbierto} onClose={() => setMenuAbierto(false)} />
    </div>
  );
}
