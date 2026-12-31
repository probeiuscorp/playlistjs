import assert from 'assert/strict';
import { fetchYouTubeTitle, getYouTubeOEmbedUrl } from './youtubeMetadata';

describe('youtubeMetadata', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('builds the YouTube oEmbed URL for a video ID', () => {
    assert.equal(
      getYouTubeOEmbedUrl('dQw4w9WgXcQ'),
      'https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DdQw4w9WgXcQ&format=json',
    );
  });

  it('extracts the video title from a valid oEmbed response', async () => {
    globalThis.fetch = (async () => ({
      ok: true,
      json: async () => ({ title: 'Sample Video Title' }),
    })) as unknown as typeof fetch;

    const title = await fetchYouTubeTitle(getYouTubeOEmbedUrl('dQw4w9WgXcQ'));
    assert.equal(title, 'Sample Video Title');
  });

  it('returns undefined when the oEmbed request fails', async () => {
    globalThis.fetch = (async () => ({
      ok: false,
      json: async () => ({ title: 'Ignored' }),
    })) as unknown as typeof fetch;

    const title = await fetchYouTubeTitle(getYouTubeOEmbedUrl('missing'));
    assert.equal(title, undefined);
  });

  it('returns undefined when the response payload lacks a string title', async () => {
    globalThis.fetch = (async () => ({
      ok: true,
      json: async () => ({ author_name: 'No Title' }),
    })) as unknown as typeof fetch;

    const title = await fetchYouTubeTitle(getYouTubeOEmbedUrl('notitle'));
    assert.equal(title, undefined);
  });
});
