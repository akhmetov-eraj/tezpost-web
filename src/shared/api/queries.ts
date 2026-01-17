import { queryOptions } from "@tanstack/react-query";
import { getPosts } from "./posts";

export const postsQueries = {
  all: () =>
    queryOptions({
      queryKey: ["posts"],
      queryFn: getPosts,
    }),
};
