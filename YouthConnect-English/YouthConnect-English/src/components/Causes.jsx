import React, { useState, useEffect } from "react";
import { Search, Heart, X, Loader2 } from "lucide-react";
import {
  fetchCausesSeguidas,
  fetchOrganizaciones,
  enviarDonacion,
} from "../services/unescoApi";

function ModalDonate({ nombre, onClose }) {
  const [monto, setMonto] = useState("");
  const [sending, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const confirmar = async () => {
    if (!monto) return;
    setEnviando(true);
    await enviarDonacion({ organizacion: nombre, monto });
    setEnviando(false);
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 px-6">
        <div className="w-full max-w-xs rounded-2xl bg-white p-6 text-center shadow-soft">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-primary">
            <Heart size={22} fill="currentColor" />
          </div>
          <p className="text-sm font-bold text-gray-900">Thank you for your support!</p>
          <p className="mt-1 text-xs text-gray-500">
            Your donation to {nombre} was processed by this demo.
          </p>
          <button onClick={onClose} className="btn-primary mt-4 w-full">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 px-6">
      <div className="w-full max-w-xs rounded-2xl bg-white p-5 shadow-soft">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-bold text-gray-900">Donate to {nombre}</p>
          <button onClick={onClose} aria-label="Close" className="icon-btn">
            <X size={16} />
          </button>
        </div>
        <label className="mb-1 block text-xs font-medium text-gray-500">
          Amount (USD)
        </label>
        <input
          type="number"
          min="1"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          placeholder="10"
          className="w-full rounded-xl border border-border px-3 py-2 text-sm outline-none focus:border-brand-primary"
        />
        <div className="mt-3 flex gap-2">
          {[5, 10, 25].map((m) => (
            <button
              key={m}
              onClick={() => setMonto(String(m))}
              className="flex-1 rounded-full border border-border py-1.5 text-xs font-semibold text-gray-600 hover:border-brand-primary hover:text-brand-primary"
            >
              ${m}
            </button>
          ))}
        </div>
        <button
          onClick={confirmar}
          disabled={!monto || sending}
          className="btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          {sending ? "Processing..." : "Confirm donation"}
        </button>
      </div>
    </div>
  );
}

export default function Causes() {
  const [causaDonate, setCausaDonate] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [causasSeguidas, setCausesSeguidas] = useState(null);
  const [organizaciones, setOrganizaciones] = useState(null);

  useEffect(() => {
    let activo = true;
    fetchCausesSeguidas().then((data) => {
      if (activo) setCausesSeguidas(data);
    });
    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    let activo = true;
    fetchOrganizaciones(busqueda).then((data) => {
      if (activo) setOrganizaciones(data);
    });
    return () => {
      activo = false;
    };
  }, [busqueda]);

  return (
    <div className="relative flex-1 overflow-y-auto bg-brand-light">
      <header className="bg-white px-4 py-4">
        <h1 className="text-2xl font-extrabold text-gray-900">Causes</h1>
        <p className="mt-0.5 text-xs text-gray-500">
          Follow causes and directly support the organizations behind them.
        </p>
      </header>

      <section className="px-4 pt-4">
        <h2 className="mb-3 text-xs font-bold tracking-wide text-gray-500">
          CAUSES I FOLLOW
        </h2>
        {!causasSeguidas && (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-400">
            <Loader2 size={16} className="animate-spin" />
            Loading...
          </div>
        )}
        <div className="flex flex-col gap-3">
          {(causasSeguidas || []).map((c) => (
            <div key={c.id} className="rounded-2xl bg-white p-3 shadow-card">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900">{c.nombre}</p>
                  <p className="text-xs text-brand-primary">{c.organizacion}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-brand-primary">
                  {c.progreso}%
                </span>
              </div>
              <p className="mt-1.5 text-xs text-gray-500">{c.descripcion}</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
                <div
                  className="h-1.5 rounded-full bg-brand-primary"
                  style={{ width: `${c.progreso}%` }}
                />
              </div>
              <button
                onClick={() => setCausaDonate(c.organizacion)}
                className="btn-primary mt-3 w-full"
              >
                <Heart size={15} fill="currentColor" />
                Donate to this cause
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pt-6 pb-6">
        <h2 className="mb-3 text-xs font-bold tracking-wide text-gray-500">
          FIND AN ORGANIZATION TO DONATE TO
        </h2>
        <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-card">
          <Search size={16} className="text-gray-400" />
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            type="text"
            placeholder="Enter an organization's name..."
            className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {organizaciones && organizaciones.length === 0 && (
            <p className="py-4 text-center text-xs text-gray-400">
              No organizations were found with that name.
            </p>
          )}
          {(organizaciones || []).map((o) => (
            <div
              key={o.id}
              className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-card"
            >
              <div>
                <p className="text-sm font-semibold text-gray-900">{o.nombre}</p>
                <p className="text-xs text-gray-500">{o.categoria}</p>
              </div>
              <button
                onClick={() => setCausaDonate(o.nombre)}
                className="btn-outline shrink-0 !px-3 !py-1.5 text-xs"
              >
                Donate
              </button>
            </div>
          ))}
        </div>
      </section>

      {causaDonate && (
        <ModalDonate nombre={causaDonate} onClose={() => setCausaDonate(null)} />
      )}
    </div>
  );
}
