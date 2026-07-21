import type { YoutubeSearchItem, YoutubeVideo } from "@/types/youtube";

const YOUTUBE_API_URL = "https://www.googleapis.com/youtube/v3";

/**
 * Obtiene los videos publicados
 * del canal Martín Repara
 */
export async function getLatestVideos(
  maxResults = 6
): Promise<YoutubeVideo[]> {
  const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID;
  const API_KEY = process.env.YOUTUBE_API_KEY;

  // Las validaciones ahora se hacen acá adentro, no al nivel
  // del módulo. Así, si este archivo se importa antes de que
  // las env vars estén listas (build, otro componente, etc.),
  // no tira abajo toda la app.
  if (!CHANNEL_ID) {
    throw new Error("Falta configurar YOUTUBE_CHANNEL_ID");
  }

  if (!API_KEY) {
    throw new Error("Falta configurar YOUTUBE_API_KEY");
  }

  const url = new URL(`${YOUTUBE_API_URL}/search`);

  url.searchParams.append("key", API_KEY);
  url.searchParams.append("channelId", CHANNEL_ID);
  url.searchParams.append("part", "snippet");
  url.searchParams.append("order", "date");
  url.searchParams.append("maxResults", maxResults.toString());
  url.searchParams.append("type", "video");

  const response = await fetch(url.toString(), {
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error("Error obteniendo videos de YouTube");
  }

  const data = await response.json();

  return data.items.map(
    (item: YoutubeSearchItem): YoutubeVideo => ({
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.high.url,
      publishedAt: item.snippet.publishedAt,
      url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
    })
  );
}
