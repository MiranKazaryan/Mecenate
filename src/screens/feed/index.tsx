import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PostCard } from '@/entities/post';
import { colors } from '@/shared/theme/colors';

import { useFeed } from './model/useFeed';
import { FeedEmptyState } from './ui/FeedEmptyState';

export function FeedScreen() {
  const { 
    posts, 
    handleLoadMore, 
    handleRefresh, 
    isRefreshing, 
    isLoadingMore,
    error, 
    isEmptyResult, 
    handleReload 
  } = useFeed();

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={posts}
        keyExtractor={(post) => post.id}
        renderItem={({ item }) => <PostCard post={item} />}
        contentContainerStyle={styles.contentContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        onRefresh={handleRefresh}
        refreshing={isRefreshing}
        ListEmptyComponent={
          <FeedEmptyState error={error} isEmptyResult={isEmptyResult} onReload={handleReload} />
        }
        ListFooterComponent={isLoadingMore ? <ActivityIndicator style={styles.footerLoader} /> : null}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    paddingHorizontal: 0,
    paddingTop: 16,
    paddingBottom: 0,
    flexGrow: 1,
  },
  separator: {
    height: 16,
  },
  footerLoader: {
    paddingVertical: 16,
  },
});
