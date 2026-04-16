import { useInfiniteQuery } from '@tanstack/react-query';

import type { ErrorResponse } from '@/shared/api/types';
import { normalizeApiError } from '@/shared/api/normalizeApiError';

import { getFeed } from '../api/getFeed';
import type { PostsResponse } from './types';

export const useFeed = () => {
  const feedQuery = useInfiniteQuery<PostsResponse, unknown>({
    queryKey: ['feed'],
    queryFn: ({ pageParam }) => getFeed(pageParam as string | null),
    initialPageParam: null,
    getNextPageParam: (lastPage) =>
      lastPage.data.hasMore ? lastPage.data.nextCursor : undefined,
  });

  const posts = feedQuery.data?.pages.flatMap((page) => page.data.posts) ?? [];
  const error: ErrorResponse | null = feedQuery.error
    ? normalizeApiError(feedQuery.error)
    : null;
  const isInitialLoading = feedQuery.isLoading;
  const isLoadingMore = feedQuery.isFetchingNextPage;
  const isRefreshing = feedQuery.isRefetching && !feedQuery.isFetchingNextPage;
  const isEmptyResult = !isInitialLoading && !error && posts.length === 0;

  const handleLoadMore = () => {
    if (
      feedQuery.isLoading ||
      feedQuery.isFetchingNextPage ||
      !feedQuery.hasNextPage
    ) {
      return;
    }

    void feedQuery.fetchNextPage();
  };

  const handleRefresh = () => {
    void feedQuery.refetch();
  };

  const handleReload = () => {
    void feedQuery.refetch();
  };

  return {
    posts,
    handleLoadMore,
    handleRefresh,
    isRefreshing,
    isInitialLoading,
    isLoadingMore,
    error,
    isEmptyResult,
    handleReload,
  };
};
