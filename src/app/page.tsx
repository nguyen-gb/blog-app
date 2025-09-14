"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { getProfileFromLS } from "@/utils/auth";
import postApi from "@/apis/post.api";
import { User } from "@/types/user.type";
import PostCard from "@/components/PostCard";
import PostCardSkeleton from "@/components/PostCardSkeleton";
import CreatePostModal from "@/components/CreatePostModal";

export default function Home() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const searchParams = useSearchParams();
  const [profile, setProfile] = useState<User | null>(null);

  const search = searchParams.get("search") || "";
  const days = parseInt(searchParams.get("days") || "0", 10);

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["posts", search, days],
      queryFn: ({ pageParam = 1 }) =>
        postApi
          .getPosts({ page: pageParam, limit: 10, days, search })
          .then((res) => res.data),
      getNextPageParam: (lastPage) =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
      initialPageParam: 1,
    });

  const likeMutation = useMutation({
    mutationFn: (id: string) => postApi.likePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const allPosts = data?.pages.flatMap((page) => page.data) || [];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (
      scrollHeight - scrollTop <= clientHeight + 200 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
  };

  useEffect(() => {
    const storedProfile = getProfileFromLS();
    setProfile(storedProfile);
  }, []);

  return (
    <section
      className="w-full h-[90vh] overflow-y-auto"
      onScroll={handleScroll}
    >
      <div className="max-w-2xl mx-auto mt-4 sm:mt-6 space-y-4 sm:space-y-6 h-full px-2 sm:px-4">
        <div
          onClick={() => setIsModalOpen(true)}
          className="bg-foreground/10 p-3 sm:p-4 rounded-lg cursor-pointer hover:bg-foreground/20 transition"
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <Image
              src="/avatar.svg"
              alt="Avatar"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="flex-1 p-2 sm:p-3 rounded-full bg-background text-sm sm:text-base text-foreground/60 border border-foreground/20">
              {`What's on your mind, ${profile?.fullname}?`}
            </div>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {isLoading &&
            Array.from({ length: 4 }).map((_, index) => (
              <PostCardSkeleton key={index} />
            ))}
          {allPosts.map((post) => (
            <PostCard
              key={post._id}
              {...post}
              totalLike={post.likes.length}
              totalComment={post.comments.length}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              isLiked={(post as any).isLiked}
              onLike={() => likeMutation.mutate(post._id)}
              onViewDetail={() => router.push(`/posts/${post._id}`)}
            />
          ))}
          {isFetchingNextPage && (
            <p className="text-center text-foreground/50">
              Loading more posts...
            </p>
          )}
          {!hasNextPage && (
            <p className="text-center text-foreground/50 pb-4">No more posts</p>
          )}
        </div>

        {isModalOpen && (
          <CreatePostModal
            profile={profile}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </div>
    </section>
  );
}
