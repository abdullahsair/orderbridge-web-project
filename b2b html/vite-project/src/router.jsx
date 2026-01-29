import { createBrowserRouter, Navigate } from "react-router-dom";
import DefaultLayout from "./components/DefaultLayout";
import GuestLayout from "./components/GuestLayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Import existing pages
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import VendorDashboard from "./pages/VendorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home"; // Assumed existing
// Add other imports as needed (Cart, Checkout, etc)

/* 
  Ideally Home should be accessible to everyone? 
  Or only logged in? 
  For B2B, usually some parts are public.
  Let's assume:
  - Public: Login, Signup, Landing (maybe)
  - Protected: Products, Orders, Dashboards
*/

const router = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/products" />, // Redirect to products or home
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/orders",
        element: <Orders />,
      },
      {
        path: "/vendor/dashboard",
        element: <VendorDashboard />,
      },
      {
        path: "/admin/dashboard",
        element: <AdminDashboard />,
      },
      // Add other protected routes here
    ],
  },
  {
    path: "/",
    element: <GuestLayout />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
    ],
  },
  {
    path: "*",
    element: <div>404 - Not Found</div>,
  },
]);

export default router;
