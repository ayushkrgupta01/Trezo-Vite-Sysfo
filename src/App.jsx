import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import LeftSidebarMenu from "./components/Layout/LeftSidebarMenu.jsx";
import Footer from "./components/Layout/Footer";
import TopNavbar from "./components/Layout/TopNavbar";
import ScrollToTop from "./components/Layout/ScrollToTop";

// Authentication Pages
import SignIn from "./pages/authentication/SignIn";
import SignUp from "./pages/authentication/SignUp";
import ForgotPassword from "./pages/authentication/ForgotPassword.jsx";
import ResetPassword from "./pages/authentication/ResetPassword.jsx";
import ConfirmEmail from "./pages/authentication/ConfirmEmail.jsx";
import LockScreen from "./pages/authentication/LockScreen.jsx";
import Logout from "./pages/authentication/Logout.jsx";

// CRM Dashboard
import CRM from "./pages/dashboard/CRM";

// CRM Pages
import CrmContacts from "./pages/crm/CrmContacts";
import CrmCustomers from "./pages/crm/CrmCustomers";
import CrmLeads from "./pages/crm/CrmLeads";
import CrmDeals from "./pages/crm/CrmDeals";

// Profile
import MyProfile from "./pages/MyProfile.jsx";
import BlankPage from "./pages/BlankPage.jsx";
import Notifications from "./pages/Notifications.jsx";

// Settings
import AccountSettings from "./pages/settings/AccountSettings.jsx";
import ChangePassword from "./pages/settings/ChangePassword.jsx";
import Connections from "./pages/settings/Connections.jsx";
import PrivacyPolicy from "./pages/settings/PrivacyPolicy.jsx";
import TermsConditions from "./pages/settings/TermsConditions.jsx";

const App = () => {
  const [active, setActive] = useState(false);
  const location = useLocation();

  const toggleActive = () => {
    setActive(!active);
  };

  // Authentication pages that must open full screen
  const authPaths = [
    "/",
    "/authentication/sign-in/",
    "/authentication/sign-up/",
    "/authentication/forgot-password/",
    "/authentication/reset-password/",
    "/authentication/confirm-email/",
    "/authentication/lock-screen/",
    "/authentication/logout/",
  ];

  const isAuthPage = authPaths.includes(location.pathname);

  return (
    <div className={`main-wrapper-content ${active ? "active" : ""}`}>
      {/* Show layout ONLY if NOT authentication page */}
      {!isAuthPage && <TopNavbar toggleActive={toggleActive} />}
      {!isAuthPage && <LeftSidebarMenu toggleActive={toggleActive} />}

      <div className="main-content">
        <ScrollToTop />

        <Routes>
          {/* --- CRM Landing Page --- */}
          <Route path="/" element={<SignIn />} />

          {/* --- CRM Dashboard --- */}
          <Route path="/dashboard/crm/" element={<CRM />} />

          {/* --- CRM Module Pages --- */}
          <Route path="/crm/contacts/" element={<CrmContacts />} />
          <Route path="/crm/customers/" element={<CrmCustomers />} />
          <Route path="/crm/leads/" element={<CrmLeads />} />
          <Route path="/crm/deals/" element={<CrmDeals />} />

           {/* --- AUTH FULL PAGE ROUTES --- */}
          <Route path="/authentication/sign-in/" element={<SignIn />} />
          <Route path="/authentication/sign-up/" element={<SignUp />} />
          <Route
            path="/authentication/forgot-password/"
            element={<ForgotPassword />}
          />
          <Route path="/authentication/reset-password/" element={<ResetPassword />}/>
          <Route path="/authentication/confirm-email/" element={<ConfirmEmail />}/>
          <Route path="/authentication/lock-screen/" element={<LockScreen />} />
          <Route path="/authentication/logout/" element={<Logout />} />


          {/* --- CRM Bottom Pages --- */}
          <Route path="/my-profile/" element={<MyProfile />} />
          <Route path="/blank-page/" element={<BlankPage />} />
          <Route path="/notifications/" element={<Notifications />} />

          {/* Settings */}
          <Route
            path="/settings/account-settings/"
            element={<AccountSettings />}
          />
          <Route
            path="/settings/change-password/"
            element={<ChangePassword />}
          />
          <Route path="/settings/connections/" element={<Connections />} />
          <Route path="/settings/privacy-policy/" element={<PrivacyPolicy />} />
          <Route
            path="/settings/terms-conditions/"
            element={<TermsConditions />}
          />

          {/* --- Fallback --- */}
          <Route path="*" element={<CRM />} />
        </Routes>

        {/* Footer only if NOT auth page */}
        {!isAuthPage && <Footer />}
      </div>
    </div>
  );
};

export default App;
