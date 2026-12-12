import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ThemeSwitch } from "@/components/theme-switch";
import { AdminApplications } from "./admin-applications";

export const metadata = { title: "Internship Applications | Buckets by ServerlessCreed Admin" };
const isAdmin = (metadata: Record<string, unknown>) => metadata.role === "admin" || metadata["role:"] === "admin";
export default async function AdminPage() {
  const user = await currentUser();
  if (!user || !isAdmin(user.publicMetadata)) redirect("/");
  return (
    <>
      {/* No site header on this page, so the theme switch sits in the corner. */}
      <ThemeSwitch className="fixed right-4 top-4 z-50" />
      <AdminApplications project="Buckets by ServerlessCreed" />
    </>
  );
}
