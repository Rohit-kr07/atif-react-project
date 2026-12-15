import React, { useState } from "react";
import { SecurityStyle } from "../../Styles/Securitystyle";
import Input from "./InputComponent";

const Security = () => {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleClear = () => {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    const handleUpdate = () => {
        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (!currentPassword || !newPassword || !confirmPassword) {
            alert("Please fill all fields");
            return;
        }

        if (!savedUser) {
            alert("User account not found");
            return;
        }

        if (currentPassword !== savedUser.password) {
            alert("Current password is incorrect");
            return;
        }

        if (newPassword.length < 6) {
            alert("New password must be at least 6 characters");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("New password and confirm password do not match");
            return;
        }

        if (currentPassword === newPassword) {
            alert("New password must be different from current password");
            return;
        }

        savedUser.password = newPassword;

        localStorage.setItem("user", JSON.stringify(savedUser));

        alert("Password updated successfully!");

        handleClear();
    };

    return (
        <div style={SecurityStyle.box1}>
            <h2 style={SecurityStyle.security}>
                Security Settings
            </h2>

            <h3 style={SecurityStyle.smlsecurity}>
                Security Settings
            </h3>

            <p style={SecurityStyle.inst}>
                Keep your account secure by using a strong password and
                changing it regularly.
            </p>

            <div style={SecurityStyle.row1}>
                <label style={SecurityStyle.row1label}>
                    Current Password
                    <Input
                        type="password"
                        placeholder="Enter current password"
                        width="380px"
                        height="45px"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                </label>

                <label style={SecurityStyle.row1label}>
                    New Password
                    <Input
                        type="password"
                        placeholder="Minimum 6 characters"
                        width="380px"
                        height="45px"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                </label>
            </div>

            <div style={SecurityStyle.row2}>
                <label style={SecurityStyle.row2label}>
                    Confirm New Password
                    <Input
                        type="password"
                        placeholder="Re-enter new password"
                        width="780px"
                        height="45px"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </label>
            </div>

            <div style={SecurityStyle.row3}>
                <div></div>

                <div style={SecurityStyle.gapp}>
                    <button
                        type="button"
                        style={SecurityStyle.btn1}
                        onClick={handleClear}
                    >
                        Clear
                    </button>

                    <button
                        type="button"
                        style={SecurityStyle.btn2}
                        onClick={handleUpdate}
                    >
                        Update Password
                    </button>
                </div>
            </div>

            <div style={SecurityStyle.lastline}></div>

            <h3 style={SecurityStyle.securityinfo}>
                Security Information
            </h3>

            <div style={SecurityStyle.threebox}>
                <div style={SecurityStyle.sml3box}>
                    <i
                        className="fa-regular fa-calendar"
                        style={SecurityStyle.icon}
                    ></i>

                    <p style={SecurityStyle.text2nd}>
                        Account created
                    </p>

                    <p style={SecurityStyle.date}>
                        21/07/2025
                    </p>
                </div>

                <div style={SecurityStyle.sml3box}>
                    <i
                        className="fa-regular fa-calendar"
                        style={SecurityStyle.icon}
                    ></i>

                    <p style={SecurityStyle.text2nd}>
                        Last password change
                    </p>

                    <p style={SecurityStyle.date}>
                        21/07/2025
                    </p>
                </div>

                <div style={SecurityStyle.sml3box}>
                    <i
                        className="fa-solid fa-shield-halved"
                        style={SecurityStyle.icon}
                    ></i>

                    <p style={SecurityStyle.text2nd}>
                        Account security
                    </p>

                    <p style={SecurityStyle.date}>
                        Password protected
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Security;