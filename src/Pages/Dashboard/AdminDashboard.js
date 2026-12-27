import { useState } from "react";
import { BookDashboaard } from "./BookDashboard";
import { ChapterDashboard } from "./ChapterDashboard";
import { HadithDashboard } from "./HadithDashboard";
import { Toast } from "../../Components/Toast";
import { ApprovalDashboard } from "./ApprovalDashboard";
export const AdminDashboard = () => {
  const [toast, setToast] = useState(null);
  const isAdmin = Boolean(sessionStorage.getItem("adminToken"));
  const isUser = Boolean(sessionStorage.getItem("userToken"));
  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("userToken");

    setToast({
      message: "Logged out successfully",
      type: "success",
    });

    setTimeout(() => {
      window.location.href = "/admin";
    }, 2000);
  };

  return (
    <>
      <section className=" bg-[#385d50]">
        <div className="flex  bg-[#385d50] px-3 md:px-12  justify-end">
          <button
            onClick={handleLogout}
            className="rounded-lg bg-[#f9bf29] px-3 py-1.5 my-2 md:px-5 md:py-2.5 text-sm font-medium text-gray-900 transition hover:-translate-y-0.5 "
          >
            Log out
          </button>
        </div>
        <div className="mx-auto max-w-7xl px-6 py-14 text-center">  
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            {isUser && <h1>Creator Dashboard</h1>}
            {isAdmin && <h1>Admin Dashboard</h1>}
          </h1>
          <p className="mx-auto py-4 mt-4 max-w-4xl text-base  leading-7 font-semibold text-justify  text-white text-xl md:text-2xl">
            Manage your Islamic content and resources efficiently from one
            place.
          </p>
        </div>
      </section>
      <div className="min-h-screen  px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
        <div className="mx-auto max-w-5xl">
          {isAdmin && <BookDashboaard />}

          <ChapterDashboard />

          <HadithDashboard />

          {isAdmin && <ApprovalDashboard />}
        </div>
      </div>
    </>
  );
};
