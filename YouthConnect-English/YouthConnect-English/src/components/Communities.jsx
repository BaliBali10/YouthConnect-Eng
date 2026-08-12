import React, { useState, useEffect } from "react";
import {
  Newspaper,
  MessageSquare,
  BookOpen,
  HeartPulse,
  Plus,
  Clock,
  Loader2,
} from "lucide-react";
import SafeImage from "./SafeImage";
import {
  fetchNews,
  fetchMensajesDiarios,
  fetchComicsPaz,
  fetchRecursosSaludMental,
} from "../services/unescoApi";

const SECCIONES = [
  { id: "noticias", label: "News", icon: Newspaper },
  { id: "mensajes", label: "Daily Messages", icon: MessageSquare },
  { id: "comics", label: "Peace Comics", icon: BookOpen },
  { id: "salud", label: "Mental Health", icon: HeartPulse },
];

function Cargando() {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-gray-400">
      <Loader2 size={16} className="animate-spin" />
      Loading...
    </div>
  );
}

function SeccionNews() {
  const [noticias, setNews] = useState(null);

  useEffect(() => {
    let activo = true;
    fetchNews().then((data) => {
      if (activo) setNews(data);
    });
    return () => {
      activo = false;
    };
  }, []);

  if (!noticias) return <Cargando />;

  return (
    <div className="flex flex-col gap-3 p-4">
      {noticias.map((n) => (
        <div key={n.id} className="rounded-2xl bg-white p-3 shadow-card">
          <span className="pill">NEWS</span>
          <p className="mt-2 text-sm font-semibold text-gray-800">{n.titulo}</p>
          <p className="mt-1 text-xs text-gray-400">{n.fecha}</p>
        </div>
      ))}
    </div>
  );
}

function SeccionMensajes() {
  const [canales, setCanales] = useState(null);

  useEffect(() => {
    let activo = true;
    fetchMensajesDiarios().then((data) => {
      if (activo) setCanales(data);
    });
    return () => {
      activo = false;
    };
  }, []);

  if (!canales) return <Cargando />;

  return (
    <div className="flex flex-col gap-3 p-4">
      {canales.map((canal) => (
        <button
          key={canal.id}
          className="flex items-center gap-3 rounded-2xl bg-white px-3 py-3 text-left shadow-card"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-primary">
            <MessageSquare size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-sm font-semibold text-brand-primary">
                {canal.nombre}
              </span>
              <span className="shrink-0 text-xs text-gray-400">{canal.hace}</span>
            </div>
            <p className="truncate text-sm text-gray-500">{canal.mensaje}</p>
          </div>
          {canal.noLeido && (
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-primary" />
          )}
        </button>
      ))}
    </div>
  );
}

function SeccionComics() {
  const [comics, setComics] = useState(null);

  useEffect(() => {
    let activo = true;
    fetchComicsPaz().then((data) => {
      if (activo) setComics(data);
    });
    return () => {
      activo = false;
    };
  }, []);

  if (!comics) return <Cargando />;

  return (
    <div className="flex flex-col gap-3 p-4">
      {comics.map((c) => (
        <div
          key={c.id}
          className="flex gap-3 overflow-hidden rounded-2xl bg-white p-3 shadow-card"
        >
          <SafeImage
            src={c.portada}
            alt={c.titulo}
            className="h-20 w-16 shrink-0 rounded-xl object-cover"
            iconSize={18}
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900">{c.titulo}</p>
            <p className="mt-1 text-xs leading-relaxed text-gray-500">
              {c.resumen}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SeccionSaludMental() {
  const [recursos, setRecursos] = useState(null);

  useEffect(() => {
    let activo = true;
    fetchRecursosSaludMental().then((data) => {
      if (activo) setRecursos(data);
    });
    return () => {
      activo = false;
    };
  }, []);

  if (!recursos) return <Cargando />;

  return (
    <div className="flex flex-col gap-3 p-4">
      {recursos.map((r) => (
        <div
          key={r.id}
          className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-primary">
            <HeartPulse size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-gray-800">{r.titulo}</p>
            <p className="text-xs text-brand-dark">{r.tipo}</p>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-xs text-gray-400">
            <Clock size={12} /> {r.duracion}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Communities() {
  const [seccion, setSeccion] = useState("noticias");

  return (
    <div className="flex-1 overflow-y-auto bg-brand-light">
      <header className="flex items-center justify-between bg-white px-4 py-4">
        <h1 className="text-2xl font-extrabold text-gray-900">Communities</h1>
        <button
          aria-label="Create community"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand-primary"
        >
          <Plus size={20} />
        </button>
      </header>

      <div className="flex gap-2 overflow-x-auto bg-white px-4 pb-3">
        {SECCIONES.map(({ id, label, icon: Icon }) => {
          const activa = seccion === id;
          return (
            <button
              key={id}
              onClick={() => setSeccion(id)}
              className={`segment-btn flex items-center gap-1.5 ${
                activa
                  ? "bg-brand-primary text-white"
                  : "bg-brand-light text-gray-600"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          );
        })}
      </div>

      {seccion === "noticias" && <SeccionNews />}
      {seccion === "mensajes" && <SeccionMensajes />}
      {seccion === "comics" && <SeccionComics />}
      {seccion === "salud" && <SeccionSaludMental />}
    </div>
  );
}
