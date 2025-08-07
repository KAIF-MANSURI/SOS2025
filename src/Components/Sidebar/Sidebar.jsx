import React, { useState, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "../Sidebar/Sidebar.css";
import { GlobalContext } from "../../../GlobalContext";
import Secondlogo from "../../assets/images/Secondlogo.png";
import Doctorlogo from "../../assets/images/Doctorlogo.png";
import { FaBars, FaHome, FaUser, FaFirstOrder } from "react-icons/fa";
import { MdDashboard, MdOutlineCategory, MdPrivacyTip } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { GrUserExpert } from "react-icons/gr";
import { FaUsers, FaUserMd, FaUserTie, FaUserFriends } from "react-icons/fa";
import { AiFillSignal } from "react-icons/ai";
import { PiFlagBannerFill } from "react-icons/pi";
import Whitelogo from "../../assets/images/Whitelogo.png";
import Navbar from "../Navbar/Navbar";
import { BiNews } from "react-icons/bi";
import SidebarMenu from "./SidebarMenu";

const Sidebar = ({ children }) => {
	const { isOpen, setIsOpen } = useContext(GlobalContext);
	const [isMouseOver, setIsMouseOver] = useState(false);

	const handleMouseEnter = () => {
		setIsMouseOver(true);
		setIsOpen(true);
	};

	const handleMouseLeave = () => {
		setIsMouseOver(false);
		if (!isOpen) {
			setIsOpen(false);
		}
	};

	const toggle = () => setIsOpen(!isOpen);

	const routes = [
		{
			path: "/DashBoard",
			name: "Dashboard",
			icon: <MdDashboard size={22} />,
		},
		{
			path: "/Users",
			name: "Users",
			icon: <FaUser size={20} />,
			subRoutes: [
				{
					path: "/Doctor",
					name: "Doctor",
					icon: <FaUserMd size={20} />,
				},
				{
					path: "/Patient",
					name: "Patient",
					icon: <FaUsers size={20} />,
				},
			],
		},
		{
			path: "/Master",
			name: "Master",
			icon: <AiFillSignal size={22} />,
			subRoutes: [
				{
					path: "/Speciality",
					name: "Speciality",
					icon: <GrUserExpert size={22} />,
				},
				{
					path: "/Relation",
					name: "Relation",
					icon: <FaUserFriends size={22} />,
				},
			],
		},
		{
			path: "/MedicalNews",
			name: "Medical News",
			icon: <BiNews size={22} />,
		},
		{
			path: "/Banner",
			name: "Banner",
			icon: <PiFlagBannerFill size={22} />,
		},
		{
			path: "/PrivacyPolicy",
			name: "Privacy Policy",
			icon: <MdPrivacyTip size={22} />,
		},
	];

	const showAnimation = {
		hidden: {
			width: 0,
			opacity: 0,
			transition: {
				duration: 0.3,
				ease: "easeInOut",
			},
		},
		show: {
			width: "auto",
			opacity: 1,
			transition: {
				duration: 0.3,
				ease: "easeInOut",
			},
		},
	};

	const sidebarVariants = {
		open: {
			width: "280px",
			transition: {
				duration: 0.4,
				ease: [0.23, 1, 0.32, 1],
			},
		},
		closed: {
			width: "70px",
			transition: {
				duration: 0.4,
				ease: [0.23, 1, 0.32, 1],
			},
		},
	};

	return (
		<>
			<Navbar />
			<div className="sidebar_layout">
				<motion.div
					variants={sidebarVariants}
					animate={isOpen ? "open" : "closed"}
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					className="modern_sidebar">
					{/* Sidebar Background Effects */}
					<div className="sidebar_background">
						<div className="sidebar_gradient"></div>
						<div className="sidebar_pattern"></div>
					</div>

					{/* Header Section */}
					<div className="sidebar_header">
						<AnimatePresence>
							{isOpen && (
								<motion.div
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									exit={{ opacity: 0, x: -20 }}
									transition={{ duration: 0.3, delay: 0.1 }}
									className="logo_section">
									<div className="logo_container">
										<img className="main_logo" src={Whitelogo} alt="Logo" />
										<img className="brand_logo" src={Doctorlogo} alt="Brand" />
									</div>
								</motion.div>
							)}
						</AnimatePresence>

						<motion.div
							className="toggle_button"
							whileHover={{ scale: 1.1 }}
							whileTap={{ scale: 0.95 }}
							onClick={toggle}>
							<FaBars size={18} />
						</motion.div>
					</div>

					{/* Navigation Section */}
					<div className="sidebar_navigation">
						<div className="nav_section">
							{routes.map((route, index) => {
								if (route.subRoutes) {
									return (
										<SidebarMenu
											setIsopen={setIsOpen}
											showAnimation={showAnimation}
											isOpen={isOpen}
											route={route}
											key={route.name}
										/>
									);
								}
								return (
									<motion.div
										key={index}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.3, delay: index * 0.1 }}>
										<NavLink
											to={route.path}
											className={({ isActive }) =>
												`nav_link ${isActive ? "active" : ""}`
											}>
											<div className="nav_icon_wrapper">
												<div className="nav_icon">{route.icon}</div>
												<div className="icon_ripple"></div>
											</div>
											<AnimatePresence>
												{isOpen && (
													<motion.div
														variants={showAnimation}
														initial="hidden"
														animate="show"
														exit="hidden"
														className="nav_text">
														{route.name}
													</motion.div>
												)}
											</AnimatePresence>
											<div className="nav_indicator"></div>
										</NavLink>
									</motion.div>
								);
							})}
						</div>
					</div>

					{/* Footer Section */}
					<AnimatePresence>
						{/* {isOpen && (
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 20 }}
								transition={{ duration: 0.3 }}
								className="sidebar_footer">
								<div className="footer_content">
									<div className="version_info">
										<span className="version_label">Version</span>
										<span className="version_number">2.1.0</span>
									</div>
								</div>
							</motion.div>
						)} */}
					</AnimatePresence>
				</motion.div>

				{/* Main Content */}
				<motion.div
					className="main_content"
					animate={{
						marginLeft: isOpen ? "200px" : "00px",
						transition: {
							duration: 0.4,
							ease: [0.23, 1, 0.32, 1],
						},
					}}>
					<main className="content_wrapper">{children}</main>
				</motion.div>
			</div>
		</>
	);
};

export default Sidebar;
