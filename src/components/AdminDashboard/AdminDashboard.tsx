import { useCallback, useEffect, useState } from "react";
import "./AdminDashboard.css";
import "../SignIn/SignIn.css";
import logo from "/images/logo.svg";
import { useNavigate } from "react-router-dom";
import { Users } from "../../interfaces/Users";
import Footer from "../Footer/Footer";
import moreIconNav from "/images/more.svg";
import PopupWarning from "../PopupWarning/PopupWarning";
import PopupConfirmation from "../PopupConfirmation/PopupConfirmation";
import ScrollTop from "../ScrollTop/ScrollTop";
import UserCard from "./UserCard";
import { dummyAdmins, dummyUsers } from "../dummyDatas"; // Import dummy data

function AdminDashboard() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(""); // State for search query
  const [users, setUsers] = useState<Users[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<Users[]>([]); // State for filtered users
  const [overlay, setOverlay] = useState(false);
  const [visibleDropdownIndex, setVisibleDropdownIndex] = useState<
    number | null
  >(null);
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<Users | null>(null);
  const [editedUserName, setEditedUserName] = useState("");
  const [editedUserEmail, setEditedUserEmail] = useState("");

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const toggleOverlay = () => setOverlay(!overlay);

  useEffect(() => {
    if (!sessionStorage.admin_id || !sessionStorage.admin_pass) {
      navigate("/personal-expense-tracker-demo");
      return;
    }

    // Dummy admin validation
    const isValidAdmin = dummyAdmins.some(
      (admin) =>
        admin.admin_id === sessionStorage.admin_id &&
        admin.admin_pass === sessionStorage.admin_pass
    );

    if (!isValidAdmin) {
      navigate("/personal-expense-tracker-demo");
    } else {
      // Fetch users from dummy data
      const sortedUsers = dummyUsers.sort(
        (a: Users, b: Users) => a.user_name.localeCompare(b.user_name) // Sort by user_name in ascending order
      );
      setUsers(sortedUsers);
      setFilteredUsers(sortedUsers); // Initialize filteredUsers with sorted data
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("admin_id");
    sessionStorage.removeItem("admin_pass");
    navigate("/personal-expense-tracker-demo/AdminLogin");
    window.history.pushState(
      null,
      "",
      "/personal-expense-tracker-demo/AdminLogin"
    );
  };
  // Search input change handler
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    // Filter users based on search query
    const filtered = users.filter(
      (user) =>
        user.user_name.toLowerCase().includes(query) ||
        user.user_email.toLowerCase().includes(query)
    );
    setFilteredUsers(filtered);
  };

  // Logic for Alert
  const [isAlertSuccess, setIsAlertSuccess] = useState(false);
  const [isPopVisible, setIsPopVisible] = useState(false);
  const toggleAlertPopup = useCallback(() => {
    setIsPopVisible(!isPopVisible);
  }, [isPopVisible]);
  const [alertMessage, setAlertMessage] = useState("");

  const handleMouseEnter = useCallback((index: number) => {
    if (window.innerWidth > 768) {
      setVisibleDropdownIndex(index);
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (window.innerWidth > 768) {
      setVisibleDropdownIndex(null);
    }
  }, []);

  const handleClick = useCallback((index: number) => {
    if (window.innerWidth <= 768) {
      setVisibleDropdownIndex((visible) => (visible === index ? null : index));
    }
  }, []);

  const handleDelete = (userId: number) => {
    // Update the static dummyUsers array
    const updatedUsers = dummyUsers.filter((user) => user.user_id !== userId);

    // Update the state with the new user list
    setUsers(updatedUsers);
    setFilteredUsers(updatedUsers);

    // Update the dummyUsers array directly
    dummyUsers.splice(0, dummyUsers.length, ...updatedUsers);

    setIsAlertSuccess(true);
    setAlertMessage("User Deleted Successfully!");
    toggleAlertPopup();
  };

  const handleEdit = useCallback((user: Users) => {
    setCurrentUser(user);
    setEditedUserName(user.user_name);
    setEditedUserEmail(user.user_email);
    setOverlay(true);
  }, []);

  const handleUpdate = () => {
    if (editedUserName === "" || editedUserEmail === "") {
      setIsAlertSuccess(false);
      setAlertMessage("Username or email cannot be empty");
      toggleAlertPopup();
      return;
    }
    if (!currentUser) return;

    // Update the users in state
    const updatedUsers = users.map((user) =>
      user.user_id === currentUser.user_id
        ? {
            ...user,
            user_name: editedUserName,
            user_email: editedUserEmail,
          }
        : user
    );

    // Update the state with the new user list
    setUsers(updatedUsers);
    setFilteredUsers(updatedUsers);

    // Update the dummyUsers array directly
    dummyUsers.splice(0, dummyUsers.length, ...updatedUsers);

    setIsAlertSuccess(true);
    setAlertMessage("User Updated Successfully");
    toggleAlertPopup();
    setOverlay(false);
    setCurrentUser(null);
  };

  const handleToggleBlock = useCallback(
    (userId: number, isBlocked: boolean) => {
      // Update the users in state
      const updatedUsers = users.map((user) =>
        user.user_id === userId
          ? {
              ...user,
              is_user_blocked: !isBlocked,
            }
          : user
      );

      // Update the state with the new user list
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);

      // Update the dummyUsers array directly
      dummyUsers.splice(0, dummyUsers.length, ...updatedUsers);

      // Display an alert depending on the new block status
      setIsAlertSuccess(true);
      setAlertMessage(
        isBlocked
          ? "User has been unblocked successfully!"
          : "User has been blocked successfully!"
      );
      toggleAlertPopup();
    },
    [users, toggleAlertPopup]
  );

  // Logic for confirmation Alert
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false);
  const [confirmationUserId, setConfirmationUserId] = useState<number | null>(
    null
  );
  const [deletingUserName, setDeletingUserName] = useState("");
  const handleDeleteClick = useCallback((user: Users) => {
    setDeletingUserName(user.user_name);
    setConfirmationUserId(user.user_id);
    setShowConfirmationPopup(true);
  }, []);
  const handleConfirmation = (confirmation: boolean) => {
    if (confirmation) {
      if (confirmationUserId !== null) {
        handleDelete(confirmationUserId);
      }
    }
    setShowConfirmationPopup(false);
    setConfirmationUserId(null);
  };
  const [toggleUseEffect, setToggleUseEffect] = useState(false);
  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [toggleUseEffect]);

  return (
    <>
      <ScrollTop />
      {overlay && (
        <div className="overlayBackground">
          <div className="poppins-bold">
            <div className="overlayBox">
              <label className="">Edit User</label>
              <span className="poppins-reglar description">
                Enter user details
              </span>
              <br />
              <span className="poppins-regular">User Name</span>
              <input
                className="poppins-regular"
                type="text"
                value={editedUserName}
                placeholder="Name"
                onChange={(e) => setEditedUserName(e.target.value)}
              />
              <span className="poppins-regular">Email</span>
              <input
                className="poppins-regular"
                type="email"
                value={editedUserEmail}
                onChange={(e) => setEditedUserEmail(e.target.value)}
                placeholder="Email"
              />
              <button
                className="poppins-semibold add-button"
                onClick={handleUpdate}
              >
                Update
              </button>
              <button
                type="submit"
                className="poppins-semibold cancel-button"
                onClick={() => {
                  toggleOverlay();
                  setCurrentUser(null);
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {isPopVisible && (
        <PopupWarning
          message={alertMessage}
          onButtonClickded={toggleAlertPopup}
          successAlert={isAlertSuccess}
        />
      )}
      {showConfirmationPopup && (
        <PopupConfirmation
          message={`Are you sure you want to delete the user ${deletingUserName}?`}
          onButtonClicked={handleConfirmation}
        />
      )}

      <div className="customTopNavbar">
        <nav className="topNavbar">
          <div
            className="title"
            onClick={() => {
              setToggleUseEffect(!toggleUseEffect);
            }}
          >
            <img src={logo} alt="" />
            <span className="poppins-bold ">Personal Expense Tracker</span>
          </div>

          <div className="navbar-right">
            <button
              onClick={handleLogout}
              className="poppins-medium desktop-button"
            >
              Log Out
            </button>
            <button className="mobile-menu-button" onClick={toggleDropdown}>
              <img src={moreIconNav} alt="" />
            </button>
          </div>
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <a onClick={handleLogout} className="dropdown-link">
                Logout
              </a>
            </div>
          )}
        </nav>
      </div>
      <br />
      <br />
      <div className="mainContentAdminDashboard">
        <div className="headers">
          <h3>Hello, {sessionStorage.admin_id}!</h3>
          <input
            className="poppins-regular"
            type="text"
            placeholder="Search User/Email"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        <br />
        <span className="poppins-regular adminDescription">Manage Users</span>
        <br />
        <br />
        {filteredUsers.length === 0 ? (
          <p className="poppins-semibold no-users-message">
            User does not exist! ☹️
          </p>
        ) : (
          filteredUsers.map((user, index) => (
            <UserCard
              key={index}
              user={user}
              index={index}
              isMenuOpen={visibleDropdownIndex === index}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMenuClick={handleClick}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              onToggleBlock={handleToggleBlock}
            />
          ))
        )}
      </div>
      <br />
      <br />
      <Footer />
    </>
  );
}

export default AdminDashboard;
