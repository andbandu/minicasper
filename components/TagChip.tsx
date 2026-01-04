
import { Colors } from '@/constants/theme';
import { StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import { ThemedText } from './themed-text';

export type TagChipProps = {
  label: string;
  onPress?: () => void;
  isSelected?: boolean;
};

export function TagChip({ label, onPress, isSelected }: TagChipProps) {
  const theme = useColorScheme() ?? 'light';
  const backgroundColor = isSelected
    ? Colors[theme].tint
    : theme === 'light' ? '#E5E5E5' : '#2C2C2E';
  const textColor = isSelected
    ? (theme === 'dark' ? '#000000' : '#FFFFFF')
    : Colors[theme].text;

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor }]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <ThemedText style={[styles.text, { color: textColor }]} type="defaultSemiBold">
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  text: {
    fontSize: 12,
  },
});
