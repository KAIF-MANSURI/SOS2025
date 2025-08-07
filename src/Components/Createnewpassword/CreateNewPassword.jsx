import React, { useState, useEffect } from "react";
import "./CreateNewPassword.css";
import logo from "../../assets/images/Whitelogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowLeft,
	faLock,
	faEye,
	faEyeSlash,
	faCheck,
	faKey,
} from "@fortawesome/free-solid-svg-icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import axios from "../Common/Api/index";
import Backdrop from "@mui/material/Backdrop";
import { toast } from "react-toastify";

const CreateNewPasswordSchema = Yup.object({
	newPassword: Yup.string()
		.min(8, "Password must be at least 8 characters")
		.matches(
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
			"Password must contain uppercase, lowercase, number and special character"
		)
		.required("New password is required"),
	confirmPassword: Yup.string()
		.oneOf([Yup.ref("newPassword"), null], "Passwords must match")
		.required("Please confirm your password"),
});

const initialValues = {
	newPassword: "",
	confirmPassword: "",
};

const CreateNewPassword = () => {
	const [loading, setLoading] = useState(false);
	const [focusedField, setFocusedField] = useState("");
	const [showNewPassword, setShowNewPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [passwordUpdated, setPasswordUpdated] = useState(false);

	const navigate = useNavigate();

	// useEffect(() => {
	// 	// Check if user came from OTP verification
	// 	const resetEmail = localStorage.getItem("resetEmail");
	// 	console.log("RESET EMAIL:", resetEmail);
	// 	if (!resetEmail) {
	// 		navigate("/ForgotPassword");
	// 		return;
	// 	}
	// }, [navigate]);

	const onSubmit = async (values) => {
		setLoading(true);
		try {
			const resetEmail = localStorage.getItem("resetEmail");

			// Replace with your actual API endpoint
			const res = await axios.post(
				"v1/admin/reset-password",
				{
					email: resetEmail,
					newPassword: values.newPassword,
					confirmPassword: values.confirmPassword,
				},
				{
					headers: {
						"Content-Type": "application/json",
					},
				}
			);

			if (res.data.status === 1) {
				setPasswordUpdated(true);
				toast.success("Password updated successfully!", {
					position: "top-right",
				});

				// Clear reset email from localStorage
				localStorage.removeItem("resetEmail");

				// Navigate to login after 2 seconds
				setTimeout(() => {
					navigate("/");
				}, 2000);
			} else {
				toast.error(res.data.message || "Failed to update password", {
					position: "top-right",
				});
			}
		} catch (error) {
			console.error("Password reset error:", error);
			if (error.message === "Network Error") {
				toast.error("Network error. Please try again.", {
					position: "top-right",
				});
			} else if (error.response?.data?.message) {
				toast.error(error.response.data.message, {
					position: "top-right",
				});
			} else {
				toast.error("Failed to update password. Please try again.", {
					position: "top-right",
				});
			}
		} finally {
			setLoading(false);
		}
	};

	const { values, handleBlur, handleChange, touched, handleSubmit, errors } =
		useFormik({
			initialValues,
			validationSchema: CreateNewPasswordSchema,
			onSubmit,
		});

	const handleFocus = (fieldName) => {
		setFocusedField(fieldName);
	};

	const handleBlurCustom = (e, fieldName) => {
		setFocusedField("");
		handleBlur(e);
	};

	const handleBackToOTP = () => {
		navigate("/OtpVerification");
	};

	const toggleNewPasswordVisibility = () => {
		setShowNewPassword(!showNewPassword);
	};

	const toggleConfirmPasswordVisibility = () => {
		setShowConfirmPassword(!showConfirmPassword);
	};

	return (
		<div className="create_password_main_container">
			<div className="create_password_background_overlay"></div>
			<div className="create_password_floating_shapes">
				<div className="create_password_shape create_password_shape-1"></div>
				<div className="create_password_shape create_password_shape-2"></div>
				<div className="create_password_shape create_password_shape-3"></div>
				<div className="create_password_shape create_password_shape-4"></div>
			</div>

			<div className="create_password_wrapper">
				<div className="create_password_card_modern">
					<div className="create_password_card_glow"></div>

					<div className="create_password_back_button_container">
						<button
							type="button"
							onClick={handleBackToOTP}
							className="create_password_back_button">
							<FontAwesomeIcon icon={faArrowLeft} />
							<span>Back</span>
						</button>
					</div>

					<div className="create_password_logo_section">
						<div className="create_password_logo_container">
							<img
								src={logo}
								alt="Admin Logo"
								className="create_password_logo_image"
							/>
						</div>
					</div>

					<div className="create_password_header_section">
						<div className="create_password_key_container">
							<FontAwesomeIcon
								icon={faKey}
								className="create_password_key_icon"
							/>
						</div>
						<h1 className="create_password_title">Create New Password</h1>
						<p className="create_password_subtitle">
							{passwordUpdated
								? "Password updated successfully! Redirecting to login..."
								: "Your new password must be different from previously used passwords"}
						</p>
					</div>

					{passwordUpdated ? (
						<div className="create_password_success_animation_container">
							<div className="create_password_success_checkmark">
								<FontAwesomeIcon
									icon={faCheck}
									className="create_password_success_icon"
								/>
							</div>
							<p className="create_password_success_message">
								Password updated successfully! <br />
								Redirecting to login...
							</p>
						</div>
					) : (
						<div className="create_password_form_container">
							<form onSubmit={handleSubmit} className="create_password_form">
								<div className="create_password_input_group">
									<div
										className={`create_password_input_wrapper ${
											focusedField === "newPassword" ? "focused" : ""
										} ${values.newPassword ? "has_value" : ""}`}>
										<FontAwesomeIcon
											icon={faLock}
											className="create_password_input_icon"
										/>
										<input
											type={showNewPassword ? "text" : "password"}
											id="newPassword"
											name="newPassword"
											value={values.newPassword}
											onChange={handleChange}
											onFocus={() => handleFocus("newPassword")}
											onBlur={(e) => handleBlurCustom(e, "newPassword")}
											className="create_password_input"
											autoComplete="new-password"
										/>
										<label
											htmlFor="newPassword"
											className="create_password_floating_label">
											New Password
										</label>
										<button
											type="button"
											onClick={toggleNewPasswordVisibility}
											className="create_password_toggle">
											<FontAwesomeIcon
												icon={showNewPassword ? faEyeSlash : faEye}
												className="create_password_toggle_icon"
											/>
										</button>
										<div className="create_password_input_border"></div>
									</div>
									{errors.newPassword && touched.newPassword && (
										<div className="create_password_error_message">
											<span className="create_password_error_text">
												{errors.newPassword}
											</span>
										</div>
									)}
								</div>

								<div className="create_password_input_group">
									<div
										className={`create_password_input_wrapper ${
											focusedField === "confirmPassword" ? "focused" : ""
										} ${values.confirmPassword ? "has_value" : ""}`}>
										<FontAwesomeIcon
											icon={faLock}
											className="create_password_input_icon"
										/>
										<input
											type={showConfirmPassword ? "text" : "password"}
											id="confirmPassword"
											name="confirmPassword"
											value={values.confirmPassword}
											onChange={handleChange}
											onFocus={() => handleFocus("confirmPassword")}
											onBlur={(e) => handleBlurCustom(e, "confirmPassword")}
											className="create_password_input"
											autoComplete="new-password"
										/>
										<label
											htmlFor="confirmPassword"
											className="create_password_floating_label">
											Confirm Password
										</label>
										<button
											type="button"
											onClick={toggleConfirmPasswordVisibility}
											className="create_password_toggle">
											<FontAwesomeIcon
												icon={showConfirmPassword ? faEyeSlash : faEye}
												className="create_password_toggle_icon"
											/>
										</button>
										<div className="create_password_input_border"></div>
									</div>
									{errors.confirmPassword && touched.confirmPassword && (
										<div className="create_password_error_message">
											<span className="create_password_error_text">
												{errors.confirmPassword}
											</span>
										</div>
									)}
								</div>

								<div className="create_password_requirements">
									<h4 className="create_password_requirements_title">
										Password Requirements:
									</h4>
									<ul className="create_password_requirements_list">
										<li
											className={
												values.newPassword.length >= 8 ? "valid" : "invalid"
											}>
											At least 8 characters
										</li>
										<li
											className={
												/[A-Z]/.test(values.newPassword) ? "valid" : "invalid"
											}>
											One uppercase letter
										</li>
										<li
											className={
												/[a-z]/.test(values.newPassword) ? "valid" : "invalid"
											}>
											One lowercase letter
										</li>
										<li
											className={
												/\d/.test(values.newPassword) ? "valid" : "invalid"
											}>
											One number
										</li>
										<li
											className={
												/[@$!%*?&]/.test(values.newPassword)
													? "valid"
													: "invalid"
											}>
											One special character
										</li>
									</ul>
								</div>

								<button
									type="submit"
									disabled={loading}
									className={`create_password_submit_button ${
										loading ? "loading" : ""
									}`}>
									{loading ? (
										<>
											<div className="create_password_button_spinner"></div>
											<span>Updating Password...</span>
										</>
									) : (
										<>
											<FontAwesomeIcon icon={faKey} />
											<span>Update Password</span>
										</>
									)}
								</button>
							</form>
						</div>
					)}
				</div>
			</div>

			{loading && (
				<Backdrop
					sx={{
						color: "#fff",
						zIndex: (theme) => theme.zIndex.drawer + 1,
						backgroundColor: "rgba(0, 0, 0, 0.7)",
					}}
					open={true}>
					<div className="create_password_custom_loader">
						<div className="create_password_loader_ring"></div>
						<div className="create_password_loader_text">
							Updating Password...
						</div>
					</div>
				</Backdrop>
			)}
		</div>
	);
};

export default CreateNewPassword;
