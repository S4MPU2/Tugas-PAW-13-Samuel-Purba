"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState(null);
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const [controller, setController] = useState(null);

  async function ringkas() {
    setMemuat(true);
    setGalat("");
    setHasil(null);
    const abortController = new AbortController();
    setController(abortController);
    try {
      const response = await fetch(`${API_URL}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: abortController.signal,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Permintaan gagal.");
      setHasil(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        setGalat(error.message || "Tidak dapat menghubungi layanan AI.");
      }
    } finally {
      setMemuat(false);
      setController(null);
    }
  }

  return (
    <main style={{ maxWidth: 760, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Ringkas Deskripsi Destinasi</h1>
      <p>Gunakan AI untuk merangkum informasi wisata Lampung dan menyarankan kategorinya.</p>
      <label htmlFor="teks">Deskripsi destinasi</label>
      <textarea
        id="teks"
        rows={8}
        value={teks}
        onChange={(event) => setTeks(event.target.value)}
        placeholder="Tulis minimal 50 karakter tentang destinasi wisata..."
        style={{ display: "block", width: "100%", margin: "0.5rem 0 1rem" }}
      />
      <button type="button" disabled={memuat || teks.trim().length < 50} onClick={ringkas}>
        {memuat ? "Memproses..." : "Ringkas dengan AI"}
      </button>
      {memuat && (
        <div>
          <p role="status">AI sedang memproses. Biasanya membutuhkan beberapa detik.</p>
          <button type="button" onClick={() => controller?.abort()}>Batal</button>
        </div>
      )}
      {galat && <p role="alert">Gagal: {galat}</p>}
      {hasil && (
        <section aria-label="Hasil AI" style={{ marginTop: "1rem" }}>
          <p><strong>✨ Dibuat AI - hasil dapat diedit</strong></p>
          <label htmlFor="hasil">Ringkasan</label>
          <textarea
            id="hasil"
            rows={6}
            value={hasil.poin.map((poin) => `• ${poin}`).join("\n")}
            onChange={(event) => setHasil({ ...hasil, poin: event.target.value.split("\n") })}
            style={{ display: "block", width: "100%" }}
          />
          <label htmlFor="kategori">Saran kategori</label>
          <input
            id="kategori"
            value={hasil.kategori}
            onChange={(event) => setHasil({ ...hasil, kategori: event.target.value })}
            style={{ display: "block", width: "100%" }}
          />
        </section>
      )}
    </main>
  );
}
