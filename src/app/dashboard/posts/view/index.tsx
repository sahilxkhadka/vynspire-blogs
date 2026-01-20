import { useState } from "react";
import { Loader2, Pencil, ChevronLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router";

import { DeletePostDialog } from "@/features/posts/components/delete-post-dialog";
import { EditPostForm } from "@/features/posts/components/edit-post-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { usePosts } from "@/features/posts/hooks/use-posts";

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { post, loading } = usePosts(Number(id));
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  if (loading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <Loader2 className='h-8 w-8 animate-spin text-primary' />
      </div>
    );
  }

  if (!post) {
    return <div className='p-10 text-center'>Post not found.</div>;
  }

  return (
    <main className='container mx-auto py-10 px-4 max-w-4xl'>
      <div className='flex items-center justify-between mb-8'>
        <Button variant='ghost' onClick={() => navigate(-1)}>
          <span className='flex items-center gap-1.5'>
            <ChevronLeft className='size-3' /> Back
          </span>
        </Button>

        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            size='sm'
            onClick={() => setIsEditDialogOpen(true)}
          >
            <span className='flex gap-1.5 items-center'>
              <Pencil className='size-3' /> Edit Post
            </span>
          </Button>
          <DeletePostDialog postId={post.id} onDeleted={() => navigate("/")} />
        </div>
      </div>

      <article className='bg-card rounded-xl border shadow-sm'>
        <div className='h-48 w-full bg-linear-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10' />
        <div className='p-8 -mt-12'>
          <div className='bg-background w-fit px-4 py-1 rounded-full border shadow-sm mb-6 text-xs font-semibold uppercase tracking-wider text-primary'>
            Post Details
          </div>
          <h1 className='text-4xl font-bold mb-6 capitalize'>{post.title}</h1>
          <div className='space-y-6'>
            <p className='text-lg text-foreground'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
              nec odio. Praesent libero. Sed cursus ante dapibus diam.
            </p>
            <p>
              Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis
              sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper
              porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos.
            </p>
            <p>
              Curabitur sodales ligula in libero. Sed dignissim lacinia nunc.
              Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque
              sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin
              ut ligula vel nunc egestas porttitor. Morbi lectus risus, iaculis
              vel, suscipit quis, luctus non, massa.
            </p>
          </div>
        </div>
      </article>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Post</DialogTitle>
          </DialogHeader>
          <EditPostForm post={post} setIsDialogOpen={setIsEditDialogOpen} />
        </DialogContent>
      </Dialog>
    </main>
  );
}
