import PostCard from "@/features/posts/components/post-card";
import { usePosts } from "@/features/posts/hooks/use-posts";
import { Loader2 } from "lucide-react";

export default function HomePage() {
  const { loading, posts } = usePosts();

  return (
    <main className='container mx-auto py-10 px-4'>
      <header className='mb-10 text-center'>
        <h1 className='text-4xl font-extrabold tracking-tight lg:text-5xl mb-2'>
          Latest Insights
        </h1>
        <p className='text-muted-foreground'>
          Exploring the latest updates from the Typicode demo feed.
        </p>
      </header>

      {loading ? (
        <div className='flex flex-col items-center justify-center py-20 gap-4'>
          <Loader2 className='h-10 w-10 animate-spin text-primary' />
          <p className='text-sm font-medium text-muted-foreground'>
            Loading posts...
          </p>
        </div>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {posts.map((post) => (
            <PostCard key={post.id} title={post.title} />
          ))}
        </div>
      )}

      {!loading && posts.length === 0 && (
        <div className='text-center py-20 border-2 border-dashed rounded-xl'>
          <p className='text-muted-foreground'>No posts found.</p>
        </div>
      )}
    </main>
  );
}
