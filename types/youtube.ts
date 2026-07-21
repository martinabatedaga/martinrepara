export interface YoutubeThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface YoutubeThumbnails {
  default: YoutubeThumbnail;
  medium: YoutubeThumbnail;
  high: YoutubeThumbnail;
}

export interface YoutubeVideoSnippet {
  title: string;
  description: string;
  publishedAt: string;
  thumbnails: YoutubeThumbnails;
  channelTitle: string;
}

export interface YoutubeVideoId {
  videoId: string;
}

export interface YoutubeSearchItem {
  id: YoutubeVideoId;
  snippet: YoutubeVideoSnippet;
}

export interface YoutubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  url: string;
}
