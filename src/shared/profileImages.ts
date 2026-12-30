import avatar1 from "/images/avatars/avatar-male-1.svg";
import avatar2 from "/images/avatars/avatar-male-2.svg";
import avatar3 from "/images/avatars/avatar-male-3.svg";
import avatar4 from "/images/avatars/avatar-girl-1.svg";
import avatar5 from "/images/avatars/avatar-girl-2.svg";
import avatar6 from "/images/avatars/avatar-girl-3.svg";

// A user's profile_img is the 1-based position in this list
export const profileImages = [
  avatar1,
  avatar2,
  avatar3,
  avatar4,
  avatar5,
  avatar6,
];

// Falls back to the first avatar if the number is missing or out of bounds
export const getProfileImage = (profileImg?: number) =>
  profileImages[(profileImg ?? 1) - 1] ?? avatar1;
