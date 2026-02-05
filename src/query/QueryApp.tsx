import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { fetchToDos, fetchToDosById, fetchUsers } from "./queryService";
import { useState } from "react";
import { Albums } from "./Albums";
import queryClient from "./queryClient";
const QueryApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <QueryAppChild />
      <Albums />
    </QueryClientProvider>
  );
};

const QueryAppChild = () => {
  const [id, setId] = useState(1);

  const { data, isLoading, error, fetchStatus, isFetching } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: 60000, // Data is considered fresh for 1 minute
    refetchOnWindowFocus: true, // Refetch data when the window regains focus
    refetchOnReconnect: true, // Refetch data when the device reconnects to the internet
    refetchInterval: 60000, // Refetch data every 1 minute
    refetchIntervalInBackground: false, // Do not refetch in the background
  });
  const {
    data: todos,
    isLoading: todosLoading,
    error: todosError,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchToDos,
    staleTime: 60000, // Data is considered fresh for 1 minute
    refetchOnWindowFocus: true, // Refetch data when the window regains focus
    refetchOnReconnect: true, // Refetch data when the device reconnects to the internet
    refetchInterval: 60000, // Refetch data every 1 minute
    refetchIntervalInBackground: false, // Do not refetch in the background
  });
  const {
    data: todosById,
    isLoading: todosByIdLoading,
    error: todosByIdError,
  } = useQuery({
    queryKey: ["todosById", id],
    queryFn: () => fetchToDosById(id),
    staleTime: 60000, // Data is considered fresh for 1 minute
    refetchOnWindowFocus: true, // Refetch data when the window regains focus
    refetchOnReconnect: true, // Refetch data when the device reconnects to the internet
    refetchInterval: 60000, // Refetch data every 1 minute
    refetchIntervalInBackground: false, // Do not refetch in the background
  });

  return (
    <div>
      {fetchStatus === "fetching" && <p>Fetching...</p>}
      {isFetching && <p>Refetching...</p>}
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && (
        <ul>
          {data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
      {todosLoading && <p>Loading ToDos...</p>}
      {todosError && <p>Error loading ToDos: {todosError.message}</p>}
      {todos && (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.title}</li>
          ))}
        </ul>
      )}
      {todosByIdLoading && <p>Loading ToDo By Id...</p>}
      {todosByIdError && (
        <p>Error loading ToDo By Id: {todosByIdError.message}</p>
      )}
      {todosById && (
        <div>
          <h3>ToDo By Id: {id}</h3>
          <p>{todosById.title}</p>
        </div>
      )}
      <button onClick={() => setId(id + 1)}>Fetch Todo By Id</button>
    </div>
  );
};

export default QueryApp;
