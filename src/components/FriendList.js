import React from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends, onToggleFollow }) {
  return (
    <div className="section friends-section">
      <div className="friends-heading">
        <h2>My Friends</h2>
        <span>{friends.length} Friends</span>
      </div>

      <div className="friends-list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </div>
    </div>
  );
}

export default FriendList;
