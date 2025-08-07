import React, { useState } from "react";
import "./ForgotPassword.css";
import logo from "../../assets/images/Whitelogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faEnvelope,
	faArrowLeft,
	faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import axios from "../Common/Api/index";
import Backdrop from "@mui/material/Backdrop";
import { toast } from "react-toastify";

const ForgotPasswordSchema = Yup.object({
	email: Yup.string()
		.email("Please enter a valid email address")
		.required("Email is required"),
});

const initialValues = {
	email: "",
};

const ForgotPassword = () => {
	const [loading, setLoading] = useState(false);
	const [focusedField, setFocusedField] = useState("");
	const [emailSent, setEmailSent] = useState(false);

	const navigate = useNavigate();

	const onSubmit = async (values) => {
		setLoading(true);
		try {
			// Replace with your actual API endpoint
			const res = await axios.post(
				"v1/admin/forgot-password",
				{
					email: values.email,
				},
				{
					headers: {
						"Content-Type": "application/json",
					},
				}
			);

			if (res.data.status === 1) {
				setEmailSent(true);
				toast.success("OTP sent successfully to your email", {
					position: "top-right",
				});

				// Store email for OTP verification
				localStorage.setItem("resetEmail", values.email);

				// Navigate to OTP verification after 2 seconds
				setTimeout(() => {
					navigate("/OtpVerification");
				}, 2000);
			} else {
				toast.error(res.data.message || "Failed to send OTP", {
					position: "top-right",
				});
			}
		} catch (error) {
			console.error("Forgot password error:", error);
			if (error.message === "Network Error") {
				toast.error("Network error. Please try again.", {
					position: "top-right",
				});
			} else if (error.response?.data?.message) {
				toast.error(error.response.data.message, {
					position: "top-right",
				});
			} else {
				toast.error("Something went wrong. Please try again.", {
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
			validationSchema: ForgotPasswordSchema,
			onSubmit,
		});

	const handleFocus = (fieldName) => {
		setFocusedField(fieldName);
	};

	const handleBlurCustom = (e, fieldName) => {
		setFocusedField("");
		handleBlur(e);
	};

	const handleBackToLogin = () => {
		navigate("/");
	};

	return (
		<div className="forgot_main_container">
			<div className="forgot_background_overlay"></div>
			<div className="forgot_floating_shapes">
				<div className="forgot_shape forgot_shape-1"></div>
				<div className="forgot_shape forgot_shape-2"></div>
				<div className="forgot_shape forgot_shape-3"></div>
				<div className="forgot_shape forgot_shape-4"></div>
			</div>

			<div className="forgot_wrapper">
				<div className="forgot_card_modern">
					<div className="forgot_card_glow"></div>

					<div className="forgot_back_button_container">
						<button
							type="button"
							onClick={handleBackToLogin}
							className="forgot_back_button">
							<FontAwesomeIcon icon={faArrowLeft} />
							<span>Back to Login</span>
						</button>
					</div>

					<div className="forgot_logo_section">
						<div className="forgot_logo_container">
							<img src={logo} alt="Admin Logo" className="forgot_logo_image" />
						</div>
					</div>

					<div className="forgot_header_section">
						<h1 className="forgot_title">Forgot Password?</h1>
						<p className="forgot_subtitle">
							{emailSent
								? "Check your email for the OTP code"
								: "Enter your email address and we'll send you an OTP to reset your password"}
						</p>
					</div>

					{emailSent ? (
						<div className="success_animation_container">
							<div className="success_checkmark">
								<FontAwesomeIcon icon={faPaperPlane} className="success_icon" />
							</div>
							<p className="success_message_forgot">
								OTP sent successfully! <br />
								Redirecting to verification...
							</p>
						</div>
					) : (
						<div className="forgot_form_container">
							<form onSubmit={handleSubmit} className="forgot_form">
								<div className="forgot_input_group">
									<div
										className={`forgot_input_wrapper ${
											focusedField === "email" ? "focused" : ""
										} ${values.email ? "has_value" : ""}`}>
										<FontAwesomeIcon
											icon={faEnvelope}
											className="forgot_input_icon"
										/>
										<input
											type="email"
											id="email"
											name="email"
											value={values.email}
											onChange={handleChange}
											onFocus={() => handleFocus("email")}
											onBlur={(e) => handleBlurCustom(e, "email")}
											className="forgot_input"
											autoComplete="email"
										/>
										<label htmlFor="email" className="forgot_floating_label">
											Email Address
										</label>
										<div className="forgot_input_border"></div>
									</div>
									{errors.email && touched.email && (
										<div className="forgot_error_message">
											<span className="forgot_error_text">{errors.email}</span>
										</div>
									)}
								</div>

								<button
									type="submit"
									disabled={loading}
									className={`forgot_submit_button ${
										loading ? "loading" : ""
									}`}>
									{loading ? (
										<>
											<div className="forgot_button_spinner"></div>
											<span>Sending OTP...</span>
										</>
									) : (
										<>
											<FontAwesomeIcon icon={faPaperPlane} />
											<span>Send OTP</span>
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
					<div className="forgot_custom_loader">
						<div className="forgot_loader_ring"></div>
						<div className="forgot_loader_text">Sending OTP...</div>
					</div>
				</Backdrop>
			)}
		</div>
	);
};

export default ForgotPassword;
