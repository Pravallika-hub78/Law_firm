import React, { useState } from 'react';
import LoginPage from "./pages/LoginPage";
import Dashboard from './pages/Dashboard';
import UserProfile from './pages/UserProfile';
import Cases from './pages/Cases';
import Hearings from './pages/Hearings';
import Tasks from './pages/Tasks';
import Documents from './pages/Documents';
import Evidence from './pages/Evidence';
import Clients from './pages/Clients';
import AI from './pages/AI';
import Billing from './pages/Billing';
import Admin from './pages/Usermanagement';
import AIChat from './pages/AIChat';
import Logout from './pages/LoginPage';
import NewCase from './pages/CreateNewCase';
import NewTask from './pages/NewTask';
import NewClient from './pages/LoginPage';
import NewHearing from './pages/LoginPage';
import NewInvoice from './pages/LoginPage';
import CaseDetails from './pages/CaseDetails';
import AIDrafting from './pages/AIDrafting';
import AuditLogs from'./pages/AuditLogs';
import VectorPage from "./components/VectorPage";
import HearingForm from "./pages/HearingForm";


import TodaysAgenda from './components/Dashboard/TodaysAgenda';
import { Routes, Route, Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const isLoggedIn = sessionStorage.getItem("isLoggedIn");

  return isLoggedIn ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path="/Case" element={<Cases />} />
        <Route path="/hearings" element={<Hearings />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/evidence" element={<Evidence />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/ai" element={<AI/>} />
        <Route path="/admin" element={<Admin/>} />
        <Route path="/aichat" element={<AIChat />} />
        <Route path="/loginpage" element={<Logout/>} />
        <Route path="/newcase" element={<NewCase />} />
        <Route path="/newtask" element={<NewTask />} />
        <Route path="/clients/new" element={<NewClient />} />
        <Route path="/hearings/new" element={<NewHearing />} />
        <Route path="/billing/new" element={<NewInvoice />} />
        <Route path="/casedetails" element={<CaseDetails />} />
        <Route path="/aidrafting" element={<AIDrafting />} />
        <Route path="/auditlogs" element={<AuditLogs />} />
        <Route path="/vectorpage" element={<VectorPage/>} />
        <Route path="/hearingform" element={<HearingForm/>} />

      </Routes>
  );
}

export default App;