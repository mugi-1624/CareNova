import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from './layouts/AuthLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { ForgotPassword } from './pages/ForgotPassword';
import { OTPVerification } from './pages/OTPVerification';
import { ResetPassword } from './pages/ResetPassword';
import { DashboardHome } from './pages/DashboardHome';
import { AIAssistantFullScreen } from './pages/AIAssistantFullScreen';
import { Profile } from './pages/Profile';
import { SymptomAnalyzer } from './pages/SymptomAnalyzer';
import { HealthAssessment } from './pages/HealthAssessment';
import { Monitoring } from './pages/Monitoring';
import { Medications } from './pages/Medications';
import { Appointments } from './pages/Appointments';
import { Emergency } from './pages/Emergency';
import { Reports } from './pages/Reports';
import { Challenges } from './pages/Challenges';
import { Wearables } from './pages/Wearables';
import { Analytics } from './pages/Analytics';
import { Timeline } from './pages/Timeline';
import { Settings } from './pages/Settings';
import { HealthPrediction } from './pages/HealthPrediction';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Authentication Routes */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="/auth/login" replace />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="forgot" element={<ForgotPassword />} />
          <Route path="otp" element={<OTPVerification />} />
          <Route path="reset" element={<ResetPassword />} />
        </Route>

        {/* Protected Dashboard Routes */}
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="symptoms" element={<SymptomAnalyzer />} />
          <Route path="assessment" element={<HealthAssessment />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="medication" element={<Medications />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="emergency" element={<Emergency />} />
          <Route path="reports" element={<Reports />} />
          <Route path="assistant" element={<AIAssistantFullScreen />} />
          <Route path="profile" element={<Profile />} />
          
          {/* Phase 3 Advanced Ecosystem */}
          <Route path="challenges" element={<Challenges />} />
          <Route path="wearables" element={<Wearables />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="prediction" element={<HealthPrediction />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
