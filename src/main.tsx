import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AppLoginScreen from './App.tsx';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SignUpScreen from './signUp.tsx';
import DashboardScreen from './auth/dashboard.tsx';
import AddStaffDetails from './auth/addStaffDetails.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<AppLoginScreen />} />
        <Route path='/signUp' element={<SignUpScreen />} />
        <Route path='/dashboard' element={<DashboardScreen />} />
        <Route path='/staffDetails' element={<DashboardScreen />} />
        <Route path='/addStaffDetails' element={<AddStaffDetails />} />
        <Route path='/staffAttendance' element={<DashboardScreen />} />
        <Route path='/settings' element={<DashboardScreen />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
