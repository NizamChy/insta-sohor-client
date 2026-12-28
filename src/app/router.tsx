import type { ComponentType } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { Spinner } from "@/components/ui/states";
import { PrivateRoute } from "@/features/auth/PrivateRoute";
import HomePage from "@/features/feed/HomePage";
import { ErrorPage } from "./ErrorPage";
import { MainLayout } from "./MainLayout";

type Importer = () => Promise<{ default: ComponentType }>;

// Each page is downloaded when it is first visited.
const page = (path: string, load: Importer) => ({
  path,
  lazy: async () => ({ Component: (await load()).default }),
});

const privatePage = (path: string, load: Importer) => ({
  path,
  lazy: async () => {
    const { default: Page } = await load();
    return {
      element: (
        <PrivateRoute>
          <Page />
        </PrivateRoute>
      ),
    };
  },
});

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <Spinner />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: "/", element: <HomePage /> },
          // Addresses from the blog days lead to the feed.
          ...["/allblogs", "/featured", "/addblog"].map((path) => ({
            path,
            element: <Navigate to="/" replace />,
          })),
          page("/u/:username", () => import("@/features/profile/UserPage")),
          page("/login", () => import("@/features/auth/LoginPage")),
          page("/register", () => import("@/features/auth/RegisterPage")),
          privatePage("/allposts/:id", () => import("@/features/posts/PostDetailPage")),
          privatePage("/updateblog/:id", () => import("@/features/posts/EditPostPage")),
          privatePage("/wishlist", () => import("@/features/wishlist/WishlistPage")),
          privatePage("/profile", () => import("@/features/profile/ProfilePage")),
          privatePage("/settings", () => import("@/features/settings/SettingsPage")),
          privatePage("/comment", () => import("@/features/comments/AllCommentsPage")),
          privatePage("/admin", () => import("@/features/moderation/AdminPage")),
        ],
      },
    ],
  },
]);
