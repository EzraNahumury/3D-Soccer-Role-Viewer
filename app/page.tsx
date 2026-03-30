"use client";

import { useState } from "react";
import { FieldViewer } from "./components/field-viewer";

const tips = [
  "Klik marker pemain untuk memilih role.",
  "Klik beberapa marker untuk multi-select.",
  "Klik area kosong untuk menghapus semua pilihan.",
];

export default function Home() {
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#1d4b2b_0%,_#0c2d1c_28%,_#07111f_70%)] text-slate-100">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-6 py-8 lg:flex-row">
        <div className="flex min-h-[60vh] flex-1 overflow-hidden rounded-[28px] border border-white/10 bg-[#07111f] shadow-2xl shadow-black/30">
          <FieldViewer onSelectionChange={setSelectedRoles} />
        </div>

        <aside className="flex w-full max-w-xl flex-col justify-between rounded-[28px] border border-white/10 bg-white/8 p-6 shadow-xl shadow-black/20 backdrop-blur-md lg:min-h-[60vh]">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300/80">
                3D Test Viewer
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white">
                Lapangan sepak bola dengan warna layout taktik
              </h1>
              <p className="max-w-lg text-base leading-7 text-slate-300">
                Viewer sekarang dirender penuh oleh `three.js` lokal di React,
                jadi lebih stabil. Warna objek dibuat otomatis agar mendekati
                layout lapangan pada desain aslinya.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-400">Path model</p>
                <p className="mt-2 break-all font-mono text-sm text-emerald-200">
                  /untitled.gltf
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-400">Mode warna</p>
                <p className="mt-2 font-medium text-emerald-300">
                  Auto coloring aktif
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <h2 className="text-lg font-medium text-white">Kontrol</h2>
              <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
                {tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <h2 className="text-lg font-medium text-white">Pemilihan role</h2>
              <div className="mt-4 rounded-2xl border border-white/8 bg-black/20 p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-slate-200">
                    Role terpilih
                  </p>
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                    {selectedRoles.length} dipilih
                  </span>
                </div>

                <div className="mt-4 flex min-h-16 flex-wrap gap-3">
                  {selectedRoles.length > 0 ? (
                    selectedRoles.map((role) => (
                      <span
                        key={role}
                        className="inline-flex items-center rounded-xl border border-amber-300/20 bg-[linear-gradient(180deg,_#fde68a_0%,_#f59e0b_100%)] px-4 py-2 text-sm font-bold tracking-wide text-slate-950 shadow-[0_10px_24px_rgba(245,158,11,0.18)]"
                      >
                        {role}
                      </span>
                    ))
                  ) : (
                    <div className="rounded-xl border border-dashed border-white/10 bg-white/4 px-4 py-3 text-sm leading-6 text-slate-400">
                      Belum ada role dipilih. Klik marker seperti `GK`, `CM`,
                      atau `ST` pada lapangan.
                    </div>
                  )}
                </div>

                {selectedRoles.length > 0 ? (
                  <p className="mt-4 text-xs leading-5 text-slate-400">
                    Klik marker yang sama untuk membatalkan pilihan, atau klik
                    area kosong untuk reset semua role.
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-400">
            Kalau warnanya masih belum sama persis, saya bisa lanjut mapping per
            pemain dan per label.
          </p>
        </aside>
      </section>
    </main>
  );
}
