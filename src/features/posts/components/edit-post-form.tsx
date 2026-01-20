import type { Dispatch, SetStateAction } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import z from "zod";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { TPost } from "../context/context";
import { usePosts } from "../hooks/use-posts";
import { postFormSchema } from "../schema";

type TEditPostFormProps = {
  post: TPost;
  setIsDialogOpen: Dispatch<SetStateAction<boolean>>;
};

type TEditForm = z.infer<typeof postFormSchema>;

export function EditPostForm({ post, setIsDialogOpen }: TEditPostFormProps) {
  const { editPost } = usePosts();

  const form = useForm<TEditForm>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: post.title,
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  });

  async function onSubmit(values: TEditForm) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      editPost(post.id, {
        title: values.title,
      });
      setIsDialogOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
      <Controller
        name='title'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Title</FieldLabel>
            <Input
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder='Enter post title'
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='body'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Description</FieldLabel>
            <Textarea
              {...field}
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder='Enter post description'
              className='resize-none h-32'
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type='submit'
        className='w-full'
        disabled={form.formState.isSubmitting}
      >
        {form.formState.isSubmitting ? "Updating..." : "Save Changes"}
      </Button>
    </form>
  );
}
