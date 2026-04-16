import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import CommentIcon from '@/shared/ui/icons/comment';
import HeartIcon from '@/shared/ui/icons/heart';

type Props = {
  isLiked: boolean;
  likesCount: number;
  commentsCount: number;
  onLikePress: () => void;
};

export function PostCardActions({ isLiked, likesCount, commentsCount, onLikePress }: Props) {
  return (
    <View style={styles.footer}>
      <Pressable
        style={({ pressed, hovered }) => [
          styles.actionButton,
          isLiked && styles.actionButtonActive,
          hovered && !pressed && !isLiked && styles.actionButtonHovered,
          hovered && !pressed && isLiked && styles.actionButtonActiveHovered,
          pressed && !isLiked && styles.actionButtonPressed,
          pressed && isLiked && styles.actionButtonActivePressed,
        ]}
        onPress={onLikePress}>
        <HeartIcon
          width={17}
          height={15}
          color={isLiked ? '#FFFFFF' : '#57626F'}
          style={styles.actionIcon}
        />
        <Text style={[styles.actionText, isLiked && styles.actionTextActive]}>{likesCount}</Text>
      </Pressable>

      <Pressable
        style={({ pressed, hovered }) => [
          styles.actionButton,
          hovered && !pressed && styles.actionButtonHovered,
          pressed && styles.actionButtonPressed,
        ]}>
        <CommentIcon width={15} height={14} color="#57626F" style={styles.actionIcon} />
        <Text style={styles.actionText}>{commentsCount}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
    paddingTop: 8,
  },
  actionButton: {
    borderRadius: 999,
    minWidth: 63,
    height: 36,
    paddingHorizontal: 8,
    backgroundColor: '#EFF2F7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonActive: {
    backgroundColor: '#FF2D7A',
  },
  actionButtonActiveHovered: {
    backgroundColor: '#EA276B',
  },
  actionButtonActivePressed: {
    backgroundColor: '#DE2465',
  },
  actionButtonPressed: {
    backgroundColor: '#D4D4D4',
  },
  actionButtonHovered: {
    backgroundColor: '#DDD',
  },
  actionIcon: {
    marginRight: 4,
  },
  actionText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    fontFamily: 'Manrope',
    color: '#57626F',
  },
  actionTextActive: {
    color: '#FFFFFF',
  },
});
