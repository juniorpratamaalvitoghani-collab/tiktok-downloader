import { NextRequest, NextResponse } from "next/server";

const TIKTOK_URL_REGEX = /^https?:\/\/(www\.|vm\.|vt\.)?tiktok\.com\/.*$/i;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { success: false, error: "URL TikTok wajib diisi." },
        { status: 400 }
      );
    }

    const cleanUrl = url.trim();

    if (!TIKTOK_URL_REGEX.test(cleanUrl)) {
      return NextResponse.json(
        {
          success: false,
          error: "Format URL TikTok tidak valid. Gunakan link postingan TikTok yang benar.",
        },
        { status: 400 }
      );
    }

    const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(cleanUrl)}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
      signal: controller.signal,
      cache: "no-store",
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Server TikTok merespons dengan status: ${response.status}`);
    }

    const data = await response.json();

    if (data.code !== 0 || !data.data) {
      return NextResponse.json(
        {
          success: false,
          error: data.msg || "Gagal mengambil data video. Pastikan akun tidak diprivat.",
        },
        { status: 422 }
      );
    }

    const videoData = data.data;

    return NextResponse.json({
      success: true,
      data: {
        id: videoData.id,
        title: videoData.title || "Video TikTok",
        cover: videoData.cover,
        author: {
          nickname: videoData.author?.nickname || "Pengguna TikTok",
          avatar: videoData.author?.avatar,
          username: videoData.author?.unique_id,
        },
        download: {
          noWatermark: videoData.play,
          watermark: videoData.wmplay,
          music: videoData.music,
        },
        stats: {
          views: videoData.play_count,
          likes: videoData.digg_count,
          shares: videoData.share_count,
        },
      },
    });
  } catch (error: any) {
    if (error.name === "AbortError") {
      return NextResponse.json(
        { success: false, error: "Permintaan waktu habis (timeout). Coba lagi." },
        { status: 504 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Terjadi kesalahan pada server saat memproses video.",
      },
      { status: 500 }
    );
  }
}