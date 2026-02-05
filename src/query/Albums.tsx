import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createAlbum,
  deleteAlbum,
  fetchAlbums,
  updateAlbum,
} from "./queryService";
import queryClient from "./queryClient";

const PAGE_SIZE = 10;

export function Albums() {
  const [page, setPage] = useState(1);
  const [title, setTitle] = useState("");

  const {
    data: albums,
    isLoading,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["albums", page],
    queryFn: () => fetchAlbums(page, PAGE_SIZE),
    staleTime: 1000 * 60, // 1 min
  });

  // Prefetch next page
  useEffect(() => {
    queryClient.prefetchQuery({
      queryKey: ["albums", page + 1],
      queryFn: () => fetchAlbums(page + 1, PAGE_SIZE),
      staleTime: 1000 * 60, // 1 min
    });
  }, [page, queryClient]);

  // --- CREATE ---
  const createMutation = useMutation({
    mutationFn: createAlbum,
    onSuccess: (newAlbum) => {
      setPage(1);
      queryClient.setQueryData(["albums", 1], (old: any[] | undefined) => {
        if (!old) return [newAlbum];
        return [newAlbum, ...old];
      });
      setTitle("");
    },
  });

  // --- UPDATE ---
  const updateMutation = useMutation({
    mutationFn: updateAlbum,
    onSuccess: (updated) => {
      // Update all album pages in cache
      queryClient.setQueriesData(
        { queryKey: ["albums"] },
        (old: any[] | undefined) => {
          if (!old) return old;
          return old.map((a) => (a.id === updated.id ? updated : a));
        },
      );
    },
  });

  // --- DELETE ---
  const deleteMutation = useMutation({
    mutationFn: deleteAlbum,
    onSuccess: (id) => {
      queryClient.setQueriesData(
        { queryKey: ["albums"] },
        (old: any[] | undefined) => old?.filter((a) => a.id !== id),
      );
    },
  });

    if (isLoading) {
    return <p>Loading albums...</p>;
  }

  if (isError) {
    return <p>Something went wrong 😬</p>;
  }
  
  return (
    <div style={{ maxWidth: 500 }}>
      <h2>Albums (page {page})</h2>

      {/* Add album */}
      <input
        value={title}
        placeholder="New album title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        onClick={() => createMutation.mutate(title)}
        disabled={!title || createMutation.isPending}
      >
        {createMutation.isPending ? "Creating..." : "Add Album"}
      </button>

      <hr />

      {/* Albums list */}
      <ul>
        {albums?.map((album: any) => (
          <li key={album.id} style={{ marginBottom: 4 }}>
            {album.title}{" "}
            <button
              onClick={() =>
                updateMutation.mutate({
                  id: album.id,
                  title: album.title + " (updated)",
                })
              }
            >
              Update
            </button>{" "}
            <button onClick={() => deleteMutation.mutate(album.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Pagination */}
      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <button onClick={() => setPage((p) => p + 1)}>Next</button>
        {isFetching && <span>Updating…</span>}
      </div>
    </div>
  );
}
