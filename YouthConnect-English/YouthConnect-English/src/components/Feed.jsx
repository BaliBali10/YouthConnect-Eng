import React from "react";
import { Heart, MessageCircle, Send } from "lucide-react";
import LogoHeader from "./LogoHeader";
import SafeImage from "./SafeImage";
import { EMBAJADORES_REELS, PUBLICACIONES, UNESCO_FALLBACK_IMG } from "../data/mock";

function PostCard({ post }) {
  return (
    <article className="mb-5 overflow-hidden rounded-2xl border border-border shadow-card">
      <SafeImage
        src={post.imagen}
        alt={post.titulo}
        className="h-48 w-full object-cover"
        iconSize={32}
        fallbackSrc={UNESCO_FALLBACK_IMG}
      />
      <div className="p-4">
        <span className="pill">{post.categoria}</span>
        <h3 className="mt-2 text-lg font-bold text-gray-900">{post.titulo}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-500">
          {post.descripcion}
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-sm text-gray-600">
              <Heart size={18} /> {post.likes.toLocaleString("es")}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-gray-600">
              <MessageCircle size={18} /> {post.comentarios}
            </span>
          </div>
          <button aria-label="Share" className="text-gray-500">
            <Send size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Feed() {
  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <LogoHeader />

      <section className="px-4 pt-4">
        <h2 className="text-xs font-bold tracking-wide text-gray-500">
          AMBASSADOR REELS
        </h2>
        <div className="mt-3 flex gap-4 overflow-x-auto pb-1">
          {EMBAJADORES_REELS.map((e) => (
            <div key={e.id} className="flex shrink-0 flex-col items-center gap-1">
              <SafeImage
                src={e.avatar}
                alt={e.nombre}
                className="h-14 w-14 rounded-full object-cover ring-2 ring-brand-primary ring-offset-2"
                iconSize={18}
              />
              <span className="text-xs text-gray-700">{e.nombre}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pt-5 pb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">Topic of the Week</h2>
          <button className="text-sm font-semibold text-brand-primary">
            View all
          </button>
        </div>
        {PUBLICACIONES.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}
