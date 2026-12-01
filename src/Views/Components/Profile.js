
import React, { useState } from "react";
import { Profilestyle } from "../../Styles/Profilestyle";

const Profile = () => {

    const [fullname, setFullname] = useState("");
    const [dob, setDob] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [street, setStreet] = useState("");
    const [pincode, setPincode] = useState("");
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");
    const [github, setGithub] = useState("");

    const handleSave = (e) => {
        e.preventDefault();

        const fullnamepattern = /^[a-zA-Z]+(?:\s[a-zA-Z]+)*$/;

        if (!fullnamepattern.test(fullname)) {
            alert("Enter valid name");
            return;
        }

        if (dob === "") {
            alert("Enter your date of birth");
            return;
        }

        const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailpattern.test(email)) {
            alert("Enter valid email address");
            return;
        }

        const phonenopattern = /^\d{10}$/;

        if (!phonenopattern.test(phone)) {
            alert("Enter 10 digit phone number");
            return;
        }

        const streetpattern = /^[a-zA-Z0-9\s,.'-]{3,}$/;

        if (!streetpattern.test(street)) {
            alert("Enter your correct address");
            return;
        }

        const pincodepattern = /^[1-9][0-9]{5}$/;

        if (!pincodepattern.test(pincode)) {
            alert("Enter 6 digit pincode");
            return;
        }

        const citypattern = /^[a-zA-Z]+(?:[\s-][a-zA-Z]+)*$/;

        if (!citypattern.test(city)) {
            alert("Enter your city");
            return;
        }

        const countrypattern = /^[A-Z][a-zA-Z\s,.'-]{1,59}$/;

        if (!countrypattern.test(country)) {
            alert("Enter your country name");
            return;
        }

        const githubpattern = /^(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?)\/?$/i;

        if (!githubpattern.test(github)) {
            alert("Enter your valid github profile");
            return;
        }

        const user1 = {
            fullname: fullname,
            dateofbirthh: dob,
            email: email,
            phonenumber: phone,
            streetaddress: street,
            pincode: pincode,
            city: city,
            country: country,
            githubbb: github
        };

        localStorage.setItem("user", JSON.stringify(user1));

        console.log(user1);

        alert("Profile settings changed successfully!");
    };

    const handleCancel = () => {
        setFullname("");
        setDob("");
        setEmail("");
        setPhone("");
        setStreet("");
        setPincode("");
        setCity("");
        setCountry("");
        setGithub("");
    };

    return (
        <form style={Profilestyle.box1} onSubmit={handleSave} noValidate>

            <h2 style={Profilestyle.profile}>
                Profile Settings
            </h2>

            <h3 style={Profilestyle.prsnl}>
                Personal Information
            </h3>

            <div style={Profilestyle.row}>

                <label style={Profilestyle.label}>
                    Full name
                    <input
                        type="text"
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        placeholder="Demo User"
                        style={Profilestyle.input}
                    />
                </label>

                <label style={Profilestyle.label}>
                    Date of Birth
                    <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        style={Profilestyle.input}
                    />
                </label>

            </div>

            <div style={Profilestyle.row}>

                <label style={Profilestyle.label}>
                    Email Address
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="demo@gmail.com"
                        style={Profilestyle.input}
                    />
                </label>

                <label style={Profilestyle.label}>
                    Phone Number
                    <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9876543210"
                        style={Profilestyle.input}
                    />
                </label>

            </div>

            <h3 style={Profilestyle.address}>
                Address Information
            </h3>

            <label style={Profilestyle.streetLabel}>
                Street Address
            </label>

            <textarea
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                style={Profilestyle.textarea}
                placeholder="Enter your complete address"
            />

            <div style={Profilestyle.row}>

                <label style={Profilestyle.label}>
                    PIN Code
                    <input
                        type="text"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="123456"
                        style={Profilestyle.input}
                    />
                </label>

                <label style={Profilestyle.label}>
                    City
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ranchi"
                        style={Profilestyle.input}
                    />
                </label>

            </div>

            <div style={Profilestyle.row}>

                <label style={Profilestyle.label}>
                    Country
                    <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="India"
                        style={Profilestyle.input}
                    />
                </label>

                <label style={Profilestyle.label}>
                    GitHub Profile
                    <input
                        type="url"
                        value={github}
                        onChange={(e) => setGithub(e.target.value)}
                        placeholder="https://github.com/username"
                        style={Profilestyle.input}
                    />
                </label>

            </div>

            <div style={Profilestyle.button}>
                <div style={Profilestyle.gap}>

                    <button
                        type="button"
                        onClick={handleCancel}
                        style={Profilestyle.btn1}
                    >
                        Cancel changes
                    </button>

                    <button
                        type="submit"
                        style={Profilestyle.btn2}
                    >
                        Save Changes
                    </button>

                </div>
            </div>

        </form>
    );
};

export default Profile;
