import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

import type { Post } from '../model/types';

type Props = {
  author: Post['author'];
};

export function PostCardHeader({ author }: Props) {
  return (
    <View style={styles.header}>
      <Image source={{ uri: author.avatarUrl }} style={styles.avatar} />
      <View style={styles.authorBlock}>
        <Text style={styles.displayName} numberOfLines={1}>
          {author.displayName}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 9999,
  },
  authorBlock: {
    flex: 1,
  },
  displayName: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    fontFamily: 'Manrope',
    color: colors.text,
  },
});
