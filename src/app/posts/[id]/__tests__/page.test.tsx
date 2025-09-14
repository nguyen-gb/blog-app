/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";

import PostDetailPage from "@/app/posts/[id]/page";

// ===== Mock next/navigation =====
vi.mock("next/navigation", () => ({
  useParams: () => ({ id: "1" }),
}));

// ===== Mock React Query =====
const invalidateQueriesMock = vi.fn();
const likeMutateMock = vi.fn();
const commentMutateMock = vi.fn();

vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn().mockReturnValue({
    data: {
      _id: "1",
      content: "Test post content",
      author: { fullname: "Test Author" },
      createdAt: new Date().toISOString(),
      likes: [],
      comments: [],
      isLiked: false,
    },
    isLoading: false,
  }),
  useMutation: vi.fn((options: any) => {
    if (options.mutationFn.name === "mutationFn") {
      return { mutate: likeMutateMock, isPending: false };
    }
    return { mutate: commentMutateMock, isPending: false };
  }),
  useQueryClient: () => ({ invalidateQueries: invalidateQueriesMock }),
}));

// ===== Mock utils =====
vi.mock("@/utils/utils", () => ({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  timeAgo: (date: string) => "1 hour ago",
}));

describe("PostDetailPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders post content and author", () => {
    render(<PostDetailPage />);

    expect(screen.getByText(/test author/i)).toBeInTheDocument();
    expect(screen.getByText(/test post content/i)).toBeInTheDocument();
    expect(screen.getByText(/0 likes/i)).toBeInTheDocument();
    expect(screen.getByText(/0 comments/i)).toBeInTheDocument();
  });

  it("calls like mutation when like button is clicked", () => {
    render(<PostDetailPage />);

    const likeButton = screen.getByRole("button", { name: /like/i });
    fireEvent.click(likeButton);

    expect(likeMutateMock).toHaveBeenCalled();
  });

  it("focuses comment input when Comment button is clicked", () => {
    render(<PostDetailPage />);
    const commentButton = screen.getByRole("button", { name: /comment/i });
    const input = screen.getByPlaceholderText(
      /write a comment/i
    ) as HTMLInputElement;

    fireEvent.click(commentButton);
    expect(document.activeElement).toBe(input);
  });
});
