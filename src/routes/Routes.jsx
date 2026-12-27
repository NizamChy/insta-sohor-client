// Routes.jsx file 

import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/home/Home";
import ErrorPage from "../pages/errorPage/ErrorPage";
import Login from "../pages/login/Login";
import Register from "../pages/register/Register";
import AddBlog from "../pages/addBlog/AddBlog";
import AllBlogs from "../pages/allBlogs/AllBlogs";
import Featured from "../pages/featured/Featured";
import Wishlist from "../pages/wishlist/Wishlist";
import PostDetail from "../pages/postDetail/PostDetail";
import UpdateBlog from "../pages/updateBlog/UpdateBlog";
import PrivateRoute from "./PrivateRoute";
import Comment from "../pages/postDetail/Comment";
import Profile from "../pages/profile/Profile";
import { load } from "../api";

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
        loader: () => load("/allposts").catch(() => null),
      },
      {
        path: "/addblog",
        element: <PrivateRoute><AddBlog></AddBlog></PrivateRoute>,
      },
      {
        path: "/updateblog/:id",
        element: <PrivateRoute><UpdateBlog></UpdateBlog></PrivateRoute>,
        loader: ({ params }) =>
          load(`/allposts/${params.id}`),
      },
      {
        path: "/allblogs",
        element: <AllBlogs></AllBlogs>,
        loader: () => load("/allposts"),
      },
      {
        path: "/featured",
        element: <Featured></Featured>,
        loader: () => load("/allposts"),
      },
      {
        path: "/wishlist",
        element: <PrivateRoute><Wishlist></Wishlist></PrivateRoute>,
      },

      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/profile",
        element: <PrivateRoute><Profile></Profile></PrivateRoute>,
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/allposts/:id", // Add the new route for post detail
        element: <PrivateRoute><PostDetail></PostDetail></PrivateRoute>,
        loader: ({ params }) =>
          load(`/allposts/${params.id}`),
          
      },  
      {
        path: "/comment",
        element: <PrivateRoute>   <Comment></Comment>     </PrivateRoute>,
        loader: () => load("/comment"),
      },     
        ],
      },
    ],
  },
]);

export default router;
