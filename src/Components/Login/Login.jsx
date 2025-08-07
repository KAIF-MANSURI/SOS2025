import React, { useState } from "react";
import "./Login.css";
import logo from "../../assets/images/Whitelogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faEye,
	faEyeSlash,
	faEnvelope,
	faLock,
} from "@fortawesome/free-solid-svg-icons";
import { useFormik } from "formik";
import { LoginSchemas } from "../../Schemas/index";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "../Common/Api/index";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { toast } from "react-toastify";
import Waves from "../Common/Api/Waves/Waves";

const initialValues = {
	Email: "",
	Password: "",
};

const Login = () => {
	const [loading, setLoading] = useState(false);
	const [passwordShown, setPasswordShown] = useState(false);
	const [focusedField, setFocusedField] = useState("");

	const togglePasswordVisibility = () => {
		setPasswordShown((passwordShown) => !passwordShown);
	};

	const navigate = useNavigate();
	const location = useLocation();

	const onSubmit = async () => {
		setLoading(true);
		try {
			const res = await axios.post(
				"v1/admin/login",
				{
					email: values.Email,
					password: values.Password,
				},
				{
					headers: {
						"Content-Type": "application/json",
					},
				}
			);
			if (res.data.status == 0) {
				toast.error(res.data.message, {
					position: "top-right",
				});
			} else if (res.data.status == 1) {
				navigate("/DashBoard");
				toast.success(res.data.message, {
					position: "top-right",
				});
				localStorage.setItem("login", JSON.stringify(res));
			}
			setLoading(false);
			console.log(res);
		} catch (error) {
			setLoading(false);
			console.log(error);
			if (error.message == "Network Error") {
				toast.error(error.message, {
					position: "top-right",
				});
			}
			if (error.response.data.status == 0) {
				toast.error(error.response.data.message, {
					position: "top-right",
				});
			}
		}
	};

	const {
		values,
		handleBlur,
		handleChange,
		touched,
		handleSubmit,
		errors,
		setFieldValue,
	} = useFormik({
		initialValues: initialValues,
		validationSchema: LoginSchemas,
		onSubmit,
	});

	const [selectedAdmin, setSelectedAdmin] = useState("");

	const handleSelectChange = (event) => {
		const { value } = event.target;
		setFieldValue("Admin", value);
	};

	const handleFocus = (fieldName) => {
		setFocusedField(fieldName);
	};

	const handleBlurCustom = (e, fieldName) => {
		setFocusedField("");
		handleBlur(e);
	};

	const handleForgotPassword = () => {
		navigate("/ForgotPassword");
	};

	return (
		<>
			<div className="main_container">
				<div className="background_overlay"></div>
				<div className="floating_shapes">
					<div className="shape shape-1"></div>
					<div className="shape shape-2"></div>
					<div className="shape shape-3"></div>
					<div className="shape shape-4"></div>
				</div>

				<div className="login_wrapper">
					<div className="login_card_modern">
						<div className="card_glow"></div>

						<div className="logo_section_login">
							<div className="logo_container_login">
								<img src={logo} alt="Admin Logo" className="logo_image" />
							</div>
						</div>

						<div className="welcome_section">
							<h1 className="welcome_title">Welcome Back</h1>
							<p className="welcome_subtitle">
								Sign in to your admin dashboard
							</p>
						</div>

						<div className="form_container">
							<form onSubmit={handleSubmit} className="modern_form">
								<div className="input_group">
									<div
										className={`input_wrapper ${
											focusedField === "Email" ? "focused" : ""
										} ${values.Email ? "has_value" : ""}`}>
										<FontAwesomeIcon icon={faEnvelope} className="input_icon" />
										<input
											type="email"
											id="email"
											name="Email"
											value={values.Email}
											onChange={handleChange}
											onFocus={() => handleFocus("Email")}
											onBlur={(e) => handleBlurCustom(e, "Email")}
											className="modern_input"
											autoComplete="email"
										/>
										<label htmlFor="email" className="floating_label">
											Email Address
										</label>
										<div className="input_border"></div>
									</div>
									{errors.Email && touched.Email && (
										<div className="error_message">
											<span className="error_text">{errors.Email}</span>
										</div>
									)}
								</div>

								<div className="input_group">
									<div
										className={`input_wrapper ${
											focusedField === "Password" ? "focused" : ""
										} ${values.Password ? "has_value" : ""}`}>
										<FontAwesomeIcon icon={faLock} className="input_icon" />
										<input
											type={passwordShown ? "text" : "password"}
											id="password"
											name="Password"
											value={values.Password}
											onChange={handleChange}
											onFocus={() => handleFocus("Password")}
											onBlur={(e) => handleBlurCustom(e, "Password")}
											className="modern_input"
											autoComplete="current-password"
										/>
										<label htmlFor="password" className="floating_label">
											Password
										</label>
										<button
											type="button"
											onClick={togglePasswordVisibility}
											className="password_toggle">
											<FontAwesomeIcon
												icon={passwordShown ? faEyeSlash : faEye}
												className="toggle_icon"
											/>
										</button>
										<div className="input_border"></div>
									</div>
									{errors.Password && touched.Password && (
										<div className="error_message">
											<span className="error_text">{errors.Password}</span>
										</div>
									)}
								</div>

								<div className="forgot_password_section">
									<button
										type="button"
										onClick={handleForgotPassword}
										className="forgot_password_link">
										Forgot Password?
									</button>
								</div>

								<button
									type="submit"
									disabled={loading}
									className={`login_button ${loading ? "loading" : ""}`}>
									{loading ? (
										<>
											<div className="button_spinner"></div>
											<span>Signing in...</span>
										</>
									) : (
										<>
											<span>Sign In</span>
											<div className="button_arrow">→</div>
										</>
									)}
								</button>
							</form>
						</div>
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
						<div className="custom_loader">
							<div className="loader_ring"></div>
							<div className="loader_text">Loading...</div>
						</div>
					</Backdrop>
				)}
			</div>
		</>
	);
};

export default Login;
