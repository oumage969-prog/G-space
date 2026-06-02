import { Outlet } from "react-router-dom";
import Navigation from "../../sections/Navigation";
import Footer from "../../sections/Footer";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navigation />
      <main className="w-full pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

