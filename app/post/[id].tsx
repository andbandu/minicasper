
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, useColorScheme, useWindowDimensions, View } from 'react-native';
import RenderHTML from 'react-native-render-html';

import { Post } from '@/components/PostCard';
import { TagChip } from '@/components/TagChip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { fetchPosts } from '@/services/api';

export default function PostDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const theme = useColorScheme() ?? 'light';
    const { width } = useWindowDimensions();
    const [post, setPost] = useState<Post | undefined>(undefined);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        try {
            const posts = await fetchPosts();
            const found = posts.find(p => p.id === id);
            setPost(found);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const tagsStyles = {
        body: {
            color: Colors[theme].text,
            fontSize: 18,
            lineHeight: 28,
        },
        p: {
            marginBottom: 16,
            color: Colors[theme].text,
        },
        a: {
            color: Colors[theme].tint,
            textDecorationLine: 'none',
        },
        img: {
            borderRadius: 12,
            marginVertical: 10,
        },
        h1: { color: Colors[theme].text, marginTop: 20, marginBottom: 10, fontSize: 24, fontWeight: '700' },
        h2: { color: Colors[theme].text, marginTop: 20, marginBottom: 10, fontSize: 22, fontWeight: '600' },
        h3: { color: Colors[theme].text, marginTop: 20, marginBottom: 10, fontSize: 20, fontWeight: '600' },
        li: { color: Colors[theme].text, marginBottom: 4 },
        ul: { marginBottom: 16 },
        ol: { marginBottom: 16 },
    };

    if (loading) {
        return (
            <ThemedView style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" />
            </ThemedView>
        );
    }

    if (!post) {
        return (
            <ThemedView style={[styles.container, styles.center]}>
                <ThemedText>Post not found</ThemedText>
                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
                    <ThemedText style={{ color: Colors[theme].tint }}>Go Back</ThemedText>
                </TouchableOpacity>
            </ThemedView>
        );
    }

    // Determine content to show: prioritizing html if API returned it (not in my interface yet but implied), or content
    const htmlContent = post.content || '<p>No content</p>';

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: false,
                }}
            />

            <ThemedView style={styles.container}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    contentInsetAdjustmentBehavior="never"
                >

                    {/* Header Image */}
                    <View style={styles.imageContainer}>
                        <Image
                            source={{ uri: post.imageUrl }}
                            style={styles.image}
                            contentFit="cover"
                            transition={300}
                        />

                        {/* Back Button Overlay */}
                        <TouchableOpacity
                            style={[styles.backButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
                            onPress={() => router.back()}
                        >
                            <Ionicons name="arrow-back" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    {/* Content Body */}
                    <ThemedView style={styles.content}>
                        <View style={styles.tagsRow}>
                            {post.tags?.map((tag: string) => (
                                <TagChip
                                    key={tag}
                                    label={tag}
                                    isSelected
                                    onPress={() => router.push({ pathname: '/tag/[tag]', params: { tag } })}
                                />
                            ))}
                        </View>

                        <ThemedText type="title" style={styles.title}>{post.title}</ThemedText>

                        <View style={styles.metaContainer}>
                            <TouchableOpacity onPress={() => post.author?.id && router.push({ pathname: '/author/[id]', params: { id: post.author.id } })}>
                                <Image source={{ uri: post.author?.avatarUrl }} style={styles.avatar} />
                            </TouchableOpacity>
                            <View>
                                <TouchableOpacity onPress={() => post.author?.id && router.push({ pathname: '/author/[id]', params: { id: post.author.id } })}>
                                    <ThemedText style={styles.authorName}>{post.author?.name}</ThemedText>
                                </TouchableOpacity>
                                <ThemedText style={styles.authorRole}>{post.author?.role} • {post.date} • {post.readTime}</ThemedText>
                            </View>
                        </View>

                        <RenderHTML
                            contentWidth={width - 48} // Padding 24 * 2
                            source={{ html: htmlContent }}
                            tagsStyles={tagsStyles}
                            systemFonts={['System', 'Arial', 'sans-serif']} // Ensure better font consistency
                        />
                    </ThemedView>

                    <View style={{ height: 100 }} />
                </ScrollView>

                {/* Bottom Action Bar (Optional) */}
                <View style={[styles.actionBar, { borderTopColor: Colors[theme].icon + '30', backgroundColor: Colors[theme].background }]}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="heart-outline" size={24} color={Colors[theme].text} />
                        <ThemedText style={styles.actionText}>Like</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="share-outline" size={24} color={Colors[theme].text} />
                        <ThemedText style={styles.actionText}>Share</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Ionicons name="bookmark-outline" size={24} color={Colors[theme].text} />
                        <ThemedText style={styles.actionText}>Save</ThemedText>
                    </TouchableOpacity>
                </View>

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
        paddingBottom: 0,
    },
    imageContainer: {
        height: 350,
        width: '100%',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    backButton: {
        position: 'absolute',
        top: 50, // Safe area approximation
        left: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        padding: 24,
        marginTop: -20, // Overlap effect
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    tagsRow: {
        flexDirection: 'row',
        marginBottom: 16,
        flexWrap: 'wrap',
    },
    title: {
        fontSize: 28,
        marginBottom: 16,
        lineHeight: 34,
    },
    metaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        paddingBottom: 24,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#ccc',
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        marginRight: 12,
    },
    authorName: {
        fontWeight: '700',
        fontSize: 16,
    },
    authorRole: {
        fontSize: 13,
        color: '#888',
        marginTop: 2,
    },
    bodyText: {
        fontSize: 18,
        lineHeight: 28,
    },
    actionBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        borderTopWidth: StyleSheet.hairlineWidth,
        paddingBottom: 20, // Safe area
    },
    actionButton: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionText: {
        fontSize: 10,
        marginTop: 4,
    },
});
