export function getYouTubeOEmbedUrl(video: string) {
  return `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${video}`)}&format=json`;
}

export async function fetchYouTubeTitle(url: string): Promise<string | undefined> {
  const res = await fetch(url);
  if (!res.ok) {
    return undefined;
  }
  const data: unknown = await res.json();
  if (data && typeof data === 'object' && 'title' in data && typeof data.title === 'string') {
    return data.title;
  }
  return undefined;
}
