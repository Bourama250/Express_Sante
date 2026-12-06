import { Outlet } from "react-router-dom";
import PublicNavbar from "../../shared/ui/PublicNavbar";
import PublicFooter from "../../shared/ui/PublicFooter";

export default function PublicLayout() {
  return (
    <>
      <PublicNavbar />
      <Outlet />
      <PublicFooter />
    </>
  );
}
