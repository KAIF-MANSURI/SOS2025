// import React, { useState, useEffect, useContext } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import "./Navbar.css";
// import { GlobalContext } from "../../../GlobalContext";
// import Dropdown from "react-bootstrap/Dropdown";
// import ButtonGroup from "react-bootstrap/ButtonGroup";
// import profile from "../../assets/images/profile.png";
// import { useNavigate } from "react-router-dom";
// import { IoIosSearch, IoIosNotifications } from "react-icons/io";
// import {
// 	FaSlack,
// 	FaUser,
// 	FaCog,
// 	FaSignOutAlt,
// 	FaBell,
// 	FaCaretDown,
// } from "react-icons/fa";
// import { MdSettings, MdLogout, MdPerson } from "react-icons/md";
// import { HiOutlineSearch } from "react-icons/hi";
// import Modal from "../Modal/Modal";
// import ChangePassword from "../../Modals/ChangePassword/ChangePassword";
// import axios from "../Common/Api/index";

// const Navbar = () => {
// 	const notificationNavigate = useNavigate();
// 	const { context, setcontext } = useContext(GlobalContext);
// 	const changePassNavigate = useNavigate();
// 	const [show, setShow] = useState(false);
// 	const [profileData, setProfileData] = useState(null);
// 	const [searchFocused, setSearchFocused] = useState(false);
// 	const [searchValue, setSearchValue] = useState("");
// 	const [showNotifications, setShowNotifications] = useState(false);
// 	const { isOpen, setIsOpen } = useContext(GlobalContext);
// 	const navigate = useNavigate();
// 	const [getuser, setUserdata] = useState([]);
// 	const token = JSON.parse(localStorage.getItem("login"));
// 	const Apiurl = "http://3.72.244.24:3000/";

// 	// GET PROFILE API HERE
// 	const GetProfile = async () => {
// 		try {
// 			const res = await axios.get("/v1/admin/adminProfile", {
// 				headers: {
// 					"Content-Type": "application/json",
// 					Authorization: token.data.data.token,
// 				},
// 			});
// 			// console.log(res, "get admin response");
// 			setProfileData(res?.data?.data);
// 		} catch (error) {
// 			// console.log(error);
// 		}
// 	};
// 	useEffect(() => {
// 		GetProfile();
// 	}, []);

// 	useEffect(() => {
// 		setcontext(false);
// 		GetProfile();
// 	}, [context]);

// 	// Mock notifications data
// 	const notifications = [
// 		{ id: 1, title: "New user registered", time: "2 min ago", unread: true },
// 		{
// 			id: 2,
// 			title: "System update completed",
// 			time: "1 hour ago",
// 			unread: true,
// 		},
// 		{ id: 3, title: "Backup completed", time: "3 hours ago", unread: false },
// 	];

// 	const unreadCount = notifications.filter((n) => n.unread).length;

// 	const handleLogout = () => {
// 		localStorage.removeItem("login");
// 		navigate("/");
// 	};

// 	const headerVariants = {
// 		hidden: { y: -100, opacity: 0 },
// 		visible: {
// 			y: 0,
// 			opacity: 1,
// 			transition: {
// 				duration: 0.6,
// 				ease: [0.23, 1, 0.32, 1],
// 			},
// 		},
// 	};

// 	const searchVariants = {
// 		focused: {
// 			width: "320px",
// 			transition: {
// 				duration: 0.3,
// 				ease: "easeInOut",
// 			},
// 		},
// 		unfocused: {
// 			width: "280px",
// 			transition: {
// 				duration: 0.3,
// 				ease: "easeInOut",
// 			},
// 		},
// 	};

// 	const notificationVariants = {
// 		hidden: {
// 			opacity: 0,
// 			y: -20,
// 			scale: 0.9,
// 			transition: {
// 				duration: 0.2,
// 			},
// 		},
// 		visible: {
// 			opacity: 1,
// 			y: 0,
// 			scale: 1,
// 			transition: {
// 				duration: 0.3,
// 				ease: "easeOut",
// 			},
// 		},
// 	};

// 	return (
// 		<>
// 			<ChangePassword show={show} onHide={() => setShow(false)} />

// 			<motion.div
// 				className="modern_header"
// 				variants={headerVariants}
// 				initial="hidden"
// 				animate="visible">
// 				{/* Header Background Effects */}
// 				<div className="header_background">
// 					<div className="header_gradient"></div>
// 					<div className="header_pattern"></div>
// 				</div>

// 				<div className={`header_container ${isOpen ? "expanded" : ""}`}>
// 					{/* Left Section - Search */}
// 					<div className="header_left">
// 						<motion.div
// 							className="search_container"
// 							variants={searchVariants}
// 							animate={searchFocused ? "focused" : "unfocused"}>
// 							<div className="search_wrapper">
// 								<HiOutlineSearch className="search_icon" size={20} />
// 								<input
// 									type="text"
// 									placeholder="Search anything..."
// 									className="search_input"
// 									value={searchValue}
// 									onChange={(e) => setSearchValue(e.target.value)}
// 									onFocus={() => setSearchFocused(true)}
// 									onBlur={() => setSearchFocused(false)}
// 								/>
// 								{searchValue && (
// 									<motion.button
// 										initial={{ opacity: 0, scale: 0 }}
// 										animate={{ opacity: 1, scale: 1 }}
// 										exit={{ opacity: 0, scale: 0 }}
// 										className="search_clear"
// 										onClick={() => setSearchValue("")}>
// 										×
// 									</motion.button>
// 								)}
// 							</div>
// 						</motion.div>
// 					</div>

// 					{/* Right Section - Notifications & Profile */}
// 					<div className="header_right">
// 						{/* Notifications */}
// 						<div className="notification_container">
// 							<motion.button
// 								className="notification_button"
// 								whileHover={{ scale: 1.05 }}
// 								whileTap={{ scale: 0.95 }}
// 								onClick={() => setShowNotifications(!showNotifications)}>
// 								<FaBell size={18} />
// 								{unreadCount > 0 && (
// 									<motion.span
// 										className="notification_badge"
// 										initial={{ scale: 0 }}
// 										animate={{ scale: 1 }}
// 										transition={{
// 											type: "spring",
// 											stiffness: 500,
// 											damping: 30,
// 										}}>
// 										{unreadCount}
// 									</motion.span>
// 								)}
// 							</motion.button>

// 							<AnimatePresence>
// 								{showNotifications && (
// 									<motion.div
// 										className="notification_dropdown"
// 										variants={notificationVariants}
// 										initial="hidden"
// 										animate="visible"
// 										exit="hidden">
// 										<div className="notification_header">
// 											<h4>Notifications</h4>
// 											<span className="notification_count">
// 												{unreadCount} new
// 											</span>
// 										</div>
// 										<div className="notification_list">
// 											{notifications.map((notification, index) => (
// 												<motion.div
// 													key={notification.id}
// 													className={`notification_item ${
// 														notification.unread ? "unread" : ""
// 													}`}
// 													initial={{ opacity: 0, x: -20 }}
// 													animate={{ opacity: 1, x: 0 }}
// 													transition={{ delay: index * 0.1 }}>
// 													<div className="notification_content">
// 														<p className="notification_title">
// 															{notification.title}
// 														</p>
// 														<span className="notification_time">
// 															{notification.time}
// 														</span>
// 													</div>
// 													{notification.unread && (
// 														<div className="notification_dot"></div>
// 													)}
// 												</motion.div>
// 											))}
// 										</div>
// 										<div className="notification_footer">
// 											<button
// 												className="view_all_btn"
// 												onClick={() => {
// 													notificationNavigate("/Notification");
// 												}}>
// 												View All Notifications
// 											</button>
// 										</div>
// 									</motion.div>
// 								)}
// 							</AnimatePresence>
// 						</div>

// 						{/* Profile Section */}
// 						<div className="profile_section">
// 							<div className="profile_info">
// 								<motion.div
// 									className="profile_avatar"
// 									whileHover={{ scale: 1.05 }}
// 									transition={{ type: "spring", stiffness: 300 }}>
// 									<img
// 										className="profile_image"
// 										src={profileData?.image || profile}
// 										alt="Profile"
// 									/>
// 								</motion.div>

// 								<div className="profile_details">
// 									<span className="profile_name_navbar">
// 										{profileData?.firstName} {profileData?.lastName}
// 									</span>
// 									<span className="profile_role_navbar">
// 										{profileData?.role}
// 									</span>{" "}
// 								</div>

// 								{/* Custom Dropdown */}
// 								<div className="profile_dropdown_container">
// 									<Dropdown className="profile_dropdown" as={ButtonGroup}>
// 										<Dropdown.Toggle
// 											className="profile_dropdown_toggle"
// 											split
// 											variant="transparent"
// 											id="dropdown-split-basic">
// 											<FaCaretDown size={18} />
// 										</Dropdown.Toggle>
// 										<Dropdown.Menu className="profile_dropdown_menu">
// 											<div className="dropdown_header">
// 												<div className="dropdown_user_info">
// 													<img
// 														className="dropdown_avatar"
// 														src={profileData?.image}
// 														alt="Profile"
// 													/>
// 													<div>
// 														<p className="dropdown_name">
// 															{profileData?.firstName} {profileData?.lastName}
// 														</p>
// 														<p className="dropdown_email">
// 															{token.data.data.email}
// 														</p>
// 													</div>
// 												</div>
// 											</div>

// 											<div className="dropdown_divider"></div>

// 											<Dropdown.Item
// 												className="dropdown_item"
// 												onClick={() => navigate("/Profile")}>
// 												<MdPerson className="dropdown_icon" />
// 												<span>My Profile</span>
// 											</Dropdown.Item>

// 											<Dropdown.Item
// 												className="dropdown_item"
// 												onClick={() => changePassNavigate("/ChangePassword")}>
// 												<MdSettings className="dropdown_icon" />
// 												<span>Change Password</span>
// 											</Dropdown.Item>

// 											<div className="dropdown_divider"></div>

// 											<Dropdown.Item
// 												className="dropdown_item logout_item"
// 												onClick={handleLogout}>
// 												<MdLogout className="dropdown_icon" />
// 												<span>Log Out</span>
// 											</Dropdown.Item>
// 										</Dropdown.Menu>
// 									</Dropdown>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</motion.div>
// 		</>
// 	);
// };

// export default Navbar;

import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";
import { GlobalContext } from "../../../GlobalContext";
import Dropdown from "react-bootstrap/Dropdown";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import profile from "../../assets/images/profile.png";
import { useNavigate } from "react-router-dom";
import { IoIosSearch, IoIosNotifications } from "react-icons/io";
import {
	FaSlack,
	FaUser,
	FaCog,
	FaSignOutAlt,
	FaBell,
	FaCaretDown,
} from "react-icons/fa";
import { MdSettings, MdLogout, MdPerson } from "react-icons/md";
import { HiOutlineSearch } from "react-icons/hi";
import Modal from "../Modal/Modal";
import ChangePassword from "../../Modals/ChangePassword/ChangePassword";
import axios from "../Common/Api/index";

const Navbar = () => {
	const notificationNavigate = useNavigate();
	const { context, setcontext } = useContext(GlobalContext);
	const changePassNavigate = useNavigate();
	const [show, setShow] = useState(false);
	const [profileData, setProfileData] = useState(null);
	const [searchFocused, setSearchFocused] = useState(false);
	const [searchValue, setSearchValue] = useState("");
	const [showNotifications, setShowNotifications] = useState(false);
	const [isNavigating, setIsNavigating] = useState(false);
	const { isOpen, setIsOpen } = useContext(GlobalContext);
	const navigate = useNavigate();
	const [getuser, setUserdata] = useState([]);
	const token = JSON.parse(localStorage.getItem("login"));
	const Apiurl = "http://3.72.244.24:3000/";

	// GET PROFILE API HERE
	const GetProfile = async () => {
		try {
			const res = await axios.get("/v1/admin/adminProfile", {
				headers: {
					"Content-Type": "application/json",
					Authorization: token.data.data.token,
				},
			});
			// console.log(res, "get admin response");
			setProfileData(res?.data?.data);
		} catch (error) {
			// console.log(error);
		}
	};

	useEffect(() => {
		GetProfile();
	}, []);

	useEffect(() => {
		setcontext(false);
		GetProfile();
	}, [context]);

	// Close notification dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (
				showNotifications &&
				!event.target.closest(".notification_container")
			) {
				setShowNotifications(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [showNotifications]);

	// Mock notifications data
	const notifications = [
		{ id: 1, title: "New user registered", time: "2 min ago", unread: true },
		{
			id: 2,
			title: "System update completed",
			time: "1 hour ago",
			unread: true,
		},
		{ id: 3, title: "Backup completed", time: "3 hours ago", unread: false },
	];

	const unreadCount = notifications.filter((n) => n.unread).length;

	const handleLogout = () => {
		localStorage.removeItem("login");
		navigate("/");
	};

	// Handle notification navigation with loading state
	const handleViewAllNotifications = async () => {
		try {
			setIsNavigating(true);
			setShowNotifications(false); // Close the popup immediately

			// Small delay to show loading state
			await new Promise((resolve) => setTimeout(resolve, 100));

			notificationNavigate("/Notification");
		} catch (error) {
			console.error("Navigation error:", error);
		} finally {
			// Reset loading state after a short delay
			setTimeout(() => {
				setIsNavigating(false);
			}, 500);
		}
	};

	const headerVariants = {
		hidden: { y: -100, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: {
				duration: 0.6,
				ease: [0.23, 1, 0.32, 1],
			},
		},
	};

	const searchVariants = {
		focused: {
			width: "320px",
			transition: {
				duration: 0.3,
				ease: "easeInOut",
			},
		},
		unfocused: {
			width: "280px",
			transition: {
				duration: 0.3,
				ease: "easeInOut",
			},
		},
	};

	const notificationVariants = {
		hidden: {
			opacity: 0,
			y: -20,
			scale: 0.9,
			transition: {
				duration: 0.2,
			},
		},
		visible: {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: {
				duration: 0.3,
				ease: "easeOut",
			},
		},
	};

	return (
		<>
			<ChangePassword show={show} onHide={() => setShow(false)} />

			{/* Loading Overlay */}
			{isNavigating && (
				<div className="navigation_loading_overlay">
					<div className="navigation_loading_content">
						<div className="navigation_spinner"></div>
						<p>Loading notifications...</p>
					</div>
				</div>
			)}

			<motion.div
				className="modern_header"
				variants={headerVariants}
				initial="hidden"
				animate="visible">
				{/* Header Background Effects */}
				<div className="header_background">
					<div className="header_gradient"></div>
					<div className="header_pattern"></div>
				</div>

				<div className={`header_container ${isOpen ? "expanded" : ""}`}>
					{/* Left Section - Search */}
					<div className="header_left">
						<motion.div
							className="search_container"
							variants={searchVariants}
							animate={searchFocused ? "focused" : "unfocused"}>
							<div className="search_wrapper">
								<HiOutlineSearch className="search_icon" size={20} />
								<input
									type="text"
									placeholder="Search anything..."
									className="search_input"
									value={searchValue}
									onChange={(e) => setSearchValue(e.target.value)}
									onFocus={() => setSearchFocused(true)}
									onBlur={() => setSearchFocused(false)}
								/>
								{searchValue && (
									<motion.button
										initial={{ opacity: 0, scale: 0 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0 }}
										className="search_clear"
										onClick={() => setSearchValue("")}>
										×
									</motion.button>
								)}
							</div>
						</motion.div>
					</div>

					{/* Right Section - Notifications & Profile */}
					<div className="header_right">
						{/* Notifications */}
						<div className="notification_container">
							<motion.button
								className="notification_button"
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								onClick={() => setShowNotifications(!showNotifications)}>
								<FaBell size={18} />
								{unreadCount > 0 && (
									<motion.span
										className="notification_badge"
										initial={{ scale: 0 }}
										animate={{ scale: 1 }}
										transition={{
											type: "spring",
											stiffness: 500,
											damping: 30,
										}}>
										{unreadCount}
									</motion.span>
								)}
							</motion.button>

							<AnimatePresence>
								{showNotifications && (
									<motion.div
										className="notification_dropdown"
										variants={notificationVariants}
										initial="hidden"
										animate="visible"
										exit="hidden">
										<div className="notification_header">
											<h4>Notifications</h4>
											<span className="notification_count">
												{unreadCount} new
											</span>
										</div>
										<div className="notification_list">
											{notifications.map((notification, index) => (
												<motion.div
													key={notification.id}
													className={`notification_item ${
														notification.unread ? "unread" : ""
													}`}
													initial={{ opacity: 0, x: -20 }}
													animate={{ opacity: 1, x: 0 }}
													transition={{ delay: index * 0.1 }}>
													<div className="notification_content">
														<p className="notification_title">
															{notification.title}
														</p>
														<span className="notification_time">
															{notification.time}
														</span>
													</div>
													{notification.unread && (
														<div className="notification_dot"></div>
													)}
												</motion.div>
											))}
										</div>
										<div className="notification_footer">
											<button
												className="view_all_btn"
												onClick={handleViewAllNotifications}
												disabled={isNavigating}>
												{isNavigating ? (
													<>
														<div className="btn_spinner"></div>
														Loading...
													</>
												) : (
													"View All Notifications"
												)}
											</button>
										</div>
									</motion.div>
								)}
							</AnimatePresence>
						</div>

						{/* Profile Section */}
						<div className="profile_section">
							<div className="profile_info">
								<motion.div
									className="profile_avatar"
									whileHover={{ scale: 1.05 }}
									transition={{ type: "spring", stiffness: 300 }}>
									<img
										className="profile_image"
										src={profileData?.image || profile}
										alt="Profile"
									/>
								</motion.div>

								<div className="profile_details">
									<span className="profile_name_navbar">
										{profileData?.firstName} {profileData?.lastName}
									</span>
									<span className="profile_role_navbar">
										{profileData?.role}
									</span>{" "}
								</div>

								{/* Custom Dropdown */}
								<div className="profile_dropdown_container">
									<Dropdown className="profile_dropdown" as={ButtonGroup}>
										<Dropdown.Toggle
											className="profile_dropdown_toggle"
											split
											variant="transparent"
											id="dropdown-split-basic">
											<FaCaretDown size={18} />
										</Dropdown.Toggle>
										<Dropdown.Menu className="profile_dropdown_menu">
											<div className="dropdown_header">
												<div className="dropdown_user_info">
													<img
														className="dropdown_avatar"
														src={profileData?.image}
														alt="Profile"
													/>
													<div>
														<p className="dropdown_name">
															{profileData?.firstName} {profileData?.lastName}
														</p>
														<p className="dropdown_email">
															{token.data.data.email}
														</p>
													</div>
												</div>
											</div>

											<div className="dropdown_divider"></div>

											<Dropdown.Item
												className="dropdown_item"
												onClick={() => navigate("/Profile")}>
												<MdPerson className="dropdown_icon" />
												<span>My Profile</span>
											</Dropdown.Item>

											<Dropdown.Item
												className="dropdown_item"
												onClick={() => changePassNavigate("/ChangePassword")}>
												<MdSettings className="dropdown_icon" />
												<span>Change Password</span>
											</Dropdown.Item>

											<div className="dropdown_divider"></div>

											<Dropdown.Item
												className="dropdown_item logout_item"
												onClick={handleLogout}>
												<MdLogout className="dropdown_icon" />
												<span>Log Out</span>
											</Dropdown.Item>
										</Dropdown.Menu>
									</Dropdown>
								</div>
							</div>
						</div>
					</div>
				</div>
			</motion.div>
		</>
	);
};

export default Navbar;
