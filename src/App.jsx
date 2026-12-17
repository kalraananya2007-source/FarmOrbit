
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Lazy loading
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/login"));
const Register = lazy(() => import("./pages/Register"));

const Farmer = lazy(() => import("./components/farmer"));
const Profile = lazy(() => import("./components/profile"));
const Weather = lazy(() => import("./weather/weather"));
const CropRecommendations = lazy(() => import("./weather/croprec"));

const MyFarms = lazy(() => import("./pages/MyFarms"));
const AddCrop = lazy(() => import("./pages/AddCrop"));
const MyCrop = lazy(() => import("./pages/MyCrop"));
const ComingSoon = lazy(() => import("./pages/ComingSoon"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <>
      <Navbar />

      <Suspense
        fallback={
          <div className="loading">
            Loading page...
          </div>
        }
      >
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>

            <Route path="/farmer" element={<Farmer />} />
            <Route path="/farmer/profile" element={<Profile />} />

            <Route path="/weather" element={<Weather />} />
            <Route path="/my-farms" element={<MyFarms />} />

            <Route
              path="/crop-recommendation"
              element={<CropRecommendations />}
            />

            <Route path="/add-crop" element={<AddCrop />} />
            <Route path="/my-crops" element={<MyCrop />} />

            <Route path="/coming-soon" element={<ComingSoon />} />

          </Route>

          {/* 404 Page */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </Suspense>

      <Footer />
    </>
  );
}

export default App;
