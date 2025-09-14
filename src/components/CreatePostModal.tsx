"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import postApi from "@/apis/post.api";
import { User } from "@/types/user.type";
import Button from "@/components/Button";

export default function CreatePostModal({
  profile,
  onClose,
}: {
  profile: User | null;
  onClose: () => void;
}) {
  const [newPost, setNewPost] = useState("");
  const queryClient = useQueryClient();

  const createPostMutation = useMutation({
    mutationFn: (body: { content: string }) => postApi.createPost(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setNewPost("");
      onClose();
    },
  });

  const handlePost = () => {
    if (!newPost.trim()) return;
    createPostMutation.mutate({ content: newPost });
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-2 sm:px-0"
      onClick={onClose}
    >
      <div
        className="bg-background w-full max-w-md sm:rounded-lg rounded-md sm:shadow-lg p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-primary">
          Create Post
        </h2>
        <textarea
          placeholder={`What's on your mind, ${profile?.fullname}?`}
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          className="w-full h-28 sm:h-32 p-2 sm:p-3 rounded-md sm:rounded-lg bg-foreground/10 text-sm sm:text-base text-foreground placeholder-foreground/50 border border-foreground/20 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <div className="mt-3 sm:mt-4 flex justify-end gap-2 sm:gap-3">
          <Button
            variant="outline"
            className="w-auto text-sm sm:text-base"
            onClick={onClose}
            disabled={createPostMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="w-auto text-sm sm:text-base"
            onClick={handlePost}
            isLoading={createPostMutation.isPending}
            disabled={createPostMutation.isPending}
          >
            Post
          </Button>
        </div>
      </div>
    </div>
  );
}
