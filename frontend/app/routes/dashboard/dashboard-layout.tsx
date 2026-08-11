// import { Header } from "@/components/layout/header";
// import { SidebarComponent } from "@/components/layout/sidebar-component";
// import { Loader } from "@/components/loader";
// import { CreateWorkspace } from "@/components/workspace/create-workspace";
// import { fetchData } from "@/lib/fetch-util";
// import { useAuth } from "@/provider/auth-context";
// import type { Workspace } from "@/types";
// import { useState } from "react";
// import { Navigate, Outlet } from "react-router";

// export const clientLoader = async () => {
//   try {
//     const [workspaces] = await Promise.all([fetchData("/workspaces")]);
//     return { workspaces };
//   } catch (error) {
//     console.log(error);
//   }
// };
// const DashboardLayout = () => {
//   const { isAuthenticated, isLoading } = useAuth();
//   const [isCreatingWorkspace, setIsCreatingWorkspace] = useState(false);
//   const [currentWorkspace, setCurrentWorkspace] = useState<Workspace | null>(
//     null
//   );

//   if (isLoading) {
//     return <Loader />;
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/sign-in" />;
//   }

//   const handleWorkspaceSelected = (workspace: Workspace) => {
//     setCurrentWorkspace(workspace);
//   };

//   return (
//     <div className="flex h-screen w-full">
//       <SidebarComponent currentWorkspace={currentWorkspace} />

//       <div className="flex flex-1 flex-col h-full">
//         <Header
//           onWorkspaceSelected={handleWorkspaceSelected}
//           selectedWorkspace={currentWorkspace}
//           onCreateWorkspace={() => setIsCreatingWorkspace(true)}
//         />

//         <main className="flex-1 overflow-y-auto h-full w-full">
//           <div className="mx-auto container px-2 sm:px-6 lg:px-8 py-0 md:py-8 w-full h-full">
//             <Outlet />
//           </div>
//         </main>
//       </div>

//       <CreateWorkspace
//         isCreatingWorkspace={isCreatingWorkspace}
//         setIsCreatingWorkspace={setIsCreatingWorkspace}
//       />
//     </div>
//   );
// };

// export default DashboardLayout;
import { Header } from "@/components/layout/header";
import { SidebarComponent } from "@/components/layout/sidebar-component";
import { Loader } from "@/components/loader";
import { CreateWorkspace } from "@/components/workspace/create-workspace";
import { fetchData } from "@/lib/fetch-util";
import { useAuth } from "@/provider/auth-context";
import type { Workspace } from "@/types";
import { useEffect, useState } from "react";
import {
  Navigate,
  Outlet,
  useLoaderData,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";

export const clientLoader = async () => {
  try {
    const [workspaces] = await Promise.all([
      fetchData("/workspaces"),
    ]);

    return { workspaces };
  } catch (error) {
    console.log(error);

    return {
      workspaces: [],
    };
  }
};

const DashboardLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  const { workspaces } = useLoaderData() as {
    workspaces: Workspace[];
  };

  const [isCreatingWorkspace, setIsCreatingWorkspace] =
    useState(false);

  const [currentWorkspace, setCurrentWorkspace] =
    useState<Workspace | null>(null);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const workspaceId = searchParams.get("workspaceId");

  useEffect(() => {
    if (!workspaces || workspaces.length === 0) {
      setCurrentWorkspace(null);
      return;
    }

    // If URL already has a workspaceId
    if (workspaceId) {
      const workspace = workspaces.find(
        (ws) => ws._id === workspaceId
      );

      if (workspace) {
        setCurrentWorkspace(workspace);
        return;
      }
    }

    // Otherwise automatically select first workspace
    const firstWorkspace = workspaces[0];

    setCurrentWorkspace(firstWorkspace);

    // Don't add workspaceId to workspace detail routes
    if (location.pathname.startsWith("/workspaces/")) {
      return;
    }

    navigate(
      `${location.pathname}?workspaceId=${firstWorkspace._id}`,
      { replace: true }
    );
  }, [
    workspaces,
    workspaceId,
    location.pathname,
    navigate,
  ]);

  if (isLoading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" />;
  }

  const handleWorkspaceSelected = (workspace: Workspace) => {
    setCurrentWorkspace(workspace);

    navigate(
      `${location.pathname}?workspaceId=${workspace._id}`
    );
  };

  return (
    <div className="flex h-screen w-full">
      <SidebarComponent
        currentWorkspace={currentWorkspace}
      />

      <div className="flex flex-1 flex-col h-full">
        <Header
          onWorkspaceSelected={handleWorkspaceSelected}
          selectedWorkspace={currentWorkspace}
          onCreateWorkspace={() =>
            setIsCreatingWorkspace(true)
          }
        />

        <main className="flex-1 overflow-y-auto h-full w-full">
          <div className="mx-auto container px-2 sm:px-6 lg:px-8 py-0 md:py-8 w-full h-full">
            <Outlet />
          </div>
        </main>
      </div>

      <CreateWorkspace
        isCreatingWorkspace={isCreatingWorkspace}
        setIsCreatingWorkspace={setIsCreatingWorkspace}
      />
    </div>
  );
};

export default DashboardLayout;