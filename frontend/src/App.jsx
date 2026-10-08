import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Navbar from "./Components/Navbar";
const Login = lazy(()=>import("./Pages/Login"));
const Register = lazy(()=>import("./Pages/Register"));
const Dashboard = lazy(()=>import("./Pages/Dashboard"));
const Applications = lazy(()=>import("./Pages/Applications"));
const AddApplication = lazy(()=>import( "./Pages/AddApplication"));
const ApplicationDetails = lazy(()=>import("./Pages/ApplicationDetails"));
const EditApplication = lazy(()=>import("./Pages/EditApplication"));
const Profile= lazy(()=>import("./Pages/Profile"));
const Settings = lazy(()=>import("./Pages/Settings"));
const NotFound = lazy(()=>import("./Pages/NotFound"));

function App() {
    return (
      
        <BrowserRouter>
          <Navbar></Navbar>

          <Suspense fallback={<div>Loading.....</div>}>
            <Routes>

                <Route path="/" element={<Dashboard />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route
                    path="/applications"
                    element={<Applications />}
                />

                <Route
                    path="/applications/add"
                    element={<AddApplication />}
                />

                <Route
                    path="/applications/:id"
                    element={<ApplicationDetails />}
                />

                <Route
                    path="/applications/edit/:id"
                    element={<EditApplication />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />

                <Route
                    path="/settings"
                    element={<Settings />}
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;