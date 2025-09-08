import AI_Based_Exam_Prep from "@/pages/AI_Based_Exam_Prep";
import AI_Resume_Analysis from "@/pages/AI_Resume_Analysis";
import Forgetpassword from "@/pages/Forgetpassword";
import Home from "@/pages/Home";
import Job_Filter from "@/pages/Job_Filter";
import Login from "@/pages/Login";
import Mentor from "@/pages/Mentor";
import SignUp from "@/pages/SignUp";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const AppRoutes = () => {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/job-filter" element={<Job_Filter />} />
        <Route path="/ai-resume-analysis" element={<AI_Resume_Analysis />} />
        <Route path="/mentor" element={<Mentor />} />
        <Route path="/ai-based-exam-prep" element={<AI_Based_Exam_Prep />} />
        <Route path="/log-in" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/forget-password" element={<Forgetpassword />} />
      </Routes>
  );
};

export default AppRoutes;
