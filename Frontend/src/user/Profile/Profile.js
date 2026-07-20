import { useEffect, useState } from "react";

import UserSidebar from "../../components/UserSidebar/UserSidebar";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

import {
    getProfile,
    updateProfile,
    changePassword
} from "../../services/userService";

import "./Profile.css";


function Profile() {

    const userId =
        localStorage.getItem("userId");


    const [profile, setProfile] = useState({

        name: "",
        email: "",
        phone: ""

    });


    const [passwordData, setPasswordData] = useState({

        currentPassword: "",
        newPassword: ""

    });


    useEffect(() => {

        const loadProfile = async () => {

            try {

                const response =
                    await getProfile(userId);


                setProfile({

                    name:
                        response.data.name,

                    email:
                        response.data.email,

                    phone:
                        response.data.phone

                });

            }
            catch (error) {

                console.log(
                    "Profile Error:",
                    error
                );

                alert(
                    "Unable to load profile"
                );

            }

        };


        loadProfile();

    }, [userId]);


    const handleChange = (e) => {

        setProfile({

            ...profile,

            [e.target.name]:
                e.target.value

        });

    };


    const handlePasswordChange = (e) => {

        setPasswordData({

            ...passwordData,

            [e.target.name]:
                e.target.value

        });

    };


    const handleUpdate = async () => {

        try {

            await updateProfile(

                userId,

                {

                    name:
                        profile.name,

                    phone:
                        profile.phone

                }

            );


            alert(
                "Profile Updated Successfully"
            );

        }
        catch (error) {

            console.log(
                "Update Error:",
                error
            );

            alert(
                "Update Failed"
            );

        }

    };


    const handleChangePassword = async () => {

        if (
            !passwordData.currentPassword
            ||
            !passwordData.newPassword
        ) {

            alert(
                "Please fill all password fields"
            );

            return;

        }


        if (
            passwordData.newPassword.length < 6
        ) {

            alert(
                "New password must be at least 6 characters"
            );

            return;

        }


        try {

            const response =
                await changePassword(

                    userId,

                    passwordData

                );


            alert(
                response.data.message
            );


            setPasswordData({

                currentPassword: "",

                newPassword: ""

            });

        }
        catch (error) {

            console.log(
                "Password Error:",
                error
            );


            alert(

                error.response?.data?.message

                ||

                "Password Change Failed"

            );

        }

    };


    return (

        <div
            className="dashboard"
        >

            <UserSidebar />


            <div
                className="content"
            >

                <UserNavbar />


                <div
                    className="profile-page"
                >

                    <h2>
                        👤 My Profile
                    </h2>


                    <div
                        className="profile-sections"
                    >


                        {/* =========================
                            PERSONAL INFORMATION
                        ========================= */}

                        <div
                            className="profile-card"
                        >

                            <h3>
                                Personal Information
                            </h3>


                            <label>
                                Name
                            </label>


                            <input

                                type="text"

                                name="name"

                                value={
                                    profile.name
                                }

                                onChange={
                                    handleChange
                                }

                            />


                            <label>
                                Email
                            </label>


                            <input

                                type="email"

                                value={
                                    profile.email
                                }

                                readOnly

                            />


                            <label>
                                Phone
                            </label>


                            <input

                                type="text"

                                name="phone"

                                value={
                                    profile.phone
                                }

                                onChange={
                                    handleChange
                                }

                            />


                            <button
                                onClick={
                                    handleUpdate
                                }
                            >

                                Update Profile

                            </button>

                        </div>


                        {/* =========================
                            CHANGE PASSWORD
                        ========================= */}

                        <div
                            className=
                            "profile-card password-card"
                        >

                            <h3>
                                🔐 Change Password
                            </h3>


                            <label>
                                Current Password
                            </label>


                            <input

                                type="password"

                                name="currentPassword"

                                placeholder=
                                "Enter current password"

                                value={
                                    passwordData.currentPassword
                                }

                                onChange={
                                    handlePasswordChange
                                }

                            />


                            <label>
                                New Password
                            </label>


                            <input

                                type="password"

                                name="newPassword"

                                placeholder=
                                "Enter new password"

                                value={
                                    passwordData.newPassword
                                }

                                onChange={
                                    handlePasswordChange
                                }

                            />


                            <button

                                className=
                                "change-password-btn"

                                onClick={
                                    handleChangePassword
                                }

                            >

                                Change Password

                            </button>

                        </div>


                    </div>

                </div>

            </div>

        </div>

    );

}


export default Profile;