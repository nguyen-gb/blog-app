"use client";

import { useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import Image from "next/image";

import { timeAgo } from "@/utils/utils";
import postApi from "@/apis/post.api";
import { Post } from "@/types/post.type";
import PostDetailSkeleton from "@/components/PostDetailSkeleton";

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const commentInputRef = useRef<HTMLInputElement>(null);
  const [comment, setComment] = useState("");

  const { data: post, isLoading } = useQuery<Post>({
    queryKey: ["post", id],
    queryFn: () => postApi.getPostById(id).then((res) => res.data),
  });

  const likeMutation = useMutation({
    mutationFn: () => postApi.likePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["post", id] });
    },
  });

  const commentMutation = useMutation({
    mutationFn: (text: string) => postApi.commentPost(id, { text }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["post", id] });
      setComment("");
    },
  });

  const focusInputComment = () => {
    commentInputRef.current?.focus();
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    commentMutation.mutate(comment);
  };

  if (isLoading) return <PostDetailSkeleton />;
  if (!post)
    return (
      <section className="text-center mt-4 sm:mt-6 px-2 sm:px-0">
        <p>Post not found</p>
      </section>
    );

  return (
    <section className="w-full max-w-2xl mx-auto mt-4 sm:mt-6 px-2 sm:px-0">
      <div className="bg-foreground/10 p-3 sm:p-4 rounded-lg shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-2 sm:gap-3 mb-3">
          <Image
            src="/avatar.svg"
            alt={post.author.fullname}
            width={40}
            height={40}
            className="rounded-full border-2 border-primary"
          />
          <div>
            <p className="font-semibold text-primary text-sm sm:text-base">
              {post.author.fullname}
            </p>
            <p className="text-xs sm:text-sm text-foreground/60">
              {timeAgo(post.createdAt)}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="leading-relaxed mb-3 text-sm sm:text-base">
          {post.content}
        </div>

        {/* Likes & comments count */}
        <div className="flex justify-between items-center mt-3 text-foreground/70 text-xs sm:text-sm">
          <span>
            <span className="font-medium">{post.likes.length} likes</span>
          </span>
          <span className="font-medium">{post.comments.length} comments</span>
        </div>

        {/* Actions */}
        <div className="border-t border-gray-200 mt-3 pt-2 flex justify-around text-sm">
          <button
            onClick={() => likeMutation.mutate()}
            className="flex-1 py-2 rounded-lg sm:rounded-xl font-medium hover:bg-primary/10 transition cursor-pointer flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (post as any).isLiked ? (
                <svg
                  className="text-red-500"
                  aria-label="Unlike"
                  fill="currentColor"
                  height="24"
                  role="img"
                  viewBox="0 0 48 48"
                  width="24"
                >
                  <title>Unlike</title>
                  <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z"></path>
                </svg>
              ) : (
                <svg
                  aria-label="Like"
                  fill="currentColor"
                  height="20"
                  role="img"
                  viewBox="0 0 24 24"
                  width="20"
                >
                  <title>Like</title>
                  <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z"></path>
                </svg>
              )
            }
            <span>Like</span>
          </button>

          <button
            onClick={focusInputComment}
            className="flex-1 py-2 rounded-lg sm:rounded-xl font-medium hover:bg-primary/10 transition cursor-pointer flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <svg
              aria-label="Comment"
              fill="currentColor"
              height="20"
              role="img"
              viewBox="0 0 24 24"
              width="20"
            >
              <title>Comment</title>
              <path
                d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"
                fill="none"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="2"
              ></path>
            </svg>
            <span>Comment</span>
          </button>
        </div>

        {/* Comment list */}
        <h3 className="font-semibold mt-3 mb-2 text-sm sm:text-base">
          Comments
        </h3>
        <div className="space-y-2 mb-3 max-h-60 sm:max-h-96 overflow-y-auto">
          {post.comments.map((c) => (
            <div key={c._id} className="bg-foreground/10 p-2 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-primary text-xs sm:text-sm">
                  {c.author.fullname}
                </span>
                <span className="text-[10px] sm:text-xs text-foreground/70">
                  {timeAgo(c.createdAt)}
                </span>
              </div>
              <div className="mt-1 text-xs sm:text-sm">{c.text}</div>
            </div>
          ))}
        </div>

        {/* Comment form */}
        <form
          onSubmit={handleCommentSubmit}
          className="flex gap-2 items-center"
        >
          <input
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            ref={commentInputRef}
            className="w-full rounded-md sm:rounded-lg border bg-background px-2 py-2 sm:px-3 sm:py-3 text-xs sm:text-sm text-foreground placeholder-foreground/50 focus:border-primary focus:outline-none border-foreground/20"
          />
          <button
            disabled={commentMutation.isPending || !comment.trim()}
            className="cursor-pointer p-2 text-primary disabled:opacity-50"
          >
            <svg
              aria-label="Send"
              fill="currentColor"
              height="20"
              role="img"
              viewBox="0 0 24 24"
              width="20"
            >
              <line
                fill="none"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="2"
                x1="22"
                x2="9.218"
                y1="3"
                y2="10.083"
              ></line>
              <polygon
                fill="none"
                points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="2"
              ></polygon>
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
}
