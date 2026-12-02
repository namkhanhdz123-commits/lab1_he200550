import React from "react";

function StudentProfile({ student, isOnline, onToggleStatus }) {
  return (
    <div>
      <div className="profile-header">
        <div className="avatar-container">
          <img src={student.avatar} alt="Student Avatar" className="avatar" />

          {/* Trạng thái hiển thị trên avatar */}
          <span className={`online-label ${isOnline ? "active" : "inactive"}`}>
            {isOnline ? "Online" : "Offline"}
          </span>
        </div>

        <div className="profile-title">
          <h1>{student.fullName}</h1>
          <p>Student Profile</p>
          <p>Student ID: {student.studentId}</p>
        </div>
      </div>

      {/* Information */}
      <div className="section">
        <h2>Information</h2>

        <div className="info-list">
          <p>
            <strong>Class:</strong> {student.className}
          </p>

          <p>
            <strong>Subject:</strong> {student.subject}
          </p>
        </div>
      </div>

      {/* Hobbies */}
      <div className="section">
        <h2>Hobbies</h2>

        <div className="hobby-list">
          {student.hobbies.map((hobby, index) => (
            <span key={index}>{hobby}</span>
          ))}
        </div>
      </div>

      {/* Current Student Status */}
      <div className="section status-section">
        <div>
          <h2>Current Student Status</h2>

          <p>
            {isOnline
              ? "Online - Student is available now"
              : "Offline - Student is not available now"}
          </p>
        </div>

        <button className="status-button" onClick={onToggleStatus}>
          <p>{isOnline ? "Switch to Offline" : "Switch to Online"}</p>
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;
