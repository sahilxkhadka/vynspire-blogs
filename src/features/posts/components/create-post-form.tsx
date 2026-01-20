import type { Dispatch, SetStateAction } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { usePosts } from "../hooks/use-posts";
import { postFormSchema } from "../schema";

type TCreatePostForm = z.infer<typeof postFormSchema>;

export function CreatePostForm({
  setIsDialogOpen,
}: {
  setIsDialogOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const form = useForm<TCreatePostForm>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  const { createPost } = usePosts();

  async function onSubmit(values: TCreatePostForm) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      createPost({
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
              className='resize-none'
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type='submit'
        className='w-full'
        loading={form.formState.isSubmitting}
      >
        Submit Post
      </Button>
    </form>
  );
}
