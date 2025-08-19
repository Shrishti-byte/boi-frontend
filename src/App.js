import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplashScreen from "./screens/SplashScreen";
import LoginPage from "./screens/LoginPage";
import EnterMobile from "./screens/EnterMobile";
import LoginPin from "./screens/LoginPin";
import Home from "./screens/Home";
import Mpassbook from "./screens/mPassbook";
import MyAccount from "./screens/MyAccount";
import SidebarLayout from "./components/SidebarLayout";

function App() {
  return (
    <Router>
      <Routes>
        {/* Without Sidebar */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/enter-mobile" element={<EnterMobile />} />
        <Route path="/login-pin" element={<LoginPin />} />

        {/* With Sidebar */}
        <Route element={<SidebarLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/mpassbook" element={<Mpassbook />} />
          <Route path="/my-account" element={<MyAccount />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
