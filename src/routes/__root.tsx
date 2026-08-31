import { Outlet, createRootRoute, useMatches } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createRootRoute({ component: RootLayout });

function RootLayout() {
  const title = useMatches({
    select: (matches) =>
      matches
        .map((match) => match.loaderData?.breadcrumb)
        .filter(Boolean)
        .join(" · "),
  });

  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  return <Outlet />;
}
