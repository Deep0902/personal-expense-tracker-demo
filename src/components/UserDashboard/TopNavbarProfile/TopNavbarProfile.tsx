import "./TopNavbarProfile.css";
import logo from "/images/logo.svg";
import { useNavigate } from "react-router-dom";
import { memo, useEffect, useState } from "react";
import { getProfileImage } from "../../../shared/profileImages";
interface TopNavbarProps {
  onLogoutClick: () => void;
  profileIcon: any;
  onProfileClick: (tab: string) => void;
}

function TopNavbarProfile({
  onLogoutClick,
  profileIcon,
  onProfileClick,
}: TopNavbarProps) {
  const imageSrc = getProfileImage(profileIcon);

  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  const [toggleScrollTop, setToggleScrollTop] = useState(false);
  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [toggleScrollTop]);
  return (
    <>
      <nav className="topNavbar">
        <div
          className="title"
          onClick={() => {
            setToggleScrollTop(!toggleScrollTop);
            navigate("/personal-expense-tracker-demo/UserDashboard");
          }}
        >
          <img src={logo} alt="" />
          <span className="poppins-bold ">Personal Expense Tracker</span>
        </div>

        <div className="navbar-right">
          <img
            onClick={toggleDropdown}
            className="avatarLogo desktop-button"
            src={imageSrc}
            alt=""
          />

          <img
            onClick={toggleDropdown}
            className="avatarLogo mobile-menu-button"
            src={imageSrc}
            alt=""
          />
        </div>
        {isDropdownOpen && (
          <div className="dropdown-menu">
            <a
              className="dropdown-link extra-option"
              onClick={() => {
                onProfileClick("Dashboard");
                toggleDropdown();
              }}
            >
              Dashboard
            </a>
            <a
              className="dropdown-link extra-option"
              onClick={() => {
                onProfileClick("History");
                toggleDropdown();
              }}
            >
              Transaction History
            </a>
            <a
              className="dropdown-link"
              onClick={() => {
                onProfileClick("Settings");
                toggleDropdown();
              }}
            >
              Profile
            </a>
            <a
              className="dropdown-link"
              onClick={() => {
                onProfileClick("About");
                toggleDropdown();
              }}
            >
              About
            </a>
            <a className="dropdown-link" onClick={onLogoutClick}>
              Logout
            </a>
          </div>
        )}
      </nav>
    </>
  );
}

const MemoizedTopNavbarProfile = memo(TopNavbarProfile);

export default MemoizedTopNavbarProfile;
