import "./assets/tailwind.css";
import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

// Guest Page
const GuestHome = React.lazy(() => import("./page/GuestHome"));

// Admin Pages
const Dashboard = React.lazy(() => import("./page/Dashboard"));
const Orders = React.lazy(() => import("./page/Orders"));
const Customers = React.lazy(() => import("./page/Customers"));
const NotFound = React.lazy(() => import("./page/NotFound"));

// Auth Pages
const Login = React.lazy(() => import("./page/auth/Login"));
const Register = React.lazy(() => import("./page/auth/Registrasi"));
const Forgot = React.lazy(() => import("./page/auth/Forgot"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>

        {/* Guest Landing Page */}
        <Route path="/" element={<GuestHome />} />

        {/* Dashboard Admin */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
        </Route>

        {/* Auth Layout */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registrasi" element={<Register />} />
          <Route path="/forgot" element={<Forgot />} />
        </Route>

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Suspense>
  );
}

export default App;