import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { useLoading } from "../LoadingContext";
import Header from "./header/Header";
import Features from "./features/Features";
import Video from "./video/Video";
import SocialMedia from "./socialMedia/SocialMedia";
import AboutSectionOne from "./about/AboutSectionOne";
import AboutSectionTwo from "./about/AboutSectionTwo";
import Ecosystem from "./ecosystem/Ecosystem";
import { useEffect, useState } from "react";
import SignUp from "./auth/SignUp";
import Hero from "./home/Hero";
import Home from "./home/Home";
import { ToastContainer } from "react-toastify";
import Profile from "./profile/Profile";
import SignIn from "./auth/SignIn";
import { useAuthStore } from "./store/authStore";
import Startups from "./startup/Startups";
import CreateStartup from "./startup/CreateStartup";
import EditStartupPage from "./startupEdit/EditStartupPage";
import StartupSinglePage from "./startupView/StartupSinglePage";
import SingleUser from "./user/SingleUser";
import Investors from "./investor/Investors";
import UserStartups from "./startup/UserStartups";
import Radar from "./investor/Radar";
import Portfolio from "./investor/Portfolio";
import NotificationPage from "./notification/NotificationPage";
import NotificationDetail from "./notification/NotificationDetail";

function App() {
  const { setLoading } = useLoading();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalClose = () => {
    setIsModalOpen(false); // Modal'ı kapatma fonksiyonu
  };

  useEffect(() => {
    // setLoading(true);
    // setLoading(false) // Örneğin burada loading state'ini true yapabilirsiniz
  }, [setLoading]);

  const { role, isTokenExpired, isAuthenticated } = useAuthStore();
  console.log("isAuthenticated:", isAuthenticated);
  console.log("isTokenExpired:", isTokenExpired());

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route
          path="/about"
          element={
            <>
              <AboutSectionOne />
              <AboutSectionTwo />
            </>
          }
        />
        <Route path="/startups" element={<Startups />} />
        <Route path="/investors" element={<Investors />} />
        {/* <Route path="/edit-startup/:id" element={<EditStartupPage/>}/> */}
   
        <Route
          path="/notification/:id"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <NotificationDetail />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />{" "}
        <Route
          path="/notifications"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <NotificationPage />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route
          path="/investor-portfolio/:id"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <Portfolio />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route
          path="/radar"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <Radar />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route
          path="/user-startups/:id"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <UserStartups />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route
          path="/edit-startup/:id"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <EditStartupPage />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route
          path="/view-startup/:id"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <StartupSinglePage />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route
          path="/profile"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <Profile />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/singleuser/:id"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <SingleUser />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/create-startup"
          element={
            isAuthenticated && !isTokenExpired() ? (
              <CreateStartup />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
      <ToastContainer closeOnClick />
    </>
  );
}

export default App;
