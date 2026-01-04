
import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, View, useColorScheme } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export type Post = {
    id: string;
    title: string;
    excerpt: string;
    imageUrl: string;
    date: string;
    readTime: string;
    tags?: string[];
    content?: string;
    author?: {
        id: string;
        name: string;
        role: string;
        avatarUrl: string;
        bio?: string;
        coverUrl?: string;
    };
};

type PostCardProps = {
    post: Post;
    onPress: () => void;
};

export function PostCard({ post, onPress }: PostCardProps) {
    const theme = useColorScheme() ?? 'light';

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.touchable}>
            <ThemedView style={styles.container}>
                <Image
                    source={{ uri: post.imageUrl }}
                    style={styles.image}
                    contentFit="cover"
                    transition={200}
                />
                <View style={styles.content}>
                    <View style={styles.metaRow}>
                        <ThemedText style={styles.metaText}>{post.tags?.[0] ? post.tags[0].toUpperCase() : 'BLOG'}</ThemedText>
                        <ThemedText style={styles.metaText}> • {post.readTime}</ThemedText>
                    </View>

                    <ThemedText type="subtitle" style={styles.title} numberOfLines={2}>{post.title}</ThemedText>
                    <ThemedText style={styles.excerpt} numberOfLines={2}>{post.excerpt}</ThemedText>

                    <ThemedText style={styles.date}>{post.date}</ThemedText>
                </View>
            </ThemedView>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    touchable: {
        marginBottom: 16,
        paddingHorizontal: 16,
    },
    container: {
        flexDirection: 'row',
        borderRadius: 16,
        overflow: 'hidden',
        height: 120,
    },
    image: {
        width: 100,
        height: '100%',
        borderRadius: 12,
    },
    content: {
        flex: 1,
        paddingLeft: 12,
        paddingVertical: 4,
        justifyContent: 'space-between',
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    metaText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#888',
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 4,
    },
    excerpt: {
        fontSize: 13,
        lineHeight: 18,
        color: '#666',
        flex: 1,
    },
    date: {
        fontSize: 11,
        color: '#999',
        marginTop: 4,
    },
});
