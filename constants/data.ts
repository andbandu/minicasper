
import { Post } from "@/components/PostCard";

export const AUTHORS = {
    'alex-chen': {
        id: 'alex-chen',
        name: 'Alex Chen',
        role: 'AI Researcher',
        avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
        bio: 'Alex is a leading researcher in the field of Artificial Intelligence, focusing on mobile optimization and on-device machine learning.',
        coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
    },
    'sarah-jones': {
        id: 'sarah-jones',
        name: 'Sarah Jones',
        role: 'Senior Developer',
        avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
        bio: 'Sarah is a React Native expert with over 8 years of experience building scalable mobile applications.',
        coverUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop',
    }
};

export const POSTS: Post[] = [
    {
        id: '1',
        title: 'The Future of AI in Mobile Development',
        excerpt: 'Discover how artificial intelligence is reshaping the way we build and interact with mobile applications in 2025.',
        content: `
      Artificial Intelligence is rapidly transforming the mobile landscape. From predictive text to personalized recommendations, AI is becoming deeply embedded in our daily digital interactions.

      In this article, we'll explore:
      1. On-device machine learning
      2. Generative AI for content creation
      3. Intelligent UI adaptive systems

      The integration of LLMs directly into mobile operating systems marks a significant shift. Developers now have access to powerful tools that were previously only available via cloud APIs. This reduces latency and improves privacy.

      As we look ahead to 2026 and beyond, we can expect even more sophisticated applications of AI, particularly in the realm of augmented reality and real-time translation.
    `,
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop',
        date: 'Jan 4, 2025',
        readTime: '5 min read',
        tags: ['AI', 'Mobile', 'Future'],
        author: AUTHORS['alex-chen'], // Updated to use object reference or just ID in real app, but for UI simplicity keeping object or name
        // For this demo structure, we'll denormalize slightly or use helpers
    },
    {
        id: '2',
        title: 'Mastering React Native Animations',
        excerpt: 'A comprehensive guide to creating smooth, 60fps animations using Reanimated 3.',
        content: `
      Animations are the heart and soul of a great mobile experience. In this guide, we dive deep into Reanimated 3.
      
      ...Content...
    `,
        imageUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1740&auto=format&fit=crop',
        date: 'Jan 3, 2025',
        readTime: '8 min read',
        tags: ['React Native', 'Dev'],
        author: AUTHORS['sarah-jones'],
    },
    {
        id: '3',
        title: '10 Tips for Minimalist UI Design',
        excerpt: 'Less is more. Learn how to declutter your interfaces and improve user experience.',
        content: `
      Minimalism isn't just about using less; it's about using the right amount.
      
      ...Content...
    `,
        imageUrl: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=1740&auto=format&fit=crop',
        date: 'Jan 2, 2025',
        readTime: '4 min read',
        tags: ['Design', 'UX'],
        author: AUTHORS['alex-chen'],
    },
    {
        id: '4',
        title: 'Why TypeScript is Essential',
        excerpt: 'Explore the benefits of static typing in modern web and mobile development workflows.',
        content: `
      TypeScript has become the industry standard for a reason.
      
      ...Content...
    `,
        imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1788&auto=format&fit=crop',
        date: 'Dec 28, 2024',
        readTime: '6 min read',
        tags: ['Coding', 'TS'],
        author: AUTHORS['sarah-jones'],
    },
    {
        id: '5',
        title: 'Understanding Expo Router',
        excerpt: 'File-based routing for React Native is here. Here is everything you need to know.',
        content: `
      Expo Router brings the best of the web routing to native.
      
      ...Content...
    `,
        imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1788&auto=format&fit=crop',
        date: 'Dec 25, 2024',
        readTime: '7 min read',
        tags: ['Expo', 'React'],
        author: AUTHORS['sarah-jones'],
    },
];

// Helper to get posts by tag
export const getPostsByTag = (tag: string) => {
    return POSTS.filter(post => post.tags?.some(t => t.toLowerCase() === tag.toLowerCase()));
};

// Helper to get posts by author
export const getPostsByAuthor = (authorId: string) => {
    // In a real app we'd compare IDs, here we check the object or name match
    const authorName = AUTHORS[authorId as keyof typeof AUTHORS]?.name;
    return POSTS.filter(post => post.author?.name === authorName);
};
