"use client";

import { usePathname } from "next/navigation";
import { OrganizationSwitcher, SignedIn, useOrganization, useUser } from "@clerk/nextjs";

const OrgSwitcher = () => {
  const { isLoaded } = useOrganization();
  const { isLoaded: isUserLoaded } = useUser();
  const pathname = usePathname();

  if (pathname === "/" || !isLoaded || !isUserLoaded) {
    return null;
  }

  return (
    <div className="flex justify-end mt-1">
      <SignedIn>
        <OrganizationSwitcher
          hidePersonal
          // Use 'navigation' mode on onboarding page to prevent layout shifts
          createOrganizationMode={pathname === "/onboarding" ? "navigation" : "modal"}
          
          // These props ensure you land on /organization/new-org-slug
          afterCreateOrganizationUrl="/organization/:slug"
          afterSelectOrganizationUrl="/organization/:slug"
          
          // Only force a URL for creation if you are NOT already on the dashboard
          createOrganizationUrl={pathname === "/onboarding" ? undefined : "/onboarding"}
          
          appearance={{
            elements: {
              organizationSwitcherTrigger: "border border-gray-300 rounded-md px-5 py-2",
              organizationSwitcherTriggerIcon: "text-gray-500", 
            },
          }}
        />
      </SignedIn>
    </div>
  );
};

export default OrgSwitcher;