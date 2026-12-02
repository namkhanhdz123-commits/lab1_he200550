import React, { useState } from "react";

import student from "./datas/student";
import friendsData from "./datas/friends";

import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";

import "./App.css";

function App() {
  // Student data
  const [isOnline, setIsOnline] = useState(student.isOnline);

  // Friends data
  const [friends, setFriends] = useState(friendsData);

  // Toggle Online / Offline
  const toggleStatus = () => {
    setIsOnline(!isOnline);
  };

  // Toggle Follow / Unfollow
  const toggleFollow = (id) => {
    setFriends(
      friends.map((friend) =>
        friend.id === id
          ? {
              ...friend,
              isFollowing: !friend.isFollowing,
            }
          : friend,
      ),
    );
  };

  return (
    <div className="app-container">
      <div className="profile-card">
        {/* Student Profile */}
        <StudentProfile
          student={student}
          isOnline={isOnline}
          onToggleStatus={toggleStatus}
        />

        {/* Friends List */}
        <FriendList friends={friends} onToggleFollow={toggleFollow} />

        <div className="footer">Student Profile Card - FER202</div>
      </div>
    </div>
  );
}

export default App;
