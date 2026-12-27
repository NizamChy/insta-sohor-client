import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/header/Navbar";


const MainLayout = () => {
  const navigation = useNavigation();

  return (
    <div className="max-w-screen-xl mx-auto">
      <Navbar></Navbar>
      {navigation.state === "loading" && (
        <progress className="progress progress-info w-full"></progress>
      )}
      <Outlet></Outlet>
    </div>
  );
};

export default MainLayout;