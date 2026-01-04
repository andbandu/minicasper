
import { Image } from 'expo-image';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Post } from './PostCard';
import { ThemedText } from './themed-text';

type FeaturedPostProps = {
    post: Post;
    onPress: () => void;
};

const { width } = Dimensions.get('window');

export function FeaturedPost({ post, onPress }: FeaturedPostProps) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.95} style={styles.container}>
            <Image
                source={{ uri: post.imageUrl }}
                style={styles.image}
                contentFit="cover"
                transition={500}
            />
            <View style={styles.overlay}>
                <View style={styles.content}>
                    <View style={styles.tagBadge}>
                        <ThemedText style={styles.tagText}>{post.tags?.[0]?.toUpperCase() ?? 'FEATURED'}</ThemedText>
                    </View>
                    <ThemedText type="title" style={styles.title} numberOfLines={2}>{post.title}</ThemedText>
                    <View style={styles.metaRow}>
                        <ThemedText style={styles.metaText}>{post.date}</ThemedText>
                        <ThemedText style={styles.metaText}> • {post.readTime}</ThemedText>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: width - 32,
        height: 250,
        marginHorizontal: 16,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#f0f0f0',
        marginBottom: 8,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.3)', // Simple darkening for better text visibility
        justifyContent: 'flex-end',
        padding: 20,
    },
    content: {
        gap: 8,
    },
    tagBadge: {
        backgroundColor: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    tagText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#000',
        letterSpacing: 0.5,
    },
    title: {
        color: '#fff',
        fontSize: 24,
        lineHeight: 30,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    metaRow: {
        flexDirection: 'row',
    },
    metaText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        fontWeight: '600',
    },
});
