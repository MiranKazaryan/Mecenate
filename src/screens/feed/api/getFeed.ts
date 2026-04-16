import type { PostsResponse } from '../model/types';

const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL;
const token = process.env.EXPO_PUBLIC_BEARER_TOKEN;

if (!baseURL) {
  throw new Error('EXPO_PUBLIC_API_BASE_URL is not set');
}

if (!token) {
  throw new Error('EXPO_PUBLIC_BEARER_TOKEN is not set');
}

export const getFeed = async (cursor?: string | null): Promise<PostsResponse> => {
  const url = new URL(`${baseURL.replace(/\/$/, '')}/posts`);

  if (cursor) {
    url.searchParams.set('cursor', cursor);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const payload = await response.json();

  if (!response.ok) {
    throw payload;
  }

  return payload as PostsResponse;
};
