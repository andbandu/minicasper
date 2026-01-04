import { Post, PostCard } from '@/components/PostCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { AUTHORS } from '@/constants/data'; // Keeping AUTHORS constant for static profile data for now, since API might not return bio/cover separate from posts
import { Colors } from '@/constants/theme';
import { getPostsByAuthor } from '@/services/api';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, useColorScheme, View } from 'react-native';

export default function AuthorDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const theme = useColorScheme() ?? 'light';

    const authorId = id as keyof typeof AUTHORS;
    const author = AUTHORS[authorId]; // Still using static author data as fallback or profile source if API doesn't provide user endpoint
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            const data = await getPostsByAuthor(id as string);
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
                <ActivityIndicator size="large" color={Colors[theme].tint} />
            </ThemedView>
        )
    }

    if (!author) {
        return (
            <ThemedView style={[styles.container, styles.center]}>
                <ThemedText>Author not found</ThemedText>
            </ThemedView>
        )
    }

    return (
        <>
            <Stack.Screen
                options={{
                    title: '',
                    headerTransparent: true,
                    headerTintColor: '#fff',
                }}
            />

            <ThemedView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    {/* Hero/Cover */}
                    <View style={styles.coverContainer}>
                        <Image
                            source={{ uri: author.coverUrl }}
                            style={styles.coverImage}
                            contentFit="cover"
                        />
                        <View style={styles.overlay} />

                        <View style={styles.profileHeader}>
                            <Image source={{ uri: author.avatarUrl }} style={styles.avatar} />
                            <ThemedText style={styles.name}>{author.name}</ThemedText>
                            <ThemedText style={styles.role}>{author.role}</ThemedText>
                        </View>
                    </View>

                    {/* Bio */}
                    <View style={styles.bioContainer}>
                        <ThemedText style={styles.bioTitle}>About</ThemedText>
                        <ThemedText style={styles.bioText}>{author.bio}</ThemedText>
                    </View>

                    {/* Posts */}
                    <View style={styles.postsSection}>
                        <ThemedText type="subtitle" style={styles.sectionTitle}>Published Posts ({posts.length})</ThemedText>
                        <View style={styles.listContainer}>
                            {posts.map(post => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
                                />
                            ))}
                        </View>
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
        paddingBottom: 40,
    },
    coverContainer: {
        height: 300,
        width: '100%',
        marginBottom: 20,
        justifyContent: 'flex-end',
        padding: 20,
    },
    coverImage: {
        ...StyleSheet.absoluteFillObject,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    profileHeader: {
        alignItems: 'center',
        gap: 8,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#fff',
        marginBottom: 8,
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
    },
    role: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
    },
    bioContainer: {
        paddingHorizontal: 20,
        marginBottom: 32,
    },
    bioTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    bioText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#666',
    },
    postsSection: {
        paddingHorizontal: 0,
    },
    sectionTitle: {
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    listContainer: {
        gap: 0,
    },
});
