import React, { useRef, useState, useEffect } from "react";
import {
  Search,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Share2,
  Bookmark,
} from "lucide-react";
import SafeImage from "./SafeImage";
import { PODCASTS, PODCAST_DESTACADO } from "../data/mock";

function formatTime(seconds) {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

function PodcastCard({ podcast }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [guardado, setSaved] = useState(false);
  const [compartido, setCompartido] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      setCurrent(audio.currentTime);
      if (audio.duration) setProgress(audio.currentTime / audio.duration);
    };
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const alternarReproduccion = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const saltar = (segundos) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(
      Math.max(0, audio.currentTime + segundos),
      audio.duration || Infinity
    );
  };

  const moverBarra = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  };

  return (
    <article className="mb-4 rounded-2xl border border-border bg-white p-3 shadow-card">
      <audio ref={audioRef} src={podcast.audio} preload="metadata" />

      <div className="flex gap-3">
        <SafeImage
          src={podcast.cover}
          alt={podcast.titulo}
          className="h-14 w-14 shrink-0 rounded-xl object-cover"
          iconSize={20}
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold text-gray-900">
            {podcast.titulo}
          </h3>
          <p className="text-xs font-semibold text-brand-primary">
            {podcast.autor}
          </p>
          <p className="mt-1 line-clamp-2 text-xs text-gray-500">
            {podcast.descripcion}
          </p>
        </div>
      </div>

      <div className="mt-3">
        <div
          onClick={moverBarra}
          className="h-1.5 w-full cursor-pointer rounded-full bg-gray-200"
        >
          <div
            className="h-1.5 rounded-full bg-brand-primary"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-gray-400">
          <span>{formatTime(current)}</span>
          <span>{duration ? formatTime(duration) : podcast.duracion}</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => saltar(-10)}
            aria-label="Rewind 10 seconds"
            className="icon-btn"
          >
            <RotateCcw size={18} />
          </button>
          <button
            onClick={alternarReproduccion}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-white transition-colors hover:bg-brand-dark"
          >
            {isPlaying ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" className="ml-0.5" />
            )}
          </button>
          <button
            onClick={() => saltar(10)}
            aria-label="Skip forward 10 seconds"
            className="icon-btn"
          >
            <RotateCw size={18} />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCompartido((v) => !v)}
            aria-label="Share"
            className="icon-btn"
          >
            <Share2 size={18} className={compartido ? "text-brand-primary" : ""} />
          </button>
          <button
            onClick={() => setSaved((v) => !v)}
            aria-pressed={guardado}
            aria-label="Save"
            className="icon-btn"
          >
            <Bookmark
              size={18}
              className={guardado ? "fill-brand-primary text-brand-primary" : ""}
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Podcasts() {
  return (
    <div className="flex-1 overflow-y-auto bg-brand-light">
      <header className="flex items-center justify-between bg-brand-primary px-4 py-4">
        <h1 className="text-xl font-extrabold text-white">Podcasts</h1>
        <button aria-label="Search" className="text-white">
          <Search size={22} />
        </button>
      </header>

      <section className="bg-brand-soft px-4 py-5">
        <span className="text-xs font-bold tracking-wide text-brand-dark">
          FEATURED EPISODE
        </span>
        <h2 className="mt-1 text-xl font-extrabold leading-snug text-gray-900">
          {PODCAST_DESTACADO.titulo}
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          {PODCAST_DESTACADO.descripcion}
        </p>
        <button className="btn-primary mt-4">
          <Play size={16} fill="currentColor" />
          Listen now
        </button>
      </section>

      <section className="px-4 pt-5 pb-6">
        <h2 className="mb-3 text-base font-bold text-gray-900">
          Recent Episodes
        </h2>
        {PODCASTS.map((p) => (
          <PodcastCard key={p.id} podcast={p} />
        ))}
      </section>
    </div>
  );
}
