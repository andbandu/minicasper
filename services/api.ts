
import { Post } from '@/components/PostCard';

const API_URL = process.env.EXPO_PUBLIC_API_URL || '';
const API_KEY = process.env.EXPO_PUBLIC_API_KEY || '';

if (!API_URL || !API_KEY) {
    console.warn('Missing API configuration. Please check your .env file.');
}

// Simple in-memory cache
let postsCache: Post[] | null = null;

export async function fetchPosts(): Promise<Post[]> {
    if (postsCache) {
        return postsCache;
    }

    try {
        const response = await fetch(API_URL, {
            headers: {
                'x-api-key': API_KEY,
            },
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();

        // Map API response to our Post type
        // Assuming the API returns an array of objects that roughly match.
        // We might need to transform fields if the names don't match e.g. 'coverImage' vs 'imageUrl'.
        // Based on standard headless CMS, fields might vary. 
        // Since I cannot run the previous script effectively to see the output (interactive limitation),
        // I will add a safe mapping.

        const stripHtml = (html: string) => {
            if (!html) return '';
            return html.replace(/<[^>]*>?/gm, '').trim();
        };

        const mappedPosts: Post[] = data.map((item: any) => ({
            id: item.id?.toString() || Math.random().toString(),
            title: item.title || 'Untitled',
            excerpt: stripHtml(item.excerpt || item.description || item.content || item.body || '').substring(0, 100) + '...',
            content: item.content || item.body || '',
            imageUrl: item.image || item.feature_image || 'https://via.placeholder.com/400x200', // Fallback
            date: item.date ? new Date(item.date).toLocaleDateString() : 'Unknown Date',
            readTime: item.readTime || '5 min read',
            tags: item.tags || [],
            author: item.author ? {
                id: item.author.id || 'unknown',
                name: item.author.name || 'Unknown Author',
                role: item.author.role || 'Contributor',
                avatarUrl: item.author.avatar || item.author.image || 'https://via.placeholder.com/50',
                bio: item.author.bio || '',
                coverUrl: item.author.cover || '',
            } : undefined
        }));

        postsCache = mappedPosts;
        return mappedPosts;

    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

export async function getPostById(id: string): Promise<Post | undefined> {
    const posts = await fetchPosts();
    return posts.find(p => p.id === id);
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
    const posts = await fetchPosts();
    return posts.filter(p => p.tags?.some(t => t.toLowerCase() === tag.toLowerCase()));
}

export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
    const posts = await fetchPosts();
    return posts.filter(p => p.author?.id === authorId);
}
