import { getOrganization } from "@/actions/organization";
import { notFound } from "next/navigation";
import { OrganizationSwitcher } from "@clerk/nextjs";

export default async function OrganizationPage({ params }) {
  // 1. Destructure the ID from params
  const { orgId } = await params; 

  // 2. Fetch the organization data
  const organization = await getOrganization(orgId);

  if (!organization) {
    return notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section with Switcher */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            {organization.name}
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Organization ID: {organization.id}
          </p>
        </div>

        {/* Organization Switcher Component */}
        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-sm text-gray-500 font-medium">
            Switch Workspace:
          </span>
          <OrganizationSwitcher 
            hidePersonal={true} 
            afterCreateOrganizationUrl="/organization/:slug"
            afterSelectOrganizationUrl="/organization/:slug"
            appearance={{
                elements: {
                    organizationSwitcherTrigger: "border border-gray-300 rounded-md px-3 py-2",
                }
            }}
          />
        </div>
      </div>

      <div className="grid gap-6">
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Dashboard</h2>
          <p className="text-muted-foreground">
            Welcome to the **{organization.name}** workspace. This dashboard is exclusive to organization members.
          </p>
        </div>
      </div>
    </div>
  );
}