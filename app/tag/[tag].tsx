
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View, useColorScheme } from 'react-native';

import { Post, PostCard } from '@/components/PostCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { getPostsByTag } from '@/services/api';

export default function TagDetailScreen() {
    const { tag } = useLocalSearchParams();
    const router = useRouter();
    const tagName = (tag as string) || '';
    const theme = useColorScheme() ?? 'light';
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [tagName]);

    const loadData = async () => {
        try {
            const data = await getPostsByTag(tagName);
            setPosts(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <ThemedView style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" />
            </ThemedView>
        );
    }

    return (
        <>
            <Stack.Screen
                options={{
                    title: `#${tagName}`,
                    headerTintColor: Colors[theme].tint,
                }}
            />

            <ThemedView style={styles.container}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                >
                    <ThemedText style={styles.resultCount}>
                        {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
                    </ThemedText>

                    <View style={styles.listContainer}>
                        {posts.map(post => (
                            <PostCard
                                key={post.id}
                                post={post}
                                onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
                            />
                        ))}
                        {posts.length === 0 && (
                            <ThemedText style={styles.emptyText}>No posts found with this tag.</ThemedText>
                        )}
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
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        padding: 16,
    },
    resultCount: {
        fontSize: 14,
        color: '#888',
        marginBottom: 16,
        fontWeight: '600',
    },
    listContainer: {
        gap: 0,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
        color: '#888',
    },
});
