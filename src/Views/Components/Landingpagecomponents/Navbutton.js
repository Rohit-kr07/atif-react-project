import React from "react";
import { Navbuttonstyle } from "../../../Styles/Navbuttonstyle";

const Navbutton = ({ label, filled = false, textColor = "white", onClick }) => {
    return (
        <button
            onClick={onClick}
            style={{
                ...Navbuttonstyle.btn,
                backgroundColor: filled ? "#4ECDC4" : "transparent",
                color: textColor,
            }}
        >
            {label}
        </button>
    );
};

export default Navbutton;