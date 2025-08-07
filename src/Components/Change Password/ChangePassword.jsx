import React, { useState } from "react";
import { motion } from "framer-motion";
import "./ChangePassword.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
	FaEye,
	FaEyeSlash,
	FaLock,
	FaShieldAlt,
	FaArrowLeft,
	FaCheck,
	FaTimes,
} from "react-icons/fa";
import axios from "../Common/Api/index";

const ChangePassword = () => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		currentPassword: "",
		newPassword: "",
		confirmPassword: "",
	});
	const [showPasswords, setShowPasswords] = useState({
		current: false,
		new: false,
		confirm: false,
	});
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState({});

	// Password strength validation
	const getPasswordStrength = (password) => {
		let strength = 0;
		const checks = {
			length: password.length >= 8,
			uppercase: /[A-Z]/.test(password),
			lowercase: /[a-z]/.test(password),
			number: /\d/.test(password),
			special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
		};

		Object.values(checks).forEach((check) => {
			if (check) strength++;
		});

		return { strength, checks };
	};

	const passwordStrength = getPasswordStrength(formData.newPassword);

	const getStrengthColor = (strength) => {
		if (strength <= 2) return "#e53e3e";
		if (strength <= 3) return "#f6ad55";
		if (strength <= 4) return "#68d391";
		return "#48bb78";
	};

	const getStrengthText = (strength) => {
		if (strength <= 2) return "Weak";
		if (strength <= 3) return "Fair";
		if (strength <= 4) return "Good";
		return "Strong";
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));

		// Clear errors when user starts typing
		if (errors[name]) {
			setErrors((prev) => ({
				...prev,
				[name]: "",
			}));
		}
	};

	const togglePasswordVisibility = (field) => {
		setShowPasswords((prev) => ({
			...prev,
			[field]: !prev[field],
		}));
	};

	const validateForm = () => {
		const newErrors = {};

		if (!formData.currentPassword) {
			newErrors.currentPassword = "Current password is required";
		}

		if (!formData.newPassword) {
			newErrors.newPassword = "New password is required";
		} else if (formData.newPassword.length < 8) {
			newErrors.newPassword = "Password must be at least 8 characters";
		}

		if (!formData.confirmPassword) {
			newErrors.confirmPassword = "Please confirm your password";
		} else if (formData.newPassword !== formData.confirmPassword) {
			newErrors.confirmPassword = "Passwords do not match";
		}

		if (formData.currentPassword === formData.newPassword) {
			newErrors.newPassword =
				"New password must be different from current password";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			toast.error("Please fix the errors below");
			return;
		}

		setLoading(true);

		try {
			// Get the token from localStorage (adjust this based on where you store your token)
			const tokenData = JSON.parse(localStorage.getItem("login"));

			// Make API call to change password
			const response = await axios.post(
				"v1/admin/changePassword",
				{
					old_password: formData.currentPassword,
					new_password: formData.newPassword,
				},
				{
					headers: {
						"Content-Type": "application/json",
						Authorization: `${tokenData.data.data.token}`,
					},
				}
			);

			// Handle successful response
			if (response.status === 200 || response.status === 201) {
				toast.success("Password updated successfully!");
				setFormData({
					currentPassword: "",
					newPassword: "",
					confirmPassword: "",
				});

				// Navigate back to profile after a short delay
				setTimeout(() => {
					navigate("/Profile");
				}, 1500);
			}
		} catch (error) {
			console.error("Error updating password:", error);

			// Handle different error scenarios
			if (error.response) {
				const status = error.response.status;
				const errorMessage =
					error.response.data?.message || error.response.data?.error;

				switch (status) {
					case 400:
						toast.error(errorMessage || "Invalid password format");
						break;
					case 401:
						toast.error("Current password is incorrect");
						break;
					case 403:
						toast.error("You don't have permission to change password");
						break;
					case 422:
						toast.error(errorMessage || "Password validation failed");
						break;
					case 500:
						toast.error("Server error. Please try again later");
						break;
					default:
						toast.error(
							errorMessage || "Failed to update password. Please try again."
						);
				}
			} else if (error.request) {
				toast.error(
					"Network error. Please check your connection and try again."
				);
			} else {
				toast.error("An unexpected error occurred. Please try again.");
			}
		} finally {
			setLoading(false);
		}
	};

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

	return (
		<motion.div
			className="change_password_container"
			variants={pageVariants}
			initial="initial"
			animate="animate">
			{/* Header Section */}
			<div className="password_header_section">
				<div className="password_header_content">
					<motion.button
						className="back_button"
						onClick={() => navigate("/profile")}
						whileHover={{ scale: 1.05, x: -2 }}
						whileTap={{ scale: 0.95 }}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.3 }}>
						<FaArrowLeft className="back_icon" />
						Back to Profile
					</motion.button>
				</div>
			</div>

			{/* Main Content */}
			<div className="password_main_content">
				<motion.div
					className="password_card_container"
					variants={cardVariants}
					initial="initial"
					animate="animate">
					<div className="password_card">
						<form onSubmit={handleSubmit} className="password_form">
							{/* Current Password */}
							<motion.div
								className="form_group"
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.6 }}>
								<label className="form_label">
									<FaLock className="label_icon" />
									Current Password
								</label>
								<div className="input_wrapper">
									<input
										type={showPasswords.current ? "text" : "password"}
										name="currentPassword"
										value={formData.currentPassword}
										onChange={handleInputChange}
										className={`form_input ${
											errors.currentPassword ? "error" : ""
										}`}
										placeholder="Enter your current password"
									/>
									<button
										type="button"
										className="password_toggle"
										onClick={() => togglePasswordVisibility("current")}>
										{showPasswords.current ? <FaEyeSlash /> : <FaEye />}
									</button>
								</div>
								{errors.currentPassword && (
									<span className="error_message">
										{errors.currentPassword}
									</span>
								)}
							</motion.div>

							{/* New Password */}
							<motion.div
								className="form_group"
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.7 }}>
								<label className="form_label">
									<FaLock className="label_icon" />
									New Password
								</label>
								<div className="input_wrapper">
									<input
										type={showPasswords.new ? "text" : "password"}
										name="newPassword"
										value={formData.newPassword}
										onChange={handleInputChange}
										className={`form_input ${
											errors.newPassword ? "error" : ""
										}`}
										placeholder="Enter your new password"
									/>
									<button
										type="button"
										className="password_toggle"
										onClick={() => togglePasswordVisibility("new")}>
										{showPasswords.new ? <FaEyeSlash /> : <FaEye />}
									</button>
								</div>
								{errors.newPassword && (
									<span className="error_message">{errors.newPassword}</span>
								)}

								{/* Password Strength Indicator */}
								{formData.newPassword && (
									<motion.div
										className="password_strength"
										initial={{ opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: "auto" }}
										transition={{ duration: 0.3 }}>
										<div className="strength_header">
											<span className="strength_label">Password Strength:</span>
											<span
												className="strength_text"
												style={{
													color: getStrengthColor(passwordStrength.strength),
												}}>
												{getStrengthText(passwordStrength.strength)}
											</span>
										</div>
										<div className="strength_bar">
											<div
												className="strength_fill"
												style={{
													width: `${(passwordStrength.strength / 5) * 100}%`,
													backgroundColor: getStrengthColor(
														passwordStrength.strength
													),
												}}></div>
										</div>
										<div className="strength_requirements">
											{Object.entries(passwordStrength.checks).map(
												([key, met]) => (
													<div
														key={key}
														className={`requirement ${met ? "met" : ""}`}>
														{met ? <FaCheck /> : <FaTimes />}
														<span>
															{key === "length" && "At least 8 characters"}
															{key === "uppercase" && "Uppercase letter"}
															{key === "lowercase" && "Lowercase letter"}
															{key === "number" && "Number"}
															{key === "special" && "Special character"}
														</span>
													</div>
												)
											)}
										</div>
									</motion.div>
								)}
							</motion.div>

							{/* Confirm Password */}
							<motion.div
								className="form_group"
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.8 }}>
								<label className="form_label">
									<FaLock className="label_icon" />
									Confirm New Password
								</label>
								<div className="input_wrapper">
									<input
										type={showPasswords.confirm ? "text" : "password"}
										name="confirmPassword"
										value={formData.confirmPassword}
										onChange={handleInputChange}
										className={`form_input ${
											errors.confirmPassword ? "error" : ""
										}`}
										placeholder="Confirm your new password"
									/>
									<button
										type="button"
										className="password_toggle"
										onClick={() => togglePasswordVisibility("confirm")}>
										{showPasswords.confirm ? <FaEyeSlash /> : <FaEye />}
									</button>
								</div>
								{errors.confirmPassword && (
									<span className="error_message">
										{errors.confirmPassword}
									</span>
								)}
								{formData.confirmPassword &&
									formData.newPassword === formData.confirmPassword && (
										<span className="success_message">
											<FaCheck /> Passwords match
										</span>
									)}
							</motion.div>

							{/* Submit Button */}
							<motion.button
								type="submit"
								className="update_button"
								disabled={loading}
								whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -2 }}
								whileTap={{ scale: loading ? 1 : 0.98 }}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.9 }}>
								{loading ? (
									<>
										<div className="loading_spinner"></div>
										Updating Password...
									</>
								) : (
									<>
										<FaShieldAlt className="button_icon" />
										Update Password
									</>
								)}
							</motion.button>
						</form>
					</div>
				</motion.div>
			</div>
		</motion.div>
	);
};

export default ChangePassword;
