// Routes.jsx file 

import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/home/Home";
import ErrorPage from "../pages/errorPage/ErrorPage";
import PrivateRoute from "./PrivateRoute";
import { load, postsPath } from "../api";

const page = (importPage) => async () => ({ Component: (await importPage()).default });

const privatePage = (importPage) => async () => {
  const { default: Page } = await importPage();
  return { element: <PrivateRoute><Page /></PrivateRoute> };
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    // Shown while the first page's data is still loading.
    hydrateFallbackElement: <span className="loading loading-md loading-spinner text-info block mx-auto mt-20"></span>,
    children: [
      {
        errorElement: <ErrorPage></ErrorPage>,
        children: [
      {
        path: "/",
        element: <Home></Home>,
        // The rest of the home page still shows when the posts cannot be loaded.
        loader: () => load(postsPath({ limit: 6 })).catch(() => null),
      },
      {
        path: "/addblog",
        lazy: privatePage(() => import("../pages/addBlog/AddBlog")),
      },
      {
        path: "/updateblog/:id",
        lazy: privatePage(() => import("../pages/updateBlog/UpdateBlog")),
        loader: ({ params }) =>
          load(`/allposts/${params.id}`),
      },
      {
        path: "/allblogs",
        lazy: page(() => import("../pages/allBlogs/AllBlogs")),
        loader: () => load(postsPath()),
      },
      {
        path: "/featured",
        lazy: page(() => import("../pages/featured/Featured")),
        loader: () => load("/allposts"),
      },
      {
        path: "/wishlist",
        lazy: privatePage(() => import("../pages/wishlist/Wishlist")),
      },

      {
        path: "/register",
        lazy: page(() => import("../pages/register/Register")),
      },
      {
        path: "/profile",
        lazy: privatePage(() => import("../pages/profile/Profile")),
      },
      {
        path: "/login",
        lazy: page(() => import("../pages/login/Login")),
      },
      {
        path: "/allposts/:id", // Add the new route for post detail
        lazy: privatePage(() => import("../pages/postDetail/PostDetail")),
        loader: ({ params }) =>
          load(`/allposts/${params.id}`),
          
      },  
      {
        path: "/comment",
        lazy: privatePage(() => import("../pages/postDetail/Comment")),
        loader: () => load("/comment"),
      },     
        ],
      },
    ],
  },
]);

export default router;
