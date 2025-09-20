import { headers } from "next/headers";
import NotFound from "../components/NotFound/NotFound";

export const revalidate = 60;

export default async function NotFoundPage() {
  // Get the current URL path
  const headersList = await headers();
  const pathname = headersList.get("x-invoke-path") || "";

  return (
    <NotFound />
  );
}
