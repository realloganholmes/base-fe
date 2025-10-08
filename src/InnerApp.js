import { useLocation } from 'react-router-dom';
import Dashboard from './Pages/Dashboard';
import PrivateRoute from './privateRoute';
import { AuthProvider } from "./Utilities/authContext";
import { Routes, Route } from "react-router-dom";
import Login from './Pages/Login';
import PrivacyPolicy from './Pages/Extra/PrivacyPolicy';
import TermsOfService from './Pages/Extra/TermsOfService';

function InnerApp() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <AuthProvider>
      {isHomePage ? (
        <Routes>
          <Route path="/" element={<Login />} />
        </Routes>
      ) : (
        <Routes>
          <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} elName="dashboard" />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy></PrivacyPolicy>} />
          <Route path="/terms-of-service" element={<TermsOfService></TermsOfService>} />
        </Routes>
      )}
    </AuthProvider>
  );
}

export default InnerApp;
