import { observer } from 'mobx-react-lite';
import { useMemo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

import { PostCardStore } from '../model/PostCardStore';
import type { Post } from '../model/types';
import { PostCardActions } from './PostCardActions';
import { PostCardHeader } from './PostCardHeader';
import { PostCardLocked } from './PostCardLocked';
import { PostCardPreview } from './PostCardPreview';

type Props = {
  post: Post;
};

const PostCard = observer(({ post }: Props) => {
  const store = useMemo(() => new PostCardStore(post), [post.id]);
  const isAvailable = post.tier === 'free';

  return (
    <View style={styles.card}>
      <PostCardHeader author={post.author} />

      {isAvailable ? (
        <>
          <Image source={{ uri: post.coverUrl }} style={styles.cover} resizeMode="cover" />

          <View style={styles.content}>
            <Text style={styles.title}>{post.title}</Text>
            <PostCardPreview
              text={post.preview}
              isExpanded={store.isExpanded}
              onExpand={store.expand}
            />
            <PostCardActions
              isLiked={store.isLiked}
              likesCount={store.likesCount}
              commentsCount={post.commentsCount}
              onLikePress={store.toggleLike}
            />
          </View>
        </>
      ) : (
        <PostCardLocked coverUrl={post.coverUrl} />
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  cover: {
    width: '100%',
    height: 393,
    backgroundColor: '#E5E7EB',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '700',
    fontFamily: 'Manrope',
  },
});

export default PostCard;
