import { useEffect, useState } from "react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCards from "@/components/dashboard/StatsCards";
import UploadSection from "@/components/dashboard/UploadSection";
import PolicyTable from "@/components/dashboard/PolicyTable";
import WorkspaceOverview from "@/components/dashboard/WorkspaceOverview";

import { getPolicies } from "@/services/policy.service";

function DashboardPage() {

  const [policies, setPolicies] = useState([]);

  const [loadingPolicies, setLoadingPolicies] = useState(true);

  const loadPolicies = async () => {

    try {

      const response = await getPolicies();

      setPolicies(response.policies);

    } catch (error) {

      console.error(error);

    } finally {

      setLoadingPolicies(false);

    }

  };

  useEffect(() => {

    loadPolicies();

  }, []);

  return (
    <div
      className="
      min-h-screen
      dark:bg-zinc-950
      bg-zinc-100
    "
    >
      <DashboardHeader />

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">

        <WorkspaceOverview />

        <StatsCards />

        <UploadSection
          loadPolicies={loadPolicies}
        />

        <PolicyTable
          policies={policies}
          loading={loadingPolicies}
        />

      </div>

    </div>
  );
}

export default DashboardPage;