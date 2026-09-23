import { Routes, Route } from "react-router-dom";

import Home from "../pages/public/Home";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

import Rooms from "../pages/guest/Rooms";
import RoomDetails from "../pages/guest/RoomDetails";
import Reservation from "../pages/guest/Reservation";
import Confirmation from "../pages/guest/Confirmation";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* AUTH */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* GUEST */}
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/rooms/:id" element={<RoomDetails />} />
      <Route path="/reserve/:id" element={<Reservation />} />
      <Route path="/confirmation/:id" element={<Confirmation />} />
    </Routes>
  );
}