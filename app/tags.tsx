
import { TagChip } from '@/components/TagChip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Stack, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, useColorScheme, View } from 'react-native';

const ALL_TAGS = [
    'Technology', 'Design', 'Lifestyle', 'Travel', 'Coding',
    'React Native', 'Expo', 'JavaScript', 'TypeScript', 'UI/UX',
    'Career', 'Productivity', 'News', 'Startups', 'Gadgets',
    'Mobile', 'Web', 'Backend', 'Frontend', 'Tutorials'
];

export default function TagsScreen() {
    const router = useRouter();
    const theme = useColorScheme() ?? 'light';

    return (
        <>
            <Stack.Screen options={{ title: 'All Tags', headerLargeTitle: true }} />
            <ThemedView style={styles.container}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    contentInsetAdjustmentBehavior="automatic"
                >
                    <ThemedText style={styles.description}>
                        Browse articles by topic. Select a tag to view all related posts.
                    </ThemedText>

                    <View style={styles.tagsWrapper}>
                        {ALL_TAGS.map(tag => (
                            <TagChip
                                key={tag}
                                label={tag}
                                onPress={() => router.push({ pathname: '/tag/[tag]', params: { tag } })}
                            />
                        ))}
                    </View>
                </ScrollView>
            </ThemedView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
    },
    description: {
        fontSize: 16,
        color: '#666',
        marginBottom: 24,
        lineHeight: 22,
    },
    tagsWrapper: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
});
