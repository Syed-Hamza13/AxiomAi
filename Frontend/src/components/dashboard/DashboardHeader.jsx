import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

function DashboardHeader() {

  const { company, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {

    try {

      await logout();

      navigate("/login", {
        replace: true,
      });

    } catch (error) {

      console.error("Logout Failed:", error);

    }

  };

  return (

    <div
      className="
        h-[65px]
        border-b
        dark:border-zinc-800
        border-zinc-200
        dark:bg-zinc-950
        bg-white
      "
    >

      <div
        className="
          h-full
          max-w-7xl
          mx-auto
          px-6
          flex
          items-center
          justify-between
        "
      >

        <div>

          <h1
            className="
              text-lg
              font-semibold
              dark:text-white
              text-zinc-900
            "
          >
            AxiomAI Dashboard
          </h1>

          <p
            className="
              text-sm
              dark:text-zinc-400
              text-zinc-500
            "
          >
            Manage enterprise policies and AI indexing
          </p>

        </div>

        <div className="flex items-center gap-4">

          <div className="text-right">

            <p className="text-sm font-medium dark:text-white text-zinc-900">

              {company?.fullName}

            </p>

            <p className="text-xs dark:text-zinc-400 text-zinc-500">

              {company?.email}

            </p>

          </div>

          <Button
            variant="destructive"
            onClick={handleLogout}
          >
            Logout
          </Button>

        </div>

      </div>

    </div>

  );

}

export default DashboardHeader;