import { useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { TPost } from "../context/context";

const PostCard = ({ post }: { post: TPost }) => {
  const navigate = useNavigate();
  const handleView = () => {
    navigate(`/${post.id.toString()}`);
  };
  return (
    <Card className='overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group pt-0'>
      <div className='h-24 w-full bg-linear-to-br from-indigo-500/20 via-purple-500/10 to-transparent group-hover:from-indigo-500/30 transition-colors duration-500' />

      <CardHeader className='space-y-1 -mt-10'>
        <CardTitle className='text-xl font-bold line-clamp-1 capitalize'>
          {post.title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <CardDescription className='text-sm text-muted-foreground leading-relaxed line-clamp-3'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation.
        </CardDescription>
      </CardContent>

      <CardFooter className='pt-0'>
        <Button
          type='button'
          variant={"outline"}
          className='w-full'
          onClick={handleView}
        >
          <span className='flex items-center'>
            View Post
            <ArrowRight className='h-4 w-4 transform group-hover:translate-x-1 transition-transform' />
          </span>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PostCard;
