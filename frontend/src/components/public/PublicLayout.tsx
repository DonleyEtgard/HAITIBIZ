import { Outlet } from "react-router-dom";
import PublicNavbar from "./PublicNavbar";

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <PublicNavbar />

      <main className="public-layout-main">
        <Outlet />
      </main>

    </div>
  );
};

export default PublicLayout;
