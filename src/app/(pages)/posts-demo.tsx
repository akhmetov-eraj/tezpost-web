"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { createPost } from "@/shared/api/posts";
import { postsQueries } from "@/shared/api/queries";
import type { ApiError } from "@/shared/api/http";

export default function PostsDemo() {
  const postsQuery = useQuery(postsQueries.all());
  const queryClient = useQueryClient();

  const createPostMutation = useMutation({
    mutationFn: createPost,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  if (postsQuery.isLoading) return <div>Loading posts...</div>;
  if (postsQuery.isError) return <div>Failed to load posts</div>;

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-center gap-3">
          <button
            className="rounded-md border px-3 py-2"
            onClick={() =>
              createPostMutation.mutate({
                title: "Hello",
                body: "Created from React Query mutation",
              })
            }
            type="button"
            disabled={createPostMutation.isPending}
          >
            Create post
          </button>
          {createPostMutation.isError ? (
            <div>
              {((createPostMutation.error as ApiError | undefined)?.message ??
                "Failed to create")}
            </div>
          ) : null}
          {createPostMutation.isSuccess ? <div>Created: {createPostMutation.data.id}</div> : null}
        </div>

        <div className="mt-6 grid gap-3">
          {postsQuery.data?.slice(0, 5).map((p) => (
            <div key={p.id} className="rounded-md border p-3">
              <div className="font-medium">{p.title}</div>
              <div className="text-sm opacity-80">{p.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
