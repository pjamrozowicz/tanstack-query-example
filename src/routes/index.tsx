import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { currentDateQueryOptions } from "../current-date-query";
import { PendingScreen } from "../pending-screen";
import { queryClient } from "../query-client";
import { PAGE_SIZE, usersQueryOptions } from "../users-query";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({ page: Number(search.page ?? 1) }),
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: async ({ deps }) => {
    void queryClient.ensureQueryData(usersQueryOptions(deps));
    const { day, month, year } = await queryClient.ensureQueryData(currentDateQueryOptions());
    return { breadcrumb: `Users ${day}/${month}/${year}` };
  },
  component: UsersPage,
});

function UsersPage() {
  const { page } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data, error, isPlaceholderData } = useQuery(usersQueryOptions({ page }));

  if (error) return <p>{error.message}</p>;
  if (!data) return <PendingScreen />;

  const lastPage = Math.ceil(data.total / PAGE_SIZE);
  const goToPage = (next: number) => navigate({ search: { page: next } });

  return (
    <main>
      <h1>Users {isPlaceholderData && <small>loading…</small>}</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Signed up</th>
          </tr>
        </thead>
        <tbody>
          {data.rows.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.signedUpAt}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer>
        <button type="button" onClick={() => goToPage(page - 1)} disabled={page <= 1}>
          Previous
        </button>
        <span>
          Page {page} of {lastPage}
        </span>
        <button type="button" onClick={() => goToPage(page + 1)} disabled={page >= lastPage}>
          Next
        </button>
      </footer>
    </main>
  );
}
