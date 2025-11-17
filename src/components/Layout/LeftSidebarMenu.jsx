import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary, {
  accordionSummaryClasses,
} from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&::before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor: "rgba(0, 0, 0, .03)",
  flexDirection: "row-reverse",
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]:
    {
      transform: "rotate(90deg)",
    },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(1),
  },
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(255, 255, 255, .05)",
  }),
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

const LeftSidebarMenu = ({ toggleActive }) => {
  const [expanded, setExpanded] = useState("panel1");
  const location = useLocation(); // Get current location/pathname

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  // Function to check if current pathname matches the link path
  const isActiveLink = (path) => (location.pathname === path ? "active" : "");

  // Enable the dark sidebar exclusively for the /dashboard/beauty-salon/ page URL.
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Only check or set the theme if we're on the beauty-salon page.
    if (location.pathname === "/dashboard/beauty-salon/") {
      const storedTheme = localStorage.getItem("beautySalonSidebarTheme");
      if (storedTheme) {
        setIsDark(storedTheme === "dark-theme");
      } else {
        // Default to dark theme and persist it in localStorage
        setIsDark(true);
        localStorage.setItem("beautySalonSidebarTheme", "dark-theme");
      }
    } else {
      // For other pages, do not use localStorage for the theme
      setIsDark(false);
    }
  }, [location.pathname]);

  return (
    <Box
      className={`leftSidebarDark hide-for-horizontal-nav ${
        location.pathname === "/dashboard/beauty-salon/" && isDark
          ? "dark-theme"
          : ""
      }`}
    >
      <Box className="left-sidebar-menu">
        <Box className="logo">
          <Link to="/dashboard/crm/">
            <img
              src="/images/logo-icon.svg"
              alt="logo-icon"
              width={26}
              height={26}
            />
            <Typography component={"span"}>Sysfo</Typography>
          </Link>
        </Box>

        <Box className="burger-menu" onClick={toggleActive}>
          <Typography component={"span"} className="top-bar"></Typography>
          <Typography component={"span"} className="middle-bar"></Typography>
          <Typography component={"span"} className="bottom-bar"></Typography>
        </Box>

        <Box className="sidebar-inner">
          <Box className="sidebar-menu">
            <Typography
              className="sub-title"
              sx={{
                display: "block",
                fontWeight: "500",
                textTransform: "uppercase",
              }}
            >
              MAIN
            </Typography>

             <Link
              to="/dashboard/crm/"
              className={`sidebar-menu-link ${isActiveLink("/dashboard/crm/")}`}
            >
              <i className="material-symbols-outlined">dashboard</i>
              <Typography component={"span"} className="title">
                Dashboard
              </Typography>
            </Link>

            {/* <Link to="/dashboard/crm">
              <Accordion
                expanded={expanded === "panel1"}
                onChange={handleChange("panel1")}
                className="mat-accordion"
              >
                <AccordionSummary
                  className="mat-summary"
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <i className="material-symbols-outlined">dashboard</i>
                  <Typography component={"span"} className="title">
                    Dashboard
                  </Typography>
                  <Typography component={"span"} className="Sysfo-badge">
                  30
                </Typography>
                </AccordionSummary>
              </Accordion>
            </Link> */}

            <Typography
              className="sub-title"
              sx={{
                display: "block",
                fontWeight: "500",
                textTransform: "uppercase",
              }}
            >
              PAGES
            </Typography>

            <Accordion
              expanded={expanded === "panel6"}
              onChange={handleChange("panel6")}
              className="mat-accordion"
            >
              <AccordionSummary
                className="mat-summary"
                aria-controls="panel6d-content"
                id="panel6d-header"
              >
                <i className="material-symbols-outlined">handshake</i>
                <Typography component={"span"} className="title">
                  CRM
                </Typography>
              </AccordionSummary>

              <AccordionDetails className="mat-details">
                <ul className="sidebar-sub-menu">
                  <li className="sidemenu-item">
                    <Link
                      to="/crm/contacts/"
                      className={`sidemenu-link ${isActiveLink(
                        "/crm/contacts/"
                      )}`}
                    >
                      Contacts
                    </Link>
                  </li>

                  <li className="sidemenu-item">
                    <Link
                      to="/crm/customers/"
                      className={`sidemenu-link ${isActiveLink(
                        "/crm/customers/"
                      )}`}
                    >
                      Customers
                    </Link>
                  </li>

                  <li className="sidemenu-item">
                    <Link
                      to="/crm/leads/"
                      className={`sidemenu-link ${isActiveLink("/crm/leads/")}`}
                    >
                      Leads
                    </Link>
                  </li>

                  <li className="sidemenu-item">
                    <Link
                      to="/crm/deals/"
                      className={`sidemenu-link ${isActiveLink("/crm/deals/")}`}
                    >
                      Deals
                    </Link>
                  </li>
                </ul>
              </AccordionDetails>
            </Accordion>

            <Typography
              className="sub-title"
              sx={{
                display: "block",
                fontWeight: "500",
                textTransform: "uppercase",
              }}
            >
              MODULES
            </Typography>

            <Accordion
              expanded={expanded === "panel28"}
              onChange={handleChange("panel28")}
              className="mat-accordion"
            >
              <AccordionSummary
                className="mat-summary"
                aria-controls="panel28d-content"
                id="panel28d-header"
              >
                <i className="material-symbols-outlined">lock_open</i>
                <Typography component={"span"} className="title">
                  Authentication
                </Typography>
              </AccordionSummary>

              <AccordionDetails className="mat-details">
                <ul className="sidebar-sub-menu">
                  <li className="sidemenu-item">
                    <a
                      href="/authentication/sign-in/"
                      className="sidemenu-link"
                    >
                      Sign In
                    </a>
                  </li>

                  <li className="sidemenu-item">
                    <a
                      href="/authentication/sign-up/"
                      className="sidemenu-link"
                    >
                      Sign Up
                    </a>
                  </li>

                  <li className="sidemenu-item">
                    <a
                      href="/authentication/forgot-password/"
                      className="sidemenu-link"
                    >
                      Forgot Password
                    </a>
                  </li>

                  <li className="sidemenu-item">
                    <a
                      href="/authentication/reset-password/"
                      className="sidemenu-link"
                    >
                      Reset Password
                    </a>
                  </li>

                  <li className="sidemenu-item">
                    <a
                      href="/authentication/confirm-email/"
                      className="sidemenu-link"
                    >
                      Confirm Email
                    </a>
                  </li>

                  <li className="sidemenu-item">
                    <a
                      href="/authentication/lock-screen/"
                      className="sidemenu-link"
                    >
                      Lock Screen
                    </a>
                  </li>

                  <li className="sidemenu-item">
                    <a href="/authentication/logout/" className="sidemenu-link">
                      Logout
                    </a>
                  </li>
                </ul>
              </AccordionDetails>
            </Accordion>

            <Link
              to="/blank-page/"
              className={`sidebar-menu-link ${isActiveLink("/blank-page/")}`}
            >
              <i className="material-symbols-outlined">content_copy</i>
              <Typography component={"span"} className="title">
                Blank Page
              </Typography>
            </Link>

            <Link
              to="/notifications/"
              className={`sidebar-menu-link ${isActiveLink("/notifications/")}`}
            >
              <i className="material-symbols-outlined">notifications</i>
              <Typography component={"span"} className="title">
                Notifications
              </Typography>
            </Link>

            <Typography
              className="sub-title"
              sx={{
                display: "block",
                fontWeight: "500",
                textTransform: "uppercase",
              }}
            >
              OTHERS
            </Typography>

            <Link
              to="/my-profile/"
              className={`sidebar-menu-link ${isActiveLink("/my-profile/")}`}
            >
              <i className="material-symbols-outlined">account_circle</i>
              <Typography component={"span"} className="title">
                My Profile
              </Typography>
            </Link>

            <Accordion
              expanded={expanded === "panel31"}
              onChange={handleChange("panel31")}
              className="mat-accordion"
            >
              <AccordionSummary
                className="mat-summary"
                aria-controls="panel31d-content"
                id="panel31d-header"
              >
                <i className="material-symbols-outlined">settings</i>
                <Typography component={"span"} className="title">
                  Settings
                </Typography>
              </AccordionSummary>

              <AccordionDetails className="mat-details">
                <ul className="sidebar-sub-menu">
                  <li className="sidemenu-item">
                    <Link
                      to="/settings/account-settings"
                      className={`sidemenu-link ${isActiveLink(
                        "/settings/account-settings"
                      )}`}
                    >
                      Account Settings
                    </Link>
                  </li>

                  <li className="sidemenu-item">
                    <Link
                      to="/settings/change-password/"
                      className={`sidemenu-link ${isActiveLink(
                        "/settings/change-password/"
                      )}`}
                    >
                      Change Password
                    </Link>
                  </li>

                  <li className="sidemenu-item">
                    <Link
                      to="/settings/connections/"
                      className={`sidemenu-link ${isActiveLink(
                        "/settings/connections/"
                      )}`}
                    >
                      Connections
                    </Link>
                  </li>

                  <li className="sidemenu-item">
                    <Link
                      to="/settings/privacy-policy/"
                      className={`sidemenu-link ${isActiveLink(
                        "/settings/privacy-policy/"
                      )}`}
                    >
                      Privacy Policy
                    </Link>
                  </li>

                  <li className="sidemenu-item">
                    <Link
                      to="/settings/terms-conditions/"
                      className={`sidemenu-link ${isActiveLink(
                        "/settings/terms-conditions/"
                      )}`}
                    >
                      Terms & Conditions
                    </Link>
                  </li>
                </ul>
              </AccordionDetails>
            </Accordion>

            <a href="/authentication/logout/" className="sidebar-menu-link">
              <i className="material-symbols-outlined">logout</i>
              <Typography component={"span"} className="title">
                Logout
              </Typography>
            </a>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LeftSidebarMenu;
