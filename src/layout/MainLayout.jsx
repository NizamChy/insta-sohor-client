import { Outlet, ScrollRestoration, useNavigation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../components/header/Navbar";
import Footer from "../components/footer/Footer";
import VerifyEmailBanner from "../components/verifyEmail/VerifyEmailBanner";

const MainLayout = () => {
  const navigation = useNavigation();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {navigation.state === "loading" && (
        <progress className="progress progress-info fixed inset-x-0 top-0 z-30 h-1 w-full"></progress>
      )}
      <main className="mx-auto w-full max-w-screen-xl flex-1 px-4 py-4 md:py-6">
        <VerifyEmailBanner />
        <Outlet />
      </main>
      <Footer />
      {/* One for the whole app, so a message survives moving to another page. */}
      <ToastContainer position="bottom-right" autoClose={3000} />
      <ScrollRestoration />
    </div>
  );
};

export default MainLayout;
