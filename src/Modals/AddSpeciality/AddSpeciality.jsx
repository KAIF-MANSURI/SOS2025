// import React, { useState, useContext, useEffect } from "react";
// import "./AddSpeciality.css";
// import Modal from "react-bootstrap/Modal";
// import { useFormik } from "formik";
// import { AddSpecialitySchemas } from "../../Schemas";
// import axios from "../../Components/Common/Api/index";
// import { Backdrop, CircularProgress } from "@mui/material";
// import { toast } from "react-toastify";
// import { GlobalContext } from "../../../GlobalContext";

// const initialValues = {
//   English: "",
//   Roman: "",
// };

// const AddSpeciality = ({ show, onHide, GetUserdata }) => {
//   const token = JSON.parse(localStorage.getItem("login"));
//   const [loading, setloading] = useState(false);

//   const onSubmit = async (values, { resetForm }) => {
//     setloading(true);
//     try {
//       const res = await axios.post(
//         `v1/metadata/addspeciality`,
//         {
//           nameEn: values.English,
//           nameRo: values.Roman,
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `${token.data.data.token}`,
//           },
//         }
//       );
//       if (res.data.status == 0) {
//         toast.error(res.data.message, {
//           position: "top-right",
//           // theme: "colored",
//         });
//       } else if (res.data.status == 1) {
//         toast.success(res.data.message, {
//           position: "top-right",
//           // theme: "colored",
//         });
//         resetForm();
//         onHide();
//         GetUserdata();
//       }
//       setloading(false);
//       console.log(res);
//     } catch (error) {
//       setloading(false);
//       console.log(error);
//     }
//   };

//   const {
//     values,
//     setFieldValue,
//     resetForm,
//     handleBlur,
//     handleChange,
//     touched,
//     handleSubmit,
//     errors,
//   } = useFormik({
//     initialValues: initialValues,
//     validationSchema: AddSpecialitySchemas,
//     onSubmit,
//   });
//   return (
//     <>
//       <Modal show={show} onHide={onHide} size="md" centered>
//         <div className="Title_and_Close_btnn">
//           <div className="Span_modal_tile_divv">
//             {" "}
//             <span className="Span_modal_tile">ADD SPECIALITY</span>
//           </div>
//           <Modal.Header
//             closeButton
//             style={{
//               border: "none",
//               color: "white",
//             }}></Modal.Header>
//         </div>
//         <form
//           style={{
//             padding: "1.5rem",
//             alignItems: "center",
//           }}
//           onSubmit={handleSubmit}>
//           <div className="errror-ka-liya mt-3">
//             <div>
//               <span className="All_span_same">English</span>
//               <div className="svg-p-div mt-2 ">
//                 <div></div>
//                 <input
//                   className="Input_tagg_pass"
//                   type="text"
//                   placeholder="English"
//                   name="English"
//                   value={values.English}
//                   onChange={handleChange}
//                   onBlur={handleBlur}
//                 />
//               </div>
//               {errors.English && touched.English ? (
//                 <p className="mastu-to-eroor mt-2">{errors.English} </p>
//               ) : null}
//             </div>
//             <div className="mt-2">
//               <span className="All_span_same">Roman</span>
//               <div className="svg-p-div  mt-2 ">
//                 <div></div>
//                 <input
//                   className="Input_tagg_pass"
//                   type="text"
//                   placeholder="Roman"
//                   name="Roman"
//                   value={values.Roman}
//                   onChange={handleChange}
//                   onBlur={handleBlur}
//                 />
//               </div>
//               {errors.Roman && touched.Roman ? (
//                 <p className="mastu-to-eroor mt-2">{errors.Roman} </p>
//               ) : null}
//             </div>
//           </div>
//           <div className="Submi-btnn-pxx-cg">
//             <button type="submit" className="Register-btn">
//               Add
//             </button>
//           </div>
//         </form>
//       </Modal>
//       {!loading && <div></div>}
//       {loading && (
//         <div>
//           <Backdrop
//             sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
//             open={true}
//             // onClick={handleClose}
//           >
//             <span class="loader"></span>
//           </Backdrop>
//         </div>
//       )}
//     </>
//   );
// };

// export default AddSpeciality;

import React, { useState, useContext, useEffect } from "react";
import "./AddSpeciality.css";
import Modal from "react-bootstrap/Modal";
import { useFormik } from "formik";
import { AddSpecialitySchemas } from "../../Schemas";
import axios from "../../Components/Common/Api/index";
import { toast } from "react-toastify";
import { GlobalContext } from "../../../GlobalContext";
import {
	X,
	Plus,
	Globe,
	Languages,
	Loader2,
	CheckCircle,
	AlertCircle,
	Stethoscope,
} from "lucide-react";

const initialValues = {
	English: "",
	Roman: "",
};

const AddSpeciality = ({ show, onHide, GetUserdata }) => {
	const token = JSON.parse(localStorage.getItem("login"));
	const [loading, setLoading] = useState(false);
	const [formTouched, setFormTouched] = useState(false);

	const onSubmit = async (values, { resetForm }) => {
		setLoading(true);
		try {
			const res = await axios.post(
				`v1/metadata/addspeciality`,
				{
					nameEn: values.English,
					nameRo: values.Roman,
				},
				{
					headers: {
						"Content-Type": "application/json",
						Authorization: `${token.data.data.token}`,
					},
				}
			);
			if (res.data.status == 0) {
				toast.error(res.data.message, {
					position: "top-right",
				});
			} else if (res.data.status == 1) {
				toast.success(res.data.message, {
					position: "top-right",
				});
				resetForm();
				setFormTouched(false);
				onHide();
				GetUserdata();
			}
			setLoading(false);
			console.log(res);
		} catch (error) {
			setLoading(false);
			console.log(error);
			toast.error("Failed to add speciality. Please try again.", {
				position: "top-right",
			});
		}
	};

	const {
		values,
		setFieldValue,
		resetForm,
		handleBlur,
		handleChange,
		touched,
		handleSubmit,
		errors,
	} = useFormik({
		initialValues: initialValues,
		validationSchema: AddSpecialitySchemas,
		onSubmit,
	});

	const handleInputChange = (e) => {
		handleChange(e);
		setFormTouched(true);
	};

	const handleClose = () => {
		if (formTouched) {
			if (
				window.confirm(
					"You have unsaved changes. Are you sure you want to close?"
				)
			) {
				resetForm();
				setFormTouched(false);
				onHide();
			}
		} else {
			onHide();
		}
	};

	const isFormValid =
		values.English.trim() &&
		values.Roman.trim() &&
		!errors.English &&
		!errors.Roman;

	return (
		<>
			<Modal
				show={show}
				onHide={handleClose}
				size="md"
				centered
				backdrop="static"
				className="modern-modal">
				<div className="modal-container">
					{/* Header */}
					<div className="modal-header-modern">
						<div className="header-content">
							<div className="header-icon">
								<Stethoscope size={24} />
							</div>
							<div className="header-text">
								<h2 className="modal-title">Add Medical Speciality</h2>
								<p className="modal-subtitle">
									Create a new medical speciality in multiple languages
								</p>
							</div>
						</div>
						<button
							className="close-button"
							onClick={handleClose}
							type="button">
							<X size={20} />
						</button>
					</div>

					{/* Form */}
					<form onSubmit={handleSubmit} className="modal-form">
						<div className="form-content">
							{/* Progress Indicator */}
							<div className="progress-indicator">
								<div className="progress-step active">
									<div className="step-circle">
										<Globe size={16} />
									</div>
									<span>English</span>
								</div>
								<div className="progress-line"></div>
								<div className="progress-step active">
									<div className="step-circle">
										<Languages size={16} />
									</div>
									<span>Romanian</span>
								</div>
							</div>

							{/* Form Fields */}
							<div className="form-fields">
								{/* English Field */}
								<div className="form-group">
									<div className="field-header">
										<label className="field-label">
											<Globe size={16} />
											English Name
										</label>
										<div className="language-badge english">
											<span>EN</span>
										</div>
									</div>
									<div
										className={`input-container ${
											errors.English && touched.English ? "error" : ""
										} ${values.English ? "filled" : ""}`}>
										<input
											type="text"
											name="English"
											placeholder="Enter speciality name in English"
											value={values.English}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.English && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.English && touched.English && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.English}</span>
										</div>
									)}
								</div>

								{/* Romanian Field */}
								<div className="form-group">
									<div className="field-header">
										<label className="field-label">
											<Languages size={16} />
											Romanian Name
										</label>
										<div className="language-badge romanian">
											<span>RO</span>
										</div>
									</div>
									<div
										className={`input-container ${
											errors.Roman && touched.Roman ? "error" : ""
										} ${values.Roman ? "filled" : ""}`}>
										<input
											type="text"
											name="Roman"
											placeholder="Enter speciality name in Romanian"
											value={values.Roman}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.Roman && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.Roman && touched.Roman && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.Roman}</span>
										</div>
									)}
								</div>
							</div>

							{/* Form Status */}
							{formTouched && (
								<div className="form-status">
									{isFormValid ? (
										<div className="status-message success">
											<CheckCircle size={16} />
											<span>Ready to submit</span>
										</div>
									) : (
										<div className="status-message warning">
											<AlertCircle size={16} />
											<span>Please fill in all required fields</span>
										</div>
									)}
								</div>
							)}
						</div>

						{/* Footer */}
						<div className="modal-footer-modern">
							<button
								type="button"
								className="btn-secondary"
								onClick={handleClose}
								disabled={loading}>
								Cancel
							</button>
							<button
								type="submit"
								className={`btn-primary ${!isFormValid ? "disabled" : ""}`}
								disabled={loading || !isFormValid}>
								{loading ? (
									<>
										<Loader2 size={16} className="loading-spinner" />
										<span>Adding...</span>
									</>
								) : (
									<>
										<Plus size={16} />
										<span>Add Speciality</span>
									</>
								)}
							</button>
						</div>
					</form>
				</div>
			</Modal>

			{/* Loading Overlay */}
			{loading && (
				<div className="loading-overlay">
					<div className="loading-content">
						<Loader2 size={48} className="loading-spinner" />
						<p>Adding speciality...</p>
					</div>
				</div>
			)}
		</>
	);
};

export default AddSpeciality;
