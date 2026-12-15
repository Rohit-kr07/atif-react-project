
import React, { useState } from "react";
import { AuthFlowBoxStyle } from "../../../Styles/AuthFlowBoxStyle";

const AuthFlowBox = () => {

    const [slide, setSlide] = useState(1);

    const nextSlide = () => {
        if (slide === 3) {
            setSlide(1);
        } else {
            setSlide(slide + 1);
        }
    };

    const previousSlide = () => {
        if (slide === 1) {
            setSlide(3);
        } else {
            setSlide(slide - 1);
        }
    };

    return (
        <div style={AuthFlowBoxStyle.box2}>

            <div style={AuthFlowBoxStyle.inbox2}>

                <button
                    style={AuthFlowBoxStyle.btn4}
                    onClick={previousSlide}
                >
                    <i className="fa-solid fa-chevron-left"></i>
                </button>

                <div style={AuthFlowBoxStyle.newbx1}>

                    {slide === 1 && (
                        <>
                            <h2 style={AuthFlowBoxStyle.hdng}>
                                Complete Auth Flow 1
                            </h2>
                            <p style={AuthFlowBoxStyle.pp}>
                                Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.
                            </p>
                        </>
                    )}

                    {slide === 2 && (
                        <>
                            <h2 style={AuthFlowBoxStyle.hdng}>
                                Complete Auth Flow 2
                            </h2>
                            <p style={AuthFlowBoxStyle.pp}>
                                Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.
                            </p>
                        </>
                    )}

                    {slide === 3 && (
                        <>
                            <h2 style={AuthFlowBoxStyle.hdng}>
                                Complete Auth Flow 3
                            </h2>
                            <p style={AuthFlowBoxStyle.pp}>
                                Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions.
                            </p>
                        </>
                    )}

                </div>

                <button
                    style={AuthFlowBoxStyle.btn5}
                    onClick={nextSlide}
                >
                    <i className="fa-solid fa-chevron-right"></i>
                </button>

            </div>

            <div style={AuthFlowBoxStyle.swipe}>

                <div style={slide === 1 ? AuthFlowBoxStyle.threeswipee : AuthFlowBoxStyle.threeswipe}></div>

                <div style={slide === 2 ? AuthFlowBoxStyle.threeswipee : AuthFlowBoxStyle.threeswipe}></div>

                <div style={slide === 3 ? AuthFlowBoxStyle.threeswipee : AuthFlowBoxStyle.threeswipe}></div>

            </div>

        </div>
    );
};

export default AuthFlowBox;
