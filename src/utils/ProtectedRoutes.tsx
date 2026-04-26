import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { AUTH_TOKEN_KEY } from "@/constants/authStorage";
const ProtectedRoutes = () => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);

  return (
    <>
      {token ? <Outlet /> : <Navigate to="/login" />}
    </>
  )
}

export default ProtectedRoutes