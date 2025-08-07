import React, { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Profile.css";
import officebanner from "../../assets/images/officebanner.png";
import profile from "../../assets/images/profile.png";
import { useNavigate } from "react-router-dom";
import { GlobalContext } from "../../../GlobalContext";
import axios from "../Common/Api/index"; // Assuming axios instance is defined here
import { toast } from "react-toastify";
import {
	FaUser,
	FaEnvelope,
	FaEdit,
	FaHome,
	FaUserCircle,
	FaCalendarAlt,
	FaShieldAlt,
} from "react-icons/fa";
import { MdEdit, MdEmail, MdPerson } from "react-icons/md";
import { LiaGreaterThanSolid } from "react-icons/lia";

const Profile = () => {
	const navigate = useNavigate();
	const { isOpen, setIsOpen } = useContext(GlobalContext);
	const [profileData, setProfileData] = useState(null);
	const [loading, setLoading] = useState(true);
	const token = JSON.parse(localStorage.getItem("login")); // Assuming token is stored in localStorage
	const Apiurl = "http://3.72.244.24:3000/";

	// Fetch admin profile data
	const fetchProfileData = async () => {
		setLoading(true);
		try {
			// API call with Authorization header using token
			let config = {
				url: "v1/admin/adminProfile", // API endpoint
				method: "get", // GET method
				headers: {
					Authorization: token.data.data.token, // Pass token as Bearer token in the Authorization header
				},
			};

			// Making the GET request using axios
			const response = await axios(config);

			// Check if the response status is 1 (success)
			if (response.data.status === 1) {
				setProfileData(response.data.data); // Set profile data to state
			} else {
				toast.error(response.data.message || "Failed to fetch profile data");
			}
		} catch (error) {
			console.error("Error fetching profile:", error);
			toast.error("Failed to fetch profile data");
		} finally {
			setLoading(false); // Set loading to false after the API call finishes
		}
	};

	// UseEffect to call the fetchProfileData function when component mounts
	useEffect(() => {
		fetchProfileData();
	}, []);

	// Page variants for motion animation
	const pageVariants = {
		initial: { opacity: 0, y: 20 },
		animate: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.6,
				ease: [0.23, 1, 0.32, 1],
			},
		},
	};

	// Card animation variants
	const cardVariants = {
		initial: { opacity: 0, scale: 0.95 },
		animate: {
			opacity: 1,
			scale: 1,
			transition: {
				duration: 0.5,
				ease: [0.23, 1, 0.32, 1],
				delay: 0.2,
			},
		},
	};

	// Banner animation variants
	const bannerVariants = {
		initial: { opacity: 0, scale: 1.1 },
		animate: {
			opacity: 1,
			scale: 1,
			transition: {
				duration: 0.8,
				ease: [0.23, 1, 0.32, 1],
			},
		},
	};

	// If the profile data is still loading, show loading spinner
	if (loading) {
		return (
			<div className="profile_loading_container">
				<div className="profile_loading_content">
					<div className="loading_spinner"></div>
					<p>Loading profile...</p>
				</div>
			</div>
		);
	}

	// Use profileData if available, otherwise fallback to token data
	const userData = profileData || token?.data?.data;

	return (
		<motion.div
			className="modern_profile_container"
			variants={pageVariants}
			initial="initial"
			animate="animate">
			{/* Main Profile Content */}
			<div className="profile_main_content">
				{/* Profile Card */}
				<motion.div
					className="profile_card_container"
					variants={cardVariants}
					initial="initial"
					animate="animate">
					<div className="profile_card">
						{/* Profile Header */}
						<div className="profile_card_header">
							<div className="profile_avatar_section">
								<motion.div
									className="profile_avatar_wrapper"
									initial={{ scale: 0, rotate: -180 }}
									animate={{ scale: 1, rotate: 0 }}
									transition={{
										duration: 0.6,
										delay: 0.3,
										type: "spring",
										stiffness: 200,
									}}>
									<img
										src={userData?.image}
										alt="Profile"
										className="profile_avatar_image"
									/>
									<div className="avatar_ring"></div>
								</motion.div>

								<div className="profile_basic_info">
									<motion.h2
										className="profile_name"
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: 0.4 }}>
										{userData?.firstName} {userData?.lastName}
									</motion.h2>
									<motion.p
										className="profile_role"
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: 0.5 }}>
										<FaShieldAlt className="role_icon" />
										{userData?.role}
									</motion.p>
								</div>
							</div>

							<motion.button
								className="edit_profile_button"
								onClick={() => navigate("/EditProfile")}
								whileHover={{ scale: 1.05, y: -2 }}
								whileTap={{ scale: 0.95 }}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.6 }}>
								<MdEdit className="button_icon" />
								Edit Profile
							</motion.button>
						</div>

						{/* Profile Details */}
						<div className="profile_details_section">
							<motion.div
								className="section_header"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.7 }}>
								<h3 className="section_title">
									<FaUser className="section_icon" />
									Personal Information
								</h3>
								<p className="section_subtitle">
									Basic details and information
								</p>
							</motion.div>

							<div className="details_grid">
								<motion.div
									className="detail_item"
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.8 }}>
									<div className="detail_label">
										<MdPerson className="detail_icon" />
										<span>Full Name</span>
									</div>
									<div className="detail_value">
										{userData?.firstName} {userData?.lastName}
									</div>
								</motion.div>

								<motion.div
									className="detail_item"
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.9 }}>
									<div className="detail_label">
										<MdEmail className="detail_icon" />
										<span>Email Address</span>
									</div>
									<div className="detail_value">
										{userData?.email}
									</div>
								</motion.div>

								<motion.div
									className="detail_item"
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 1.0 }}>
									<div className="detail_label">
										<FaShieldAlt className="detail_icon" />
										<span>Role</span>
									</div>
									<div className="detail_value">
										<span className="role_badge">
                      {userData?.role}
                    </span>
									</div>
								</motion.div>
							</div>
						</div>

						{/* Quick Actions */}
						<motion.div
							className="quick_actions_section"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 1.2 }}>
							<h3 className="section_title">
								<FaEdit className="section_icon" />
								Quick Actions
							</h3>
							<div className="actions_grid">
								<motion.button
									className="action_button primary"
									onClick={() => navigate("/EditProfile")}
									whileHover={{ scale: 1.02, y: -2 }}
									whileTap={{ scale: 0.98 }}>
									<MdEdit className="action_icon" />
									<div className="action_content">
										<span className="action_title">Edit Profile</span>
										<span className="action_subtitle">
											Update your information
										</span>
									</div>
								</motion.button>

								<motion.button
									className="action_button secondary"
									onClick={() => navigate("/ChangePassword")}
									whileHover={{ scale: 1.02, y: -2 }}
									whileTap={{ scale: 0.98 }}>
									<FaShieldAlt className="action_icon" />
									<div className="action_content">
										<span className="action_title">Security</span>
										<span className="action_subtitle">Change password</span>
									</div>
								</motion.button>
							</div>
						</motion.div>
					</div>
				</motion.div>
			</div>

			{/* Loading Backdrop */}
			<AnimatePresence>
				{loading && (
					<motion.div
						className="loading_backdrop"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}>
						<div className="loading_content">
							<div className="loading_spinner"></div>
							<p>Loading profile...</p>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.div>
	);
};

export default Profile;
