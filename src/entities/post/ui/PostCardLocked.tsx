import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import SubsctractIcon from '@/shared/ui/icons/substract';

import type { Post } from '../model/types';

type Props = {
  coverUrl: Post['coverUrl'];
};

export function PostCardLocked({ coverUrl }: Props) {
  return (
    <View style={styles.lockedContent}>
      <View style={styles.lockedMedia}>
        <Image source={{ uri: coverUrl }} style={styles.cover} resizeMode="cover" blurRadius={40} />
        <View style={styles.lockedBackdrop} />
        <View style={styles.lockedOverlay}>
          <View style={styles.subsctractIcon}>
            <SubsctractIcon width={20} height={20} color="#FFFFFF" />
          </View>
          <View style={styles.lockedBadge}>
            <Text style={styles.lockedBadgeText}>Контент скрыт пользователем</Text>
          </View>

          <Pressable
            style={({ pressed, hovered }) => [
              styles.button,
              hovered && !pressed && styles.buttonHovered,
              pressed && styles.buttonPressed,
            ]}>
            <Text style={styles.buttonText}>Отправить донат</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.lockedTextSkeleton}>
        <LinearGradient
          colors={['rgba(238, 239, 241, 0.8)', 'rgba(238, 239, 241, 0.8)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.skeletonBlock, styles.skeletonTitle]}
        />
        <LinearGradient
          colors={['rgba(238, 239, 241, 0.8)', 'rgba(238, 239, 241, 0.8)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.skeletonBlock, styles.skeletonLineLong]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  lockedContent: {
    paddingTop: 0,
    paddingBottom: 12,
    backgroundColor: colors.surface,
  },
  lockedMedia: {
    position: 'relative',
    overflow: 'hidden',
  },
  cover: {
    width: '100%',
    height: 393,
    backgroundColor: '#E5E7EB',
  },
  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#00000080',
  },
  lockedTextSkeleton: {
    gap: 8,
    paddingTop: 16,
    paddingBottom: 12,
  },
  skeletonBlock: {
    borderRadius: 22,
  },
  skeletonTitle: {
    width: '45%',
    height: 26,
  },
  skeletonLineLong: {
    width: '100%',
    height: 40,
  },
  subsctractIcon: {
    backgroundColor: colors.button,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 11,
  },
  lockedBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  lockedBadgeText: {
    color: colors.surface,
    fontWeight: '600',
    fontSize: 15,
    lineHeight: 20,
    fontFamily: 'Manrope',
  },
  button: {
    backgroundColor: colors.button,
    borderRadius: 14,
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  buttonPressed: {
    backgroundColor: '#3A0D7B',
  },
  buttonHovered: {
    backgroundColor: '#4E11A4',
  },
  buttonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '700',
  },
});
