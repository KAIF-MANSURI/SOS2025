import React, { useState, useEffect, useRef } from "react";
import "./OTPVerification.css";
import logo from "../../assets/images/Whitelogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowLeft,
	faShieldAlt,
	faCheck,
	faRedo,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import axios from "../Common/Api/index";
import Backdrop from "@mui/material/Backdrop";
import { toast } from "react-toastify";

const OTPVerification = () => {
	const [otp, setOtp] = useState(["", "", "", "", "", ""]);
	const [loading, setLoading] = useState(false);
	const [resendLoading, setResendLoading] = useState(false);
	const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
	const [canResend, setCanResend] = useState(false);
	const [isVerified, setIsVerified] = useState(false);
	const [focusedIndex, setFocusedIndex] = useState(0);

	const inputRefs = useRef([]);
	const navigate = useNavigate();

	useEffect(() => {
		// Check if email exists in localStorage
		const resetEmail = localStorage.getItem("resetEmail");
		if (!resetEmail) {
			navigate("/ForgotPassword");
			return;
		}

		// Start countdown timer
		const timer = setInterval(() => {
			setTimeLeft((prevTime) => {
				if (prevTime <= 1) {
					setCanResend(true);
					clearInterval(timer);
					return 0;
				}
				return prevTime - 1;
			});
		}, 1000);

		// Focus first input
		inputRefs.current[0]?.focus();

		return () => clearInterval(timer);
	}, [navigate]);

	const handleOtpChange = (index, value) => {
		if (value.length > 1) return;

		const newOtp = [...otp];
		newOtp[index] = value;
		setOtp(newOtp);

		// Move to next input if value is entered
		if (value && index < 5) {
			inputRefs.current[index + 1]?.focus();
			setFocusedIndex(index + 1);
		}
	};

	const handleKeyDown = (index, e) => {
		if (e.key === "Backspace") {
			if (!otp[index] && index > 0) {
				inputRefs.current[index - 1]?.focus();
				setFocusedIndex(index - 1);
			}
		} else if (e.key === "ArrowLeft" && index > 0) {
			inputRefs.current[index - 1]?.focus();
			setFocusedIndex(index - 1);
		} else if (e.key === "ArrowRight" && index < 5) {
			inputRefs.current[index + 1]?.focus();
			setFocusedIndex(index + 1);
		}
	};

	const handlePaste = (e) => {
		e.preventDefault();
		const pastedData = e.clipboardData.getData("text");
		const digits = pastedData.replace(/\D/g, "").slice(0, 6);

		if (digits.length === 6) {
			const newOtp = digits.split("");
			setOtp(newOtp);
			inputRefs.current[5]?.focus();
			setFocusedIndex(5);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const otpString = otp.join("");

		if (otpString.length !== 6) {
			toast.error("Please enter complete 6-digit OTP", {
				position: "top-right",
			});
			return;
		}

		setLoading(true);
		try {
			const resetEmail = localStorage.getItem("resetEmail");

			// Replace with your actual API endpoint
			const res = await axios.post(
				"v1/admin/verify-otp",
				{
					email: resetEmail,
					otp: otpString,
				},
				{
					headers: {
						"Content-Type": "application/json",
					},
				}
			);

			if (res.data.status === 1) {
				setIsVerified(true);
				toast.success("OTP verified successfully!", {
					position: "top-right",
				});

				// Clear reset email from localStorage
				localStorage.removeItem("resetEmail");

				// Navigate to login after 2 seconds
				setTimeout(() => {
					navigate("/CreateNewPassword");
				}, 2000);
			} else {
				toast.error(res.data.message || "Invalid OTP. Please try again.", {
					position: "top-right",
				});
			}
		} catch (error) {
			console.error("OTP verification error:", error);
			if (error.message === "Network Error") {
				toast.error("Network error. Please try again.", {
					position: "top-right",
				});
			} else if (error.response?.data?.message) {
				toast.error(error.response.data.message, {
					position: "top-right",
				});
			} else {
				toast.error("Invalid OTP. Please try again.", {
					position: "top-right",
				});
			}
		} finally {
			setLoading(false);
		}
	};

	const handleResendOTP = async () => {
		setResendLoading(true);
		try {
			const resetEmail = localStorage.getItem("resetEmail");

			// Replace with your actual API endpoint
			const res = await axios.post(
				"v1/admin/resend-otp",
				{
					email: resetEmail,
				},
				{
					headers: {
						"Content-Type": "application/json",
					},
				}
			);

			if (res.data.status === 1) {
				toast.success("OTP resent successfully!", {
					position: "top-right",
				});

				// Reset timer
				setTimeLeft(120);
				setCanResend(false);

				// Clear current OTP
				setOtp(["", "", "", "", "", ""]);
				inputRefs.current[0]?.focus();
				setFocusedIndex(0);
			} else {
				toast.error(res.data.message || "Failed to resend OTP", {
					position: "top-right",
				});
			}
		} catch (error) {
			console.error("Resend OTP error:", error);
			toast.error("Failed to resend OTP. Please try again.", {
				position: "top-right",
			});
		} finally {
			setResendLoading(false);
		}
	};

	const handleBackToForgot = () => {
		navigate("/ForgotPassword");
	};

	const formatTime = (seconds) => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins.toString().padStart(2, "0")}:${secs
			.toString()
			.padStart(2, "0")}`;
	};

	return (
		<div className="otp_main_container">
			<div className="otp_background_overlay"></div>
			<div className="otp_floating_shapes">
				<div className="otp_shape otp_shape-1"></div>
				<div className="otp_shape otp_shape-2"></div>
				<div className="otp_shape otp_shape-3"></div>
				<div className="otp_shape otp_shape-4"></div>
			</div>

			<div className="otp_wrapper">
				<div className="otp_card_modern">
					<div className="otp_card_glow"></div>

					<div className="otp_back_button_container">
						<button
							type="button"
							onClick={handleBackToForgot}
							className="otp_back_button">
							<FontAwesomeIcon icon={faArrowLeft} />
							<span>Back</span>
						</button>
					</div>

					<div className="otp_logo_section">
						<div className="otp_logo_container">
							<img src={logo} alt="Admin Logo" className="otp_logo_image" />
						</div>
					</div>

					<div className="otp_header_section">
						<div className="otp_shield_container">
							<FontAwesomeIcon icon={faShieldAlt} className="otp_shield_icon" />
						</div>
						<h1 className="otp_title">Enter Verification Code</h1>
						<p className="otp_subtitle">
							{isVerified
								? "OTP verified successfully! Redirecting to login..."
								: `We've sent a 6-digit code to ${localStorage.getItem(
										"resetEmail"
								  )}`}
						</p>
					</div>

					{isVerified ? (
						<div className="otp_success_animation_container">
							<div className="otp_success_checkmark">
								<FontAwesomeIcon icon={faCheck} className="otp_success_icon" />
							</div>
							<p className="otp_success_message">
								Verification successful! <br />
								Redirecting to login...
							</p>
						</div>
					) : (
						<div className="otp_form_container">
							<form onSubmit={handleSubmit} className="otp_form">
								<div className="otp_inputs_container">
									{otp.map((digit, index) => (
										<input
											key={index}
											ref={(el) => (inputRefs.current[index] = el)}
											type="text"
											value={digit}
											onChange={(e) => handleOtpChange(index, e.target.value)}
											onKeyDown={(e) => handleKeyDown(index, e)}
											onPaste={handlePaste}
											onFocus={() => setFocusedIndex(index)}
											className={`otp_input ${
												focusedIndex === index ? "focused" : ""
											} ${digit ? "has_value" : ""}`}
											maxLength="1"
											inputMode="numeric"
											pattern="[0-9]*"
										/>
									))}
								</div>

								<div className="otp_timer_container">
									{!canResend ? (
										<p className="otp_timer_text">
											Resend OTP in{" "}
											<span className="otp_timer">{formatTime(timeLeft)}</span>
										</p>
									) : (
										<button
											type="button"
											onClick={handleResendOTP}
											disabled={resendLoading}
											className="otp_resend_button">
											{resendLoading ? (
												<>
													<div className="otp_resend_spinner"></div>
													<span>Resending...</span>
												</>
											) : (
												<>
													<FontAwesomeIcon icon={faRedo} />
													<span>Resend OTP</span>
												</>
											)}
										</button>
									)}
								</div>

								<button
									type="submit"
									disabled={loading || otp.join("").length !== 6}
									className={`otp_submit_button ${loading ? "loading" : ""}`}>
									{loading ? (
										<>
											<div className="otp_button_spinner"></div>
											<span>Verifying...</span>
										</>
									) : (
										<>
											<FontAwesomeIcon icon={faShieldAlt} />
											<span>Verify OTP</span>
										</>
									)}
								</button>
							</form>
						</div>
					)}
				</div>
			</div>

			{(loading || resendLoading) && (
				<Backdrop
					sx={{
						color: "#fff",
						zIndex: (theme) => theme.zIndex.drawer + 1,
						backgroundColor: "rgba(0, 0, 0, 0.7)",
					}}
					open={true}>
					<div className="otp_custom_loader">
						<div className="otp_loader_ring"></div>
						<div className="otp_loader_text">
							{loading ? "Verifying OTP..." : "Resending OTP..."}
						</div>
					</div>
				</Backdrop>
			)}
		</div>
	);
};

export default OTPVerification;
