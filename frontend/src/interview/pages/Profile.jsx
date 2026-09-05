import React, { useState } from "react";
import "../styles/Profile.css";

const Profile = () => {
  const [profile, setProfile] = useState({
    fullName: "Pranali Pawar",
    email: "pranali@example.com",
    phone: "",
    college: "",
    branch: "",
    year: "",
    cgpa: "",
    location: "",
    currentlyWorking: "",
    companies: "",
    graduationCompleted: "No",
    profilePhoto: null,
  });

  const [preview, setPreview] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setProfile((prev) => ({
      ...prev,
      profilePhoto: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  const handleSave = () => {
    console.log("Profile Saved:", profile);

    // Later you can send profile data to backend here
    // Example:
    // await axios.put("/api/profile", profile);

    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-page">
<p>To add Information , first click on Edit Profile button</p>
      {/* Header */}
      <div className="profile-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal, education and career information.</p>
          <p className="text">To add Information , first click on Edit Profile button</p>
        </div>

        {!isEditing && (
          <button
            className="edit-profile-btn"
            onClick={() => setIsEditing(true)}
          >
            ✏️ Edit Profile
          </button>
        )}
      </div>

      {/* Profile Card */}
      <div className="profile-card">

        {/* Profile Photo */}
        <div className="profile-photo-section">

          <div className="profile-photo">
            {preview ? (
              <img src={preview} alt="Profile" />
            ) : (
              <span>
                {profile.fullName
                  ? profile.fullName.charAt(0).toUpperCase()
                  : "U"}
              </span>
            )}
          </div>

          {isEditing && (
            <>
              <label
                htmlFor="profilePhoto"
                className="upload-photo-btn"
              >
                📷 Upload Photo
              </label>

              <input
                id="profilePhoto"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                hidden
              />

              <small>JPG, PNG or JPEG</small>
            </>
          )}
        </div>

        {/* Basic Information */}
        <div className="profile-section">

          <div className="section-title">
            <div>
              <h2>Personal Information</h2>
              <p>Your basic personal details</p>
            </div>
          </div>

          <div className="form-grid">

            {/* Full Name */}
            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your email"
              />
            </div>

            {/* Phone */}
            <div className="form-group">
              <label>
                Phone Number
                <span className="optional">Optional</span>
              </label>

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            {/* Location */}
            <div className="form-group">
              <label>Location</label>

              <input
                type="text"
                name="location"
                value={profile.location}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="City, State"
              />
            </div>

          </div>
        </div>

        {/* Education */}
        <div className="profile-section">

          <div className="section-title">
            <div>
              <h2>Education</h2>
              <p>Your academic information</p>
            </div>
          </div>

          <div className="form-grid">

            {/* College */}
            <div className="form-group full-width">
              <label>College / University</label>

              <input
                type="text"
                name="college"
                value={profile.college}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your college or university"
              />
            </div>

            {/* Branch */}
            <div className="form-group">
              <label>Branch / Course</label>

              <input
                type="text"
                name="branch"
                value={profile.branch}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="e.g. Computer Engineering"
              />
            </div>

            {/* Year */}
            <div className="form-group">
              <label>Year of Study</label>

              <select
                name="year"
                value={profile.year}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Select year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Graduated">Graduated</option>
              </select>
            </div>

            {/* CGPA */}
            <div className="form-group">
              <label>CGPA</label>

              <input
                type="number"
                name="cgpa"
                value={profile.cgpa}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="e.g. 8.9"
                min="0"
                max="10"
                step="0.01"
              />
            </div>

            {/* Graduation */}
            <div className="form-group">
              <label>Graduation Completed</label>

              <select
                name="graduationCompleted"
                value={profile.graduationCompleted}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </div>

          </div>
        </div>

        {/* Career */}
        <div className="profile-section">

          <div className="section-title">
            <div>
              <h2>Career Information</h2>
              <p>Tell us about your current career status</p>
            </div>
          </div>

          <div className="form-grid">

            {/* Currently Working */}
            <div className="form-group">
              <label>
                Currently Having a Job
                <span className="optional">Optional</span>
              </label>

              <select
                name="currentlyWorking"
                value={profile.currentlyWorking}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            {/* Companies */}
            <div className="form-group">
              <label>
                Companies Where You Have Given Interviews
                <span className="optional">Optional</span>
              </label>

              <input
                type="text"
                name="companies"
                value={profile.companies}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="e.g. TCS, Infosys, Accenture"
              />

              <small>
                Separate multiple companies with commas.
              </small>
            </div>

          </div>
        </div>

        {/* Buttons */}
        {isEditing && (
          <div className="profile-actions">

            <button
              className="cancel-btn"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>

            <button
              className="save-profile-btn"
              onClick={handleSave}
            >
              ✓ Save Changes
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;