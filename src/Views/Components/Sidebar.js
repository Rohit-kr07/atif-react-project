
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Sidebarstyle } from "../../Styles/Sidebarstyle";

const Sidebar = () => {

    const location = useLocation();

    const user = JSON.parse(localStorage.getItem("user"));

    const firstName = user.firstName;
    const lastName = user.lastName;
    const email = user.email;

    const initials = firstName.charAt(0) + lastName.charAt(0);

    return (
        <div style={{ ...Sidebarstyle.box, height: "770px" }}>

            <div style={Sidebarstyle.demouser}>
                <div style={Sidebarstyle.du}>
                    {initials || "DU"}
                </div>

                <div>
                    <p style={Sidebarstyle.p1}>
                        {firstName} {lastName}
                    </p>

                    <p style={Sidebarstyle.p2}>
                        {email}
                    </p>
                </div>
            </div>

            <p style={Sidebarstyle.section}>DASHBOARD</p>

            <div style={Sidebarstyle.links}>

                <Link
                    to="/Overviewpage"
                    style={{
                        ...(location.pathname === "/Overviewpage"
                            ? Sidebarstyle.activeLink
                            : Sidebarstyle.link),
                        textDecoration: "none",
                    }}
                >
                    Overview
                </Link>

                <Link
                    to="/Profilepage"
                    style={{
                        ...(location.pathname === "/Profilepage"
                            ? Sidebarstyle.activeLink
                            : Sidebarstyle.link),
                        textDecoration: "none",
                        transition: "background-color 0.3s ease",
                    }}
                >
                    Profile settings
                </Link>

                <Link
                    to="/Securitypage"
                    style={{
                        ...(location.pathname === "/Securitypage"
                            ? Sidebarstyle.activeLink
                            : Sidebarstyle.link),
                        textDecoration: "none",
                    }}
                >
                    Security
                </Link>

                <Link
                    to="/Notificationpage"
                    style={{
                        ...(location.pathname === "/Notificationpage"
                            ? Sidebarstyle.activeLink
                            : Sidebarstyle.link),
                        textDecoration: "none",
                    }}
                >
                    Notifications
                </Link>

            </div>

            <p style={Sidebarstyle.section}>QUICK ACTION</p>

            <Link
                to="/HelpSupportpage"
                style={{
                    ...Sidebarstyle.quickLink,
                    textDecoration: "none",
                }}
            >
                Help &amp; Support
            </Link>

            <p style={Sidebarstyle.account}>ACCOUNT</p>

            <Link
                to="/loginpage"
                style={{
                    ...Sidebarstyle.signout,
                    textDecoration: "none",
                }}
            >
                Sign out
            </Link>

        </div>
    );
};

export default Sidebar;
