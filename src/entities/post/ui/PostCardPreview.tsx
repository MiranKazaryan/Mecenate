import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { colors } from '@/shared/theme/colors';

type Props = {
  text: string;
  isExpanded: boolean;
  onExpand: () => void;
};

const PREVIEW_LIMIT = 85;
const MOBILE_BREAKPOINT = 768;

export function PostCardPreview({ text, isExpanded, onExpand }: Props) {
  const { width } = useWindowDimensions();
  const shouldShowMore = width < MOBILE_BREAKPOINT && text.length > PREVIEW_LIMIT;
  const previewText =
    isExpanded || !shouldShowMore ? text : `${text.slice(0, PREVIEW_LIMIT).trim()}...`;

  return (
    <View style={styles.previewWrapper}>
      <Text style={styles.preview}>{previewText}</Text>

      {shouldShowMore && !isExpanded && (
        <Pressable style={styles.inlineMoreWrapper} onPress={onExpand}>
          <LinearGradient
            colors={['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.8)', '#FFFFFF']}
            locations={[0, 0.5, 1]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.inlineGradient}
          />
          <Text style={styles.inlineButtonText}>Показать еще</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  preview: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '500',
    fontFamily: 'Manrope',
    color: colors.text,
  },
  previewWrapper: {
    position: 'relative',
    justifyContent: 'flex-end',
  },
  inlineMoreWrapper: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 56,
    backgroundColor: 'transparent',
  },
  inlineGradient: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 72,
  },
  inlineButtonText: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '500',
    fontFamily: 'Manrope',
    color: '#6115CD',
    backgroundColor: '#FFFFFF',
  },
});
