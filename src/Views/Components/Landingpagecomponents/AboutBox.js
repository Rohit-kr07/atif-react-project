import React from "react";
import { AboutBoxStyle } from "../../../Styles/AboutBoxStyle";

const AboutBox = () => {
    return (
        <div id="about" style={AboutBoxStyle.box3}>

            <h1 style={AboutBoxStyle.abt}>
                About This Project
            </h1>

            <p>
                This comprehensive template is designed for students and
                developers to practice modern web fundamentals-responsive
                layouts, accessible forms, client-side state management,
                and component architecture-without any frameworks or
                complex build processes.
            </p>

            <br />

            <p style={AboutBoxStyle.bx3}>
                Single-file pages you can open directly in any modern browser
            </p>

            <p style={AboutBoxStyle.bx3}>
                Single-file pages you can open directly in any modern browser
            </p>

            <p style={AboutBoxStyle.bx3}>
                Single-file pages you can open directly in any modern browser
            </p>

            <p style={AboutBoxStyle.bx3}>
                Single-file pages you can open directly in any modern browser
            </p>

            <p style={AboutBoxStyle.bx3}>
                Single-file pages you can open directly in any modern browser
            </p>

            <p style={AboutBoxStyle.bx3}>
                Single-file pages you can open directly in any modern browser
            </p>

        </div>
    );
};

export default AboutBox;