import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./EditProfile.css";
import camera from "../../assets/images/camera.png";
import ChangePassword from "../../Modals/ChangePassword/ChangePassword";
import axios from "../Common/Api/index";
import { Backdrop, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import Profile from "../../assets/images/profile.png";
import { LiaGreaterThanSolid } from "react-icons/lia";
import { EditProfileSchemas } from "../../Schemas";
import { GlobalContext } from "../../../GlobalContext";
import {
	FaUser,
	FaEnvelope,
	FaCamera,
	FaEdit,
	FaKey,
	FaHome,
	FaSave,
	FaUserCircle,
} from "react-icons/fa";
import { MdEdit, MdSave } from "react-icons/md";

const initialValues = {
	FullName: "",
	LastName: "",
	email: "",
};

const EditProfile = () => {
	const { context, setcontext } = useContext(GlobalContext);
	const changePassNavigate = useNavigate();
	const [loading, setloading] = useState(false);
	const [profileLoading, setProfileLoading] = useState(true);
	const [getdata, setGetdata] = useState("");
	const [data, setData] = useState("");
	const [open, setOpen] = useState(false);
	const [profileData, setProfileData] = useState(null);
	const token = JSON.parse(localStorage.getItem("login"));
	const [Image, setImage] = useState({ img: "" });
	const [imgfile, setimgfile] = useState();
	const Apiurl = "http://3.72.244.24:3000/";

	// Fetch admin profile data
	const fetchProfileData = async () => {
		setProfileLoading(true);
		try {
			let config = {
				url: "v1/admin/adminProfile",
				method: "get",
				headers: {
					Authorization: `${token.data.data.token}`,
				},
			};

			const response = await axios(config);
			if (response.data.status === 1) {
				setProfileData(response.data.data);
				// Set form values with fetched data
				setFieldValue("FullName", response.data.data.firstName || "");
				setFieldValue("LastName", response.data.data.lastName || "");
				setFieldValue("email", response.data.data.email || "");
				setImage({
					img: response.data.data.image ? `${response.data.data.image}` : "",
				});
			} else {
				toast.error(response.data.message || "Failed to fetch profile data");
			}
		} catch (error) {
			console.error("Error fetching profile:", error);
			toast.error("Failed to fetch profile data");
		} finally {
			setProfileLoading(false);
		}
	};

	const onSubmit = async () => {
		setloading(true);
		const formdata = new FormData();
		if (imgfile) {
			formdata.append("image", imgfile);
		}
		formdata.append("firstName", values.FullName);
		formdata.append("lastName", values.LastName);
		formdata.append("email", values.email);

		try {
			let config = {
				url: "v1/admin/updateProfile",
				method: "post",
				data: formdata,
				headers: {
					"Content-Type": "multipart/form-data",
					Authorization: `${token.data.data.token}`,
				},
			};

			const response = await axios(config);
			if (response.data.status == 0) {
				toast.error(response.data.message, {
					position: "top-right",
				});
			} else if (response.data.status == 1) {
				localStorage.setItem("login", JSON.stringify(response));
				toast.success(response.data.message, {
					position: "top-right",
				});
				// Refresh profile data
				fetchProfileData();
				setcontext(true);
			}
		} catch (error) {
			console.error("Update error:", error);
			toast.error("Failed to update profile");
		} finally {
			setloading(false);
		}
	};

	useEffect(() => {
		fetchProfileData();
	}, []);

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
		validationSchema: EditProfileSchemas,
		onSubmit,
	});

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

	if (profileLoading) {
		return (
			<div className="profile_loading_container">
				<div className="profile_loading_content">
					<div className="loading_spinner"></div>
					<p>Loading profile...</p>
				</div>
			</div>
		);
	}

	return (
		<>
			<ChangePassword show={open} onHide={() => setOpen(false)} />

			<motion.div
				className="modern_profile_container"
				variants={pageVariants}
				initial="initial"
				animate="animate">
				{/* Main Content */}
				<div className="profile_main_content">
					<motion.div
						className="profile_card"
						variants={cardVariants}
						initial="initial"
						animate="animate">
						<div className="profile_card_header">
							<h2 className="card_title">
								<MdEdit className="card_icon" />
								Profile Information
							</h2>
							<p className="card_subtitle">
								Update your personal information and profile picture
							</p>
						</div>

						<form onSubmit={handleSubmit} className="profile_form">
							<div className="form_layout">
								{/* Profile Image Section */}
								<motion.div
									className="profile_image_section"
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.3 }}>
									<div className="image_upload_container">
										<div className="current_image_wrapper">
											<img
												src={Image.img || Profile}
												alt="Profile"
												className="current_profile_image"
											/>
											<label
												htmlFor="imageUpload"
												className="image_upload_overlay">
												<FaCamera className="camera_icon" />
												<span>Change Photo</span>
											</label>
										</div>
										<input
											id="imageUpload"
											type="file"
											accept="image/*"
											onChange={(e) => {
												if (e.target.files[0]) {
													setImage({
														img: URL.createObjectURL(e.target.files[0]),
													});
													setimgfile(e.target.files[0]);
												}
											}}
											className="hidden_file_input"
										/>
									</div>
								</motion.div>

								{/* Form Fields Section */}
								<motion.div
									className="form_fields_section"
									initial={{ opacity: 0, x: 20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.4 }}>
									<div className="form_grid">
										{/* First Name */}
										<div className="form_group">
											<label className="form_label">
												<FaUser className="label_icon" />
												First Name
											</label>
											<div className="input_wrapper">
												<input
													type="text"
													name="FullName"
													value={values.FullName}
													onChange={handleChange}
													onBlur={handleBlur}
													placeholder="Enter your first name"
													className={`form_input ${
														touched.FullName && errors.FullName ? "error" : ""
													}`}
												/>
											</div>
											{touched.FullName && errors.FullName && (
												<span className="error_message">{errors.FullName}</span>
											)}
										</div>

										{/* Last Name */}
										<div className="form_group">
											<label className="form_label">
												<FaUser className="label_icon" />
												Last Name
											</label>
											<div className="input_wrapper">
												<input
													type="text"
													name="LastName"
													value={values.LastName}
													onChange={handleChange}
													onBlur={handleBlur}
													placeholder="Enter your last name"
													className={`form_input ${
														touched.LastName && errors.LastName ? "error" : ""
													}`}
												/>
											</div>
											{touched.LastName && errors.LastName && (
												<span className="error_message">{errors.LastName}</span>
											)}
										</div>

										{/* Email */}
										<div className="form_group full_width">
											<label className="form_label">
												<FaEnvelope className="label_icon" />
												Email Address
											</label>
											<div className="input_wrapper">
												<input
													type="email"
													name="email"
													value={values.email}
													onChange={handleChange}
													onBlur={handleBlur}
													placeholder="Enter your email address"
													className={`form_input ${
														touched.email && errors.email ? "error" : ""
													}`}
												/>
											</div>
											{touched.email && errors.email && (
												<span className="error_message">{errors.email}</span>
											)}
										</div>
									</div>

									{/* Action Buttons */}
									<div className="form_actions">
										<motion.button
											type="button"
											className="secondary_button"
											onClick={() => changePassNavigate("/ChangePassword")}
											whileHover={{ scale: 1.02 }}
											whileTap={{ scale: 0.98 }}>
											<FaKey className="button_icon" />
											Change Password
										</motion.button>

										<motion.button
											type="submit"
											className="primary_button"
											disabled={loading}
											whileHover={{ scale: 1.02 }}
											whileTap={{ scale: 0.98 }}>
											{loading ? (
												<>
													<div className="button_spinner"></div>
													Updating...
												</>
											) : (
												<>
													<FaSave className="button_icon" />
													Update Profile
												</>
											)}
										</motion.button>
									</div>
								</motion.div>
							</div>
						</form>
					</motion.div>
				</div>
			</motion.div>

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
							<p>Updating your profile...</p>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default EditProfile;
