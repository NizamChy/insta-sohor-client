import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/header/Navbar";
import VerifyEmailBanner from "../components/verifyEmail/VerifyEmailBanner";


const MainLayout = () => {
  const navigation = useNavigation();

  return (
    <div className="max-w-screen-xl mx-auto">
      <Navbar></Navbar>
      <VerifyEmailBanner />
      {navigation.state === "loading" && (
        <progress className="progress progress-info w-full"></progress>
      )}
      <Outlet></Outlet>
    </div>
  );
};

export default MainLayout;