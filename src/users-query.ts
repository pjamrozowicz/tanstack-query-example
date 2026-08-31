import { keepPreviousData, queryOptions } from "@tanstack/react-query";

type User = { id: number; name: string; email: string; signedUpAt: string };
type UsersPage = { rows: User[]; total: number };

export const PAGE_SIZE = 10;

export const usersQueryOptions = ({ page }: { page: number }) =>
  queryOptions({
    queryKey: ["users", page],
    queryFn: () => fetchUsers(page),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });

async function fetchUsers(page: number): Promise<UsersPage> {
  const response = await fetch(`/api/users?page=${page}&pageSize=${PAGE_SIZE}`);
  if (!response.ok) throw new Error("Failed to load users");
  return response.json();
}
