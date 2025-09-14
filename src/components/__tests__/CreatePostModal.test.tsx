"use client";

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";

import { User } from "@/types/user.type";
import CreatePostModal from "@/components/CreatePostModal";

const mutateMock = vi.fn();
const invalidateQueriesMock = vi.fn();

vi.mock("@tanstack/react-query", () => ({
  useMutation: () => ({
    mutate: mutateMock,
    isPending: false,
  }),
  useQueryClient: () => ({
    invalidateQueries: invalidateQueriesMock,
  }),
}));

describe("CreatePostModal", () => {
  const mockProfile: User = {
    _id: "1",
    username: "testuser",
    email: "test@example.com",
    fullname: "Test User",
  };

  const onCloseMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders modal with textarea and buttons", () => {
    render(<CreatePostModal profile={mockProfile} onClose={onCloseMock} />);

    expect(screen.getByText(/create post/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/what's on your mind/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /post/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeInTheDocument();
  });

  it("calls onClose when clicking Cancel button", () => {
    render(<CreatePostModal profile={mockProfile} onClose={onCloseMock} />);
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));
    expect(onCloseMock).toHaveBeenCalled();
  });

  it("calls mutate when clicking Post button with non-empty textarea", async () => {
    render(<CreatePostModal profile={mockProfile} onClose={onCloseMock} />);

    const textarea = screen.getByPlaceholderText(/what's on your mind/i);
    fireEvent.change(textarea, { target: { value: "Hello world!" } });

    fireEvent.click(screen.getByRole("button", { name: /post/i }));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalledWith({ content: "Hello world!" });
    });
  });

  it("does not call mutate when textarea is empty", () => {
    render(<CreatePostModal profile={mockProfile} onClose={onCloseMock} />);
    fireEvent.click(screen.getByRole("button", { name: /post/i }));
    expect(mutateMock).not.toHaveBeenCalled();
  });
});
