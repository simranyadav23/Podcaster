import React from 'react';
import { useEffect } from "react";
import { BrowserRouter as Router , Routes , Route} from "react-router-dom";
import axios from "axios";



import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";  
import Signup from "./pages/Signup"; 
import Login from "./pages/Login.jsx"; 
import Categories from "./pages/Categories.jsx";
import Profile from "./pages/Profile.jsx";
import ErrorPage from "./pages/ErrorPage";
import { useDispatch } from 'react-redux';
import { authActions } from './store/auth.js';
import AddPodcast from './pages/AddPodcast.jsx';
import AllPodcasts from "./pages/AllPodcasts.jsx";
import CategoriesPage from './pages/CategoriesPage.jsx';
import DescriptionPage from "./pages/DescriptionPage.jsx";



const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
  const fetchData = async () => {
     try {
        const res = await axios.get("http://localhost:1000/api/v1/check-cookie", {
          withCredentials: true,
        });

        console.log("👉 check-cookie response:", res.data);

        // ✅ Correct condition
        if (res.data.message === true) {
          console.log("✅ Cookie valid → logging in");
          dispatch(authActions.login());
        } else {
          console.log("❌ Cookie invalid → staying logged out");
          dispatch(authActions.logout());

          // ⚠️ FOR TEST ONLY: force login
          // console.log("⚠️ Forcing login just for testing UI...");
          // dispatch(authActions.login());
        }
      } catch (error) {
        console.error("Error in check-cookie:", error);
      }
  };

  fetchData();
}, [dispatch]);


  return (
    <Router>
      <Routes>
        {/* Main layout with homepage inside */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path='categories' element={<Categories/>}/>
          <Route path="profile" element={<Profile />} />
          <Route path="add-podcast" element={<AddPodcast />} />
          <Route path="all-podcasts" element={<AllPodcasts />} />
          <Route path="categories/:cat" element={<CategoriesPage />} />
          <Route path="description/:id" element={<DescriptionPage />} />
        </Route>

        {/* Signup should be separate */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        

        {/* Catch-all for 404 */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Router>
  );
};
export default App;

