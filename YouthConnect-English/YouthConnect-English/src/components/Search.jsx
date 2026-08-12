import React, { useState, useEffect } from "react";
import { Search as SearchIcon, Bookmark, BookOpen, Loader2 } from "lucide-react";
import SafeImage from "./SafeImage";
import { fetchRecomendacionesLiterarias } from "../services/unescoApi";
import { TEMAS_POPULARES } from "../data/mock";

function LibroCard({ libro }) {
  const [guardado, setSaved] = useState(false);

  return (
    <article className="mb-4 flex gap-3 rounded-2xl border border-border bg-white p-3 shadow-card">
      <SafeImage
        src={libro.portada}
        alt={libro.titulo}
        className="h-24 w-16 shrink-0 rounded-xl object-cover"
        iconSize={20}
      />
      <div className="min-w-0 flex-1">
        <span className="pill">{libro.tema}</span>
        <h3 className="mt-1.5 text-sm font-bold text-gray-900">{libro.titulo}</h3>
        <p className="text-xs text-gray-500">{libro.autor}</p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-500">
          {libro.resumen}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <button className="flex items-center gap-1 text-xs font-semibold text-brand-primary">
            <BookOpen size={14} /> Read more
          </button>
          <button
            onClick={() => setSaved((v) => !v)}
            aria-pressed={guardado}
            aria-label="Save"
            className="flex items-center gap-1 text-xs font-semibold text-gray-500"
          >
            <Bookmark
              size={14}
              className={guardado ? "fill-brand-primary text-brand-primary" : ""}
            />
            {guardado ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Search() {
  const [libros, setLibros] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    let activo = true;
    fetchRecomendacionesLiterarias().then((data) => {
      if (activo) setLibros(data);
    });
    return () => {
      activo = false;
    };
  }, []);

  const librosFiltrados = (libros || []).filter((l) => {
    const texto = `${l.titulo} ${l.autor} ${l.tema}`.toLowerCase();
    return texto.includes(busqueda.toLowerCase());
  });

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <header className="flex items-center gap-3 px-4 py-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-extrabold text-white">
          U
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-full bg-brand-light px-3 py-2">
          <SearchIcon size={18} className="text-gray-400" />
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            type="text"
            placeholder="Search books, authors, topics..."
            className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />
        </div>
      </header>

      <section className="px-4 pt-2">
        <h2 className="text-base font-bold text-gray-900">For You</h2>
        <p className="mt-0.5 text-xs text-gray-500">
          Recomendaciones literarias relacionadas con la educación, la cultura y la
          paz.
        </p>
      </section>

      <div className="mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
        {TEMAS_POPULARES.map((tema) => (
          <button
            key={tema}
            onClick={() => setBusqueda(tema.replace("#", ""))}
            className="tag shrink-0"
          >
            {tema}
          </button>
        ))}
      </div>

      <section className="px-4 pt-4 pb-6">
        {!libros && (
          <div className="flex items-center justify-center gap-2 py-10 text-sm text-gray-400">
            <Loader2 size={16} className="animate-spin" />
            Loading recommendations...
          </div>
        )}
        {libros && librosFiltrados.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-400">
            No results found for "{busqueda}".
          </p>
        )}
        {librosFiltrados.map((libro) => (
          <LibroCard key={libro.id} libro={libro} />
        ))}
      </section>
    </div>
  );
}
