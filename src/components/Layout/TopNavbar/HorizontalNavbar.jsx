"use client";

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@mui/material";

const HorizontalNavbar = () => {
  const location = useLocation(); // Get current location/pathname
  const isActiveLink = (path) => (location.pathname === path ? "active" : "");

  return (
    <>
      <div className="horizontal-navbar-area">
        <div className="accordion">
          {/* Max 7 accordion-item in this list */}
          <div className="accordion-item megamenu">
            <Button type="button" className="accordion-button">
              <i className="material-symbols-outlined">dashboard</i>
              <span className="title" style={{ lineHeight: 1 }}>
                Dashboard
              </span>
              <span className="trezo-badge">25</span>
            </Button>
            <div className="accordion-body border-radius">
              <ul className="sidebar-sub-menu">
                <li className="sidemenu-item">
                  <Link
                    to="/dashboard/crm/"
                    className={`sidemenu-link border-radius ${isActiveLink(
                      "/dashboard/crm/"
                    )}`}
                  >
                    CRM
                  </Link>
                </li>
                
              </ul>
            </div>
          </div>

          
          <div className="accordion-item border-radius border-0">
            <Button type="button" className="accordion-button">
              <i className="material-symbols-outlined">layers</i>
              <span className="title" style={{ lineHeight: 1 }}>
                Pages
              </span>
            </Button>
            <div className="accordion-body border-radius">
              <ul className="sidebar-sub-menu">
               

                <li className="sidemenu-item">
                  <Button
                    type="button"
                    className="accordion-button with-icon border-radius"
                  >
                    <i className="material-symbols-outlined">handshake</i>
                    <span className="title" style={{ lineHeight: 1 }}>
                      CRM
                    </span>
                  </Button>
                  <div className="accordion-body border-radius">
                    <ul className="sidebar-sub-menu">
                      <li className="sidemenu-item">
                        <Link
                          to="/crm/contacts"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/crm/contacts"
                          )}`}
                        >
                          Contacts
                        </Link>
                      </li>
                      <li className="sidemenu-item">
                        <Link
                          to="/crm/customers"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/crm/customers"
                          )}`}
                        >
                          Customers
                        </Link>
                      </li>
                      <li className="sidemenu-item">
                        <Link
                          to="/crm/leads"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/crm/leads"
                          )}`}
                        >
                          Leads
                        </Link>
                      </li>
                      <li className="sidemenu-item">
                        <Link
                          to="/crm/deals"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/crm/deals"
                          )}`}
                        >
                          Deals
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="accordion-item border-radius border-0">
            <Button type="button" className="accordion-button">
              <i className="material-symbols-outlined">token</i>
              <span className="title" style={{ lineHeight: 1 }}>
                Modules
              </span>
            </Button>
            <div className="accordion-body border-radius">
              <ul className="sidebar-sub-menu">
          
                <li className="sidemenu-item">
                  <Button
                    type="button"
                    className="accordion-button with-icon border-radius"
                  >
                    <i className="material-symbols-outlined">lock_open</i>
                    <span className="title" style={{ lineHeight: 1 }}>
                      Authentication
                    </span>
                  </Button>
                  <div className="accordion-body border-radius">
                    <ul className="sidebar-sub-menu">
                      <li className="sidemenu-item">
                        <a
                          href="/authentication/sign-in/"
                          className="sidemenu-link border-radius"
                        >
                          Sign In
                        </a>
                      </li>
                      <li className="sidemenu-item">
                        <a
                          href="/authentication/sign-up/"
                          className="sidemenu-link border-radius"
                        >
                          Sign Up
                        </a>
                      </li>
                      <li className="sidemenu-item">
                        <a
                          href="/authentication/forgot-password/"
                          className="sidemenu-link border-radius"
                        >
                          Forgot Password
                        </a>
                      </li>
                      <li className="sidemenu-item">
                        <a
                          href="/authentication/reset-password/"
                          className="sidemenu-link border-radius"
                        >
                          Reset Password
                        </a>
                      </li>
                      <li className="sidemenu-item">
                        <a
                          href="/authentication/confirm-email/"
                          className="sidemenu-link border-radius"
                        >
                          Confirm Email
                        </a>
                      </li>
                      <li className="sidemenu-item">
                        <a
                          href="/authentication/lock-screen/"
                          className="sidemenu-link border-radius"
                        >
                          Lock Screen
                        </a>
                      </li>
                      <li className="sidemenu-item">
                        <a
                          href="/authentication/logout/"
                          className="sidemenu-link border-radius"
                        >
                          Logout
                        </a>
                      </li>
                    </ul>
                  </div>
                </li>

                <li className="sidemenu-item">
                  <Link
                    to="/notifications"
                    className={`sidemenu-link with-icon border-radius ${isActiveLink(
                      "/notifications"
                    )}`}
                  >
                    <i className="material-symbols-outlined">notifications</i>
                    <span className="title" style={{ lineHeight: 1 }}>
                      Notifications
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="accordion-item border-radius border-0">
            <Button type="button" className="accordion-button">
              <i className="material-symbols-outlined">open_run</i>
              <span className="title" style={{ lineHeight: 1 }}>
                Others
              </span>
            </Button>
            <div className="accordion-body border-radius">
              <ul className="sidebar-sub-menu">
                <li className="sidemenu-item">
                  <Link
                    to="/my-profile"
                    className={`sidemenu-link with-icon border-radius ${isActiveLink(
                      "/my-profile"
                    )}`}
                  >
                    <i className="material-symbols-outlined">account_circle</i>
                    <span className="title" style={{ lineHeight: 1 }}>
                      My Profile
                    </span>
                  </Link>
                </li>

                <li className="sidemenu-item">
                  <Button
                    type="button"
                    className="accordion-button with-icon border-radius"
                  >
                    <i className="material-symbols-outlined">settings</i>
                    <span className="title" style={{ lineHeight: 1 }}>
                      Settings
                    </span>
                  </Button>
                  <div className="accordion-body border-radius">
                    <ul className="sidebar-sub-menu">
                      <li className="sidemenu-item">
                        <Link
                          to="/settings/account-settings"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/settings/account-settings"
                          )}`}
                        >
                          Account Settings
                        </Link>
                      </li>
                      <li className="sidemenu-item">
                        <Link
                          to="/settings/change-password"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/settings/change-password"
                          )}`}
                        >
                          Change Password
                        </Link>
                      </li>
                      <li className="sidemenu-item">
                        <Link
                          to="/settings/connections"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/settings/connections"
                          )}`}
                        >
                          Connections
                        </Link>
                      </li>
                      <li className="sidemenu-item">
                        <Link
                          to="/settings/privacy-policy"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/settings/privacy-policy"
                          )}`}
                        >
                          Privacy Policy
                        </Link>
                      </li>
                      <li className="sidemenu-item">
                        <Link
                          to="/settings/terms-conditions"
                          className={`sidemenu-link border-radius ${isActiveLink(
                            "/settings/terms-conditions"
                          )}`}
                        >
                          Terms & Conditions
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>

              

                <li className="sidemenu-item">
                  <a
                    href="/authentication/logout/"
                    className={`sidemenu-link with-icon border-radius ${isActiveLink(
                      "/authentication/logout/"
                    )}`}
                  >
                    <i className="material-symbols-outlined">logout</i>
                    <span className="title" style={{ lineHeight: 1 }}>
                      Logout
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HorizontalNavbar;
