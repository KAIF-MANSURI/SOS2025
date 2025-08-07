import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { FaAngleDown } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const SidebarMenu = ({ showAnimation, route, isOpen, setIsopen }) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const menuAnimation = {
		hidden: {
			height: 0,
			opacity: 0,
			transition: {
				duration: 0.3,
				ease: "easeInOut",
				when: "afterChildren",
			},
		},
		show: {
			opacity: 1,
			height: "auto",
			transition: {
				duration: 0.3,
				ease: "easeInOut",
				when: "beforeChildren",
			},
		},
	};

	const menuItemAnimation = {
		hidden: (i) => ({
			opacity: 0,
			x: -20,
			transition: {
				duration: 0.2,
				delay: i * 0.05,
			},
		}),
		show: (i) => ({
			opacity: 1,
			x: 0,
			transition: {
				duration: 0.2,
				delay: i * 0.05,
			},
		}),
	};

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
		if (!isOpen) {
			setIsopen(true);
		}
	};

	useEffect(() => {
		if (!isOpen) {
			setIsMenuOpen(false);
		}
	}, [isOpen]);

	return (
		<div className="menu_wrapper">
			<motion.div
				className={`menu_item ${isMenuOpen ? "menu_open" : ""}`}
				onClick={toggleMenu}
				whileHover={{ x: 2 }}
				whileTap={{ scale: 0.98 }}>
				<div className="menu_content">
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
				</div>

				<AnimatePresence>
					{isOpen && (
						<motion.div
							className="dropdown_arrow"
							animate={{
								rotate: isMenuOpen ? 180 : 0,
								scale: isMenuOpen ? 1.1 : 1,
							}}
							transition={{ duration: 0.3, ease: "easeInOut" }}>
							<FaAngleDown size={14} />
						</motion.div>
					)}
				</AnimatePresence>

				<div className="nav_indicator"></div>
			</motion.div>

			<AnimatePresence>
				{isMenuOpen && (
					<motion.div
						variants={menuAnimation}
						initial="hidden"
						animate="show"
						exit="hidden"
						className="submenu_container">
						{route.subRoutes.map((subRoute, i) => (
							<motion.div
								key={i}
								variants={menuItemAnimation}
								custom={i}
								className="submenu_item">
								<NavLink
									to={subRoute.path}
									className={({ isActive }) =>
										`nav_link submenu_link ${isActive ? "active" : ""}`
									}>
									<div className="submenu_indicator"></div>
									<div className="nav_icon_wrapper submenu_icon">
										<div className="nav_icon">{subRoute.icon}</div>
									</div>
									<AnimatePresence>
										{isOpen && (
											<motion.div
												variants={showAnimation}
												initial="hidden"
												animate="show"
												exit="hidden"
												className="nav_text">
												{subRoute.name}
											</motion.div>
										)}
									</AnimatePresence>
								</NavLink>
							</motion.div>
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default SidebarMenu;
