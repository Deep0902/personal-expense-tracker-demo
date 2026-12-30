import { memo } from "react";
import { Users } from "../../interfaces/Users";
import moreIcon from "/images/more-dots.svg";
import { profileImages } from "../../shared/profileImages";

interface UserCardProps {
  user: Users;
  index: number;
  isMenuOpen: boolean;
  onMouseEnter: (index: number) => void;
  onMouseLeave: () => void;
  onMenuClick: (index: number) => void;
  onEdit: (user: Users) => void;
  onDelete: (user: Users) => void;
  onToggleBlock: (userId: number, isBlocked: boolean) => void;
}

function UserCard({
  user,
  index,
  isMenuOpen,
  onMouseEnter,
  onMouseLeave,
  onMenuClick,
  onEdit,
  onDelete,
  onToggleBlock,
}: UserCardProps) {
  return (
    <div
      className={
        user.is_user_blocked === false ? "userCard" : "userCardBlocked"
      }
    >
      <div className="userImage">
        <img
          className="profileImage"
          src={profileImages[user.profile_img - 1]}
          alt=""
        />
      </div>
      <div className="userDetails2">
        <span className="poppins-bold">{user.user_name}</span>
        <label className="poppins-regular">{user.user_email}</label>
      </div>
      <div
        className="more"
        onMouseEnter={() => onMouseEnter(index)}
        onMouseLeave={onMouseLeave}
        onClick={() => onMenuClick(index)}
      >
        <img src={moreIcon} alt="" />
        {isMenuOpen && (
          <div className="moreDropdown">
            <p onClick={() => onEdit(user)}>Edit</p>
            <p onClick={() => onDelete(user)}>Delete</p>
            <p
              onClick={() => onToggleBlock(user.user_id, user.is_user_blocked)}
            >
              {user.is_user_blocked ? "Unblock" : "Block"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Memoized: opening one menu no longer renders every other user
const MemoizedUserCard = memo(UserCard);

export default MemoizedUserCard;
