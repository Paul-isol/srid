import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex h-svh items-center justify-center bg-black/20">
      <Outlet />
    </div>
  );
}
