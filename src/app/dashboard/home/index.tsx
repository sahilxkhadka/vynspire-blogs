import { usePosts } from "@/features/posts/hooks/use-posts";
import { Loader2, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreatePostForm } from "@/features/posts/components/create-post-form";
import PostCard from "@/features/posts/components/post-card";
import { useState } from "react";

export default function HomePage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { loading, posts } = usePosts();

  return (
    <main className='container mx-auto py-4 px-6'>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button size='lg' className='block ml-auto mb-6'>
            <span className='flex items-center gap-1.5'>
              <Plus className='h-5 w-5' />
              Create New Post
            </span>
          </Button>
        </DialogTrigger>
        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle>Create New Post</DialogTitle>
            <DialogDescription>
              Fill out the details below to publish a new post to the feed.
            </DialogDescription>
          </DialogHeader>
          <CreatePostForm setIsDialogOpen={setIsDialogOpen} />
        </DialogContent>
      </Dialog>
      <div className='mb-10 flex flex-col items-center text-center'>
        <h1 className='text-4xl font-extrabold tracking-tight lg:text-5xl mb-2'>
          Latest Insights
        </h1>
        <p className='text-muted-foreground mb-6'>
          Exploring the latest updates from the Typicode demo feed.
        </p>
      </div>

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
