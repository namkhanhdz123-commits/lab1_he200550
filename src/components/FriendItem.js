import React from "react";

function FriendItem({ friend, onToggleFollow }) {
  return (
    <div className="friend-item">
      <div className="friend-avatar">{friend.name.charAt(0)}</div>

      <div className="friend-info">
        <h3>{friend.name}</h3>

        <p>
          {friend.age} years old
          <span>•</span>
          {friend.address}
        </p>
      </div>

      <button
        className={`follow-button ${
          friend.isFollowing ? "following" : "not-following"
        }`}
        onClick={() => onToggleFollow(friend.id)}
      >
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default FriendItem;
