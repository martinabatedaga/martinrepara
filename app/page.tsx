import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedVideo from "@/components/FeaturedVideo";
import LatestVideos from "@/components/LatestVideos";
import About from "@/components/About";
import { getLatestVideos } from "@/services/youtube";
import type { YoutubeVideo } from "@/types/youtube";

export const revalidate = 3600;

async function safeGetLatestVideos(count: number): Promise<YoutubeVideo[]> {
  try {
    return await getLatestVideos(count);
  } catch (error) {
    // Si falla la API de YouTube (cuota, env vars, etc.) no queremos
    // que se caiga toda la home: mostramos la página sin esas secciones.
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const videos = await safeGetLatestVideos(7);
  const [featured, ...latest] = videos;

  return (
    <>
      <Hero />

      <Categories />

      {featured && <FeaturedVideo video={featured} />}

      <LatestVideos videos={latest} />

      <About />
    </>
  );
}
