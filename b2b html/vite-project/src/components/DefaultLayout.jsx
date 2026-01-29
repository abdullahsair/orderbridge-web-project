import { Navigate, Outlet } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProvider";
import React, { useEffect } from "react";
import axiosClient from "../axios-client";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Toast from "./Toast";

export default function DefaultLayout() {
  const { user, token, setUser, setToken } = useStateContext();

  if (!token) {
    return <Navigate to="/login" />;
  }

  const onLogout = (ev) => {
    ev.preventDefault();
    axiosClient.post("/auth/logout").then(() => {
      setUser({});
      setToken(null);
    });
  };

  useEffect(() => {
    axiosClient.get("/user").then(({ data }) => {
      setUser(data);
    });
  }, []);

  return (
    <div id="defaultLayout">
      <Navbar />
      <main id="main" tabIndex="-1">
        <div className="content">
             {/* Optional: Show user info bar if needed, or rely on Navbar */}
            <div style={{padding: '1rem', background: '#f0f0f0', display: 'flex', justifyContent: 'space-between'}}>
                <span>Welcome, {user.first}</span>
                <a href="#" onClick={onLogout} className="btn-logout">Logout</a>
            </div>
            <Outlet />
        </div>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
