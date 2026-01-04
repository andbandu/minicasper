
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';

type SectionHeaderProps = {
    title: string;
    onSeeAllPress?: () => void;
    seeAllText?: string;
};

export function SectionHeader({ title, onSeeAllPress, seeAllText = 'See all' }: SectionHeaderProps) {
    const colorScheme = useColorScheme();
    const tintColor = Colors[colorScheme ?? 'light'].tint;

    return (
        <View style={styles.container}>
            <ThemedText type="subtitle" style={styles.title}>{title}</ThemedText>
            {onSeeAllPress && (
                <TouchableOpacity onPress={onSeeAllPress}>
                    <ThemedText style={[styles.seeAll, { color: tintColor }]}>{seeAllText}</ThemedText>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        marginTop: 24,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
    },
    seeAll: {
        fontSize: 14,
        fontWeight: '600',
    },
});
