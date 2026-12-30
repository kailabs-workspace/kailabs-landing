import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { isValidLocaleParam } from "@/i18n";

export const Route = createFileRoute("/{-$locale}")({
  // The optional segment matches any value, so reject everything that is not a locale prefix.
  beforeLoad: ({ params }) => {
    if (!isValidLocaleParam(params.locale)) throw notFound();
  },
  component: Outlet,
});
