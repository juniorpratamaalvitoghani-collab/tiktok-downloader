"use client";

import React, { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gagal mengambil data video.");
      }

      setResult(data.data);
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (fileUrl: string, filename: string) => {
    try {
      const res = await fetch(fileUrl);
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      window.open(fileUrl, "_blank");
    }
  };

  return (
    // Latar Belakang Gradien Gelap (Dark Navy ke Deep Purple) & Posisi Tengah Vertikal/Horizontal
    <main className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white flex items-center justify-center p-4">
      
      {/* Downloader Card dengan Efek Glassmorphism */}
      <div className="w-full max-w-[600px] bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Download Video TikTok Gratis
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Download Video gratis tanpa watermark dalam MP4 & MP3 
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Tempel link TikTok di sini..."
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-400 text-sm outline-none focus:border-cyan-400 transition"
          />
          <button
            type="submit"
            disabled={loading || !url}
            /* Tombol Primary dengan Gradien Khas TikTok (#fe2c55 ke #25f4ee) */
            className="bg-gradient-to-r from-[#fe2c55] to-[#25f4ee] text-white font-bold px-6 py-3 rounded-lg text-sm transition hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="animate-pulse">Proses...</span>
            ) : (
              <span>Download</span>
            )}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs text-center rounded-lg">
            ⚠️ {error}
          </div>
        )}

        {/* Layout Hasil: Sembunyi secara otomatis & baru muncul jika result ada */}
        {result && (
          <div className="pt-2 border-t border-white/10">
            {/* Horizontal Layout: Preview Kiri, Detail & Tombol Kanan */}
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
              
              {/* Preview Video di Sisi Kiri */}
              {result.cover && (
                <img
                  src={result.cover}
                  alt="Preview"
                  className="w-24 h-32 object-cover rounded-lg border border-white/10 flex-shrink-0"
                />
              )}

              {/* Detail & Tombol Unduh di Sisi Kanan */}
              <div className="flex-1 w-full space-y-3">
                {result.author && (
                  <div>
                    <p className="font-semibold text-sm line-clamp-1">{result.author.nickname}</p>
                    <p className="text-xs text-slate-400">@{result.author.username}</p>
                  </div>
                )}

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {result.title}
                </p>

                {/* Tombol Unduh MP4 & MP3 Horizontal/Vertikal Responsif */}
                <div className="flex flex-col gap-2 pt-1">
                  {result.download?.noWatermark && (
                    <button
                      onClick={() =>
                        handleDownload(
                          result.download.noWatermark,
                          `tiktok-video-${result.id || "no-watermark"}.mp4`
                        )
                      }
                      className="w-full py-2 px-3 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold rounded-lg transition text-center"
                    >
                      📹 Unduh MP4 (No Watermark)
                    </button>
                  )}

                  {result.download?.music && (
                    <button
                      onClick={() =>
                        handleDownload(
                          result.download.music,
                          `tiktok-audio-${result.id || "music"}.mp3`
                        )
                      }
                      className="w-full py-2 px-3 bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 text-xs font-semibold rounded-lg transition text-center"
                    >
                      🎵 Unduh Audio MP3
                    </button>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </main>
  );
}