import type { User } from "../models/User";

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  return data;
};

export const fetchToDos = async (): Promise<any[]> => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await response.json();
  return data;
};

export const fetchToDosById = async (id: number): Promise<any> => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${id}`,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error("Failed to fetch ToDo by Id");
  }
};

export const fetchAlbums = async (
  _page: number,
  _limit: number,
): Promise<any[]> => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/albums?_page=" +
      _page +
      "&_limit=" +
      _limit,
  );
  const data = await response.json();
  return data;
};

// Create album
export async function createAlbum(title: string) {
  const res = await fetch("https://jsonplaceholder.typicode.com/albums", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, userId: 1 }),
  });
  if (!res.ok) throw new Error("Failed to create album");
  return res.json();
}

// Update album
export async function updateAlbum(album: { id: number; title: string }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/albums/${album.id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(album),
    },
  );
  if (!res.ok) throw new Error("Failed to update album");
  return res.json();
}

// Delete album
export async function deleteAlbum(id: number) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/albums/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete album");
  return id;
}
