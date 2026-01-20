import { AlertTriangle, Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { HOME_ROUTE } from "@/router/path";
import { usePosts } from "../hooks/use-posts";

export function DeletePostDialog({
  postId,
  onDeleted,
}: {
  postId: number;
  onDeleted: () => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { deletePost } = usePosts();

  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 700));

      deletePost(postId);
      setOpen(false);
      onDeleted();

      navigate(HOME_ROUTE);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='destructive' size='sm'>
          <span className='flex items-center gap-1.5'>
            <Trash2 className='size-3' />
            Delete
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader className='flex flex-col items-center gap-2'>
          <div className='h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center'>
            <AlertTriangle className='h-6 w-6 text-destructive' />
          </div>
          <DialogTitle className='text-center'>
            Are you absolutely sure?
          </DialogTitle>
          <DialogDescription className='text-center'>
            This action cannot be undone. This will permanently delete the post
            from your local storage.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className='gap-2'>
          <Button variant='outline' onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant='destructive'
            onClick={handleDelete}
            loading={isLoading}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
