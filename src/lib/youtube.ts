import site from '../data/site.json';

export interface Video { id: string; title: string; published: Date; url: string; thumb: string }

let cache: Promise<Video[]> | undefined;

/**
 * Reads the channel's public RSS feed at build time. No API key needed and
 * no YouTube player is loaded on the page — only thumbnails and links.
 * Returns [] if the channel has no public videos or the feed is unreachable.
 */
export function getVideos(limit = 3): Promise<Video[]> {
  cache ??= (async () => {
    try {
      const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtube.channelId}`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return [];
      const xml = await res.text();
      const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
      return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
        const id = e.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] ?? '';
        return {
          id,
          title: decode(e.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
          published: new Date(e.match(/<published>(.*?)<\/published>/)?.[1] ?? 0),
          url: `https://www.youtube.com/watch?v=${id}`,
          thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        };
      }).filter((v) => v.id);
    } catch {
      return [];
    }
  })();
  return cache.then((v) => v.slice(0, limit));
}
