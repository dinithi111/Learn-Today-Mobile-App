import { Routes, Route } from "react-router-native";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Singup";
import AddCourseDetails from "./AddCourseDetails";

export default function Layout() {
  return (
      <Routes>
     
        
        <Route path={'/home'} element={< Home />} />
        <Route path={'/'} element={< Login />} />
        <Route path={'/singup'} element={< Signup />} />
        <Route path={'/post'} element={< AddCourseDetails />} />
       
      </Routes>
  );
}


