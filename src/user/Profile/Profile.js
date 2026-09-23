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

    const userId = localStorage.getItem("userId");


    // =====================================================
    // PROFILE DATA
    // =====================================================

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",

        dateOfBirth: "",
        age: "",
        gender: "",

        address: "",
        city: "",
        state: "",
        country: "",
        pincode: "",

        profilePhoto: ""
    });


    // =====================================================
    // ORIGINAL PROFILE
    // =====================================================

    const [originalProfile, setOriginalProfile] = useState({
        name: "",
        email: "",
        phone: "",

        dateOfBirth: "",
        age: "",
        gender: "",

        address: "",
        city: "",
        state: "",
        country: "",
        pincode: "",

        profilePhoto: ""
    });


    // =====================================================
    // EDIT MODE
    // =====================================================

    const [isEditing, setIsEditing] = useState(false);


    // =====================================================
    // IMAGE
    // =====================================================

    const [imagePreview, setImagePreview] = useState("");
    const [imageError, setImageError] = useState("");


    // =====================================================
    // PASSWORD
    // =====================================================

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: ""
    });


    // =====================================================
    // LOADING
    // =====================================================

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    // =====================================================
    // LOAD PROFILE
    // =====================================================

    useEffect(() => {

        const loadProfile = async () => {

            try {

                const response = await getProfile(userId);

                const data = response.data;

                const profileData = {

                    name: data.name || "",

                    email: data.email || "",

                    phone: data.phone || "",

                    dateOfBirth: data.dateOfBirth
                        ? data.dateOfBirth.substring(0, 10)
                        : "",

                    age: data.age ?? "",

                    gender: data.gender || "",

                    address: data.address || "",

                    city: data.city || "",

                    state: data.state || "",

                    country: data.country || "",

                    pincode: data.pincode || "",

                    profilePhoto: data.profilePhoto || ""
                };


                setProfile(profileData);

                setOriginalProfile(profileData);

                setImagePreview(
                    data.profilePhoto || ""
                );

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
            finally {

                setLoading(false);

            }

        };


        if (userId) {

            loadProfile();

        }

    }, [userId]);


    // =====================================================
    // INPUT CHANGE
    // =====================================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));

    };


    // =====================================================
    // PASSWORD INPUT CHANGE
    // =====================================================

    const handlePasswordChange = (e) => {

        const { name, value } = e.target;

        setPasswordData(prev => ({
            ...prev,
            [name]: value
        }));

    };


    // =====================================================
    // EDIT PROFILE
    // =====================================================

    const handleEdit = () => {

        setIsEditing(true);

        setImageError("");

    };


    // =====================================================
    // CANCEL EDIT
    // =====================================================

    const handleCancel = () => {

        setProfile(originalProfile);

        setImagePreview(
            originalProfile.profilePhoto || ""
        );

        setImageError("");

        setIsEditing(false);

    };


    // =====================================================
    // IMAGE CHANGE
    // =====================================================

    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) {

            return;

        }


        if (!file.type.startsWith("image/")) {

            setImageError(
                "Please select an image file"
            );

            return;

        }


        if (file.size > 2 * 1024 * 1024) {

            setImageError(
                "Image size must be less than 2 MB"
            );

            return;

        }


        setImageError("");


        const reader = new FileReader();


        reader.onloadend = () => {

            const base64Image = reader.result;

            setImagePreview(base64Image);

            setProfile(prev => ({
                ...prev,
                profilePhoto: base64Image
            }));

        };


        reader.readAsDataURL(file);

    };


    // =====================================================
    // REMOVE IMAGE
    // =====================================================

    const handleRemoveImage = () => {

        setImagePreview("");

        setProfile(prev => ({
            ...prev,
            profilePhoto: ""
        }));

        setImageError("");

    };


    // =====================================================
    // SAVE PROFILE
    // =====================================================

    const handleUpdate = async () => {

        try {

            setSaving(true);


            const updateData = {

                name: profile.name,

                phone: profile.phone,

                dateOfBirth: profile.dateOfBirth,

                age: Number(profile.age),

                gender: profile.gender,

                address: profile.address,

                city: profile.city,

                state: profile.state,

                country: profile.country,

                pincode: profile.pincode,

                profilePhoto:
                    profile.profilePhoto || null

            };


            console.log(
                "PROFILE UPDATE DATA:",
                updateData
            );


            await updateProfile(
                userId,
                updateData
            );


            setOriginalProfile({
                ...profile
            });


            setIsEditing(false);


            alert(
                "Profile Updated Successfully"
            );

        }
        catch (error) {

            console.log(
                "Update Error:",
                error
            );

            console.log(
                "Backend Response:",
                error.response?.data
            );


            alert(
                error.response?.data?.message ||
                "Profile Update Failed"
            );

        }
        finally {

            setSaving(false);

        }

    };


    // =====================================================
    // CHANGE PASSWORD
    // =====================================================

    const handleChangePassword = async () => {

        if (
            !passwordData.currentPassword ||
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
                error.response?.data?.message ||
                "Password Change Failed"
            );

        }

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="profile-loading">

                <div className="loading-spinner"></div>

                <p>
                    Loading Profile...
                </p>

            </div>

        );

    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="dashboard">

            <UserSidebar />


            <div className="content">

                <UserNavbar />


                <div className="profile-page">


                    {/* =================================================
                        PROFILE HEADER
                    ================================================= */}

                    <div className="profile-header">

                        <div>

                            <h2>
                                👤 My Profile
                            </h2>

                            <p>
                                Manage your personal information
                            </p>

                        </div>

                    </div>


                    <div className="profile-sections">


                        {/* =================================================
                            PERSONAL INFORMATION
                        ================================================= */}

                        <div className="profile-card profile-info-card">


                            {/* CARD HEADER */}

                            <div className="profile-card-header">

                                <div>

                                    <h3>
                                        Personal Information
                                    </h3>

                                    <span>
                                        {isEditing
                                            ? "Edit your profile information"
                                            : "View your profile information"
                                        }
                                    </span>

                                </div>


                                {!isEditing && (

                                    <button
                                        type="button"
                                        className="edit-profile-btn"
                                        onClick={handleEdit}
                                    >
                                        ✏️ Edit Profile
                                    </button>

                                )}

                            </div>


                            {/* =================================================
                                HORIZONTAL PROFILE AREA
                            ================================================= */}

                            <div className="profile-horizontal">


                                {/* PROFILE IMAGE */}

                                <div className="profile-image-section">

                                    <div className="profile-image-wrapper">

                                        {imagePreview ? (

                                            <img
                                                src={imagePreview}
                                                alt="Profile"
                                                className="profile-image"
                                            />

                                        ) : (

                                            <div className="default-profile-icon">
                                                👤
                                            </div>

                                        )}

                                    </div>


                                    {isEditing && (

                                        <>

                                            <label
                                                htmlFor="profileImage"
                                                className="choose-image-btn"
                                            >
                                                📷 Choose Image
                                            </label>


                                            <input
                                                id="profileImage"
                                                type="file"
                                                accept="image/*"
                                                onChange={
                                                    handleImageChange
                                                }
                                                style={{
                                                    display: "none"
                                                }}
                                            />


                                            {imagePreview && (

                                                <button
                                                    type="button"
                                                    className="remove-image-btn"
                                                    onClick={
                                                        handleRemoveImage
                                                    }
                                                >
                                                    ❌ Remove
                                                </button>

                                            )}


                                            {imageError && (

                                                <p className="image-error">
                                                    ❌ {imageError}
                                                </p>

                                            )}

                                        </>

                                    )}

                                </div>


                                {/* =================================================
                                    PROFILE DETAILS
                                ================================================= */}

                                <div className="profile-details">


                                    <div className="section-title">
                                        Basic Details
                                    </div>


                                    <div className="details-grid">


                                        {/* NAME */}

                                        <div className="field">

                                            <label>
                                                Name
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                value={profile.name}
                                                onChange={handleChange}
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* EMAIL */}

                                        <div className="field">

                                            <label>
                                                Email
                                            </label>

                                            <input
                                                type="email"
                                                value={profile.email}
                                                readOnly
                                                className="view-only-input"
                                            />

                                        </div>


                                        {/* PHONE */}

                                        <div className="field">

                                            <label>
                                                Phone
                                            </label>

                                            <input
                                                type="text"
                                                name="phone"
                                                value={profile.phone}
                                                onChange={handleChange}
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* DATE OF BIRTH */}

                                        <div className="field">

                                            <label>
                                                Date of Birth
                                            </label>

                                            <input
                                                type="date"
                                                name="dateOfBirth"
                                                value={
                                                    profile.dateOfBirth
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* AGE */}

                                        <div className="field">

                                            <label>
                                                Age
                                            </label>

                                            <input
                                                type="number"
                                                name="age"
                                                value={profile.age}
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* GENDER */}

                                        <div className="field">

                                            <label>
                                                Gender
                                            </label>

                                            <input
                                                type="text"
                                                name="gender"
                                                value={profile.gender}
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* ADDRESS */}

                                        <div className="field field-wide">

                                            <label>
                                                Address
                                            </label>

                                            <input
                                                type="text"
                                                name="address"
                                                value={
                                                    profile.address
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* CITY */}

                                        <div className="field">

                                            <label>
                                                City
                                            </label>

                                            <input
                                                type="text"
                                                name="city"
                                                value={profile.city}
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* STATE */}

                                        <div className="field">

                                            <label>
                                                State
                                            </label>

                                            <input
                                                type="text"
                                                name="state"
                                                value={profile.state}
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* COUNTRY */}

                                        <div className="field">

                                            <label>
                                                Country
                                            </label>

                                            <input
                                                type="text"
                                                name="country"
                                                value={
                                                    profile.country
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                        {/* PINCODE */}

                                        <div className="field">

                                            <label>
                                                Pincode
                                            </label>

                                            <input
                                                type="text"
                                                name="pincode"
                                                value={
                                                    profile.pincode
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                readOnly={!isEditing}
                                                className={
                                                    !isEditing
                                                        ? "view-only-input"
                                                        : ""
                                                }
                                            />

                                        </div>


                                    </div>


                                    {/* SAVE / CANCEL */}

                                    {isEditing && (

                                        <div className="profile-action-buttons">

                                            <button
                                                type="button"
                                                className="save-profile-btn"
                                                onClick={handleUpdate}
                                                disabled={saving}
                                            >

                                                {saving
                                                    ? "Saving..."
                                                    : "💾 Save Changes"
                                                }

                                            </button>


                                            <button
                                                type="button"
                                                className="cancel-profile-btn"
                                                onClick={handleCancel}
                                                disabled={saving}
                                            >
                                                ✖ Cancel
                                            </button>

                                        </div>

                                    )}

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            CHANGE PASSWORD
                        ================================================= */}

                        <div className="profile-card password-card">

                            <div className="profile-card-header">

                                <div>

                                    <h3>
                                        🔐 Change Password
                                    </h3>

                                    <span>
                                        Update your account password
                                    </span>

                                </div>

                            </div>


                            <div className="password-fields">


                                <div className="password-field">

                                    <label>
                                        Current Password
                                    </label>

                                    <input
                                        type="password"
                                        name="currentPassword"
                                        placeholder="Enter current password"
                                        value={
                                            passwordData.currentPassword
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                    />

                                </div>


                                <div className="password-field">

                                    <label>
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        name="newPassword"
                                        placeholder="Enter new password"
                                        value={
                                            passwordData.newPassword
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                    />

                                </div>


                            </div>


                            <button
                                className="change-password-btn"
                                onClick={
                                    handleChangePassword
                                }
                            >
                                🔒 Change Password
                            </button>

                        </div>


                    </div>

                </div>

            </div>

        </div>

    );
}


export default Profile;