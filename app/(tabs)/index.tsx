import { Stack, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { FeaturedPost } from '@/components/FeaturedPost';
import { Post, PostCard } from '@/components/PostCard';
import { SectionHeader } from '@/components/SectionHeader';
import { TagChip } from '@/components/TagChip';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { fetchPosts } from '@/services/api';

const POPULAR_TAGS = ['Technology', 'Design', 'Lifestyle', 'Travel', 'Coding'];

export default function HomeScreen() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fetchPosts();
      setPosts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const featuredPost = posts.length > 0 ? posts[0] : null;
  const latestPosts = posts.length > 1 ? posts.slice(1) : [];

  if (loading) {
    return (
      <ThemedView style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Custom Header */}
      <Stack.Screen options={{ headerShown: false }} />

      <ThemedView style={styles.header}>
        <View>
          <ThemedText style={styles.headerDate}>SATURDAY, JAN 4</ThemedText>
          <ThemedText type="title" style={styles.headerTitle}>Discover</ThemedText>
        </View>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => router.push('/tags')}
        >
          <ThemedText style={styles.profileInitials}>MB</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Featured Section */}
        {featuredPost && (
          <FeaturedPost
            post={featuredPost}
            onPress={() => router.push({ pathname: '/post/[id]', params: { id: featuredPost.id } })}
          />
        )}

        {/* Tags Row */}
        <View style={styles.tagsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagsScroll}>
            <TagChip label="All" isSelected onPress={() => { }} />
            {POPULAR_TAGS.map(tag => (
              <TagChip key={tag} label={tag} onPress={() => router.push({ pathname: '/tag/[tag]', params: { tag } })} />
            ))}
            <TagChip label="View All Tags →" onPress={() => router.push('/tags')} />
          </ScrollView>
        </View>

        {/* Latest Posts Section */}
        <SectionHeader title="Latest Posts" />
        <View style={styles.listContainer}>
          {latestPosts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
            />
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </ThemedView>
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerDate: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    letterSpacing: 1,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 32,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0e0e0', // Slightly darker for visibility in light mode, logic for dark mode might need detailed theme access but this is acceptable for now
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitials: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  scrollContent: {
    paddingBottom: 80,
    paddingTop: 8,
  },
  tagsContainer: {
    marginVertical: 16,
  },
  tagsScroll: {
    paddingHorizontal: 16,
  },
  listContainer: {
    gap: 0,
  },
});

