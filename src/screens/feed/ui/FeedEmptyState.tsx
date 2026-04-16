import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ErrorResponse } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';

type Props = {
  error: ErrorResponse | null;
  isEmptyResult: boolean;
  onReload: () => void;
};

export function FeedEmptyState({ error, isEmptyResult, onReload }: Props) {
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.description}>Не удалось загрузить публикации</Text>
        <Pressable
          style={({ pressed }) => [styles.retryButton, pressed && styles.retryButtonPressed]}
          onPress={onReload}>
          <Text style={styles.retryButtonText}>Повторить</Text>
        </Pressable>
      </View>
    );
  }

  if (isEmptyResult) {
    return (
      <View style={styles.container}>
        <Text style={styles.description}>По вашему запросу ничего не найдено</Text>
        <Pressable
          style={({ pressed }) => [styles.retryButton, pressed && styles.retryButtonPressed]}
          onPress={onReload}>
          <Text style={styles.retryButtonText}>На главную</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.description}>Загрузка публикаций...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 12,
  },
  description: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '700',
    fontFamily: 'Manrope',
    color: colors.text,
  },
  retryButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.text,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  retryButtonPressed: {
    opacity: 0.85,
  },
  retryButtonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '700',
  },
});
