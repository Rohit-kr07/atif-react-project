import React from "react";
import { Link } from "react-router-dom";

import Navbutton from "./Navbutton";
import { Navbuttonstyle } from "../../../Styles/Navbuttonstyle";
import { Footerstyle } from "../../../Styles/Footerstyle";

const Footer = () => {
    return (
        <div style={Navbuttonstyle.container}>

            <h4 style={Footerstyle.heading}>
                © 2025 WebTech Practice. Built for learning and growth.
            </h4>

            <div style={Navbuttonstyle.box1}>

                <Navbutton label="About" onClick={() => {
                    document.getElementById("about").scrollIntoView({behavior: "smooth", block:"center"})
                }} />

                <Navbutton label="Services" onClick={() => {
                    document.getElementById("whatsinclude").scrollIntoView({behavior: "smooth"})
                }} />

                <Navbutton label="Theme" />

                <Link to="/loginpage">
                    <Navbutton label="Login" />
                </Link>

                <Link to="/signuppage">
                    <Navbutton label="SignUp" filled={true} />
                </Link>

            </div>

        </div>
    );
};

export default Footer;