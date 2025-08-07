import React, { useState, useContext, useEffect } from "react";
import "./EditSpeciality.css";
import Modal from "react-bootstrap/Modal";
import { useFormik } from "formik";
import { AddSpecialitySchemas } from "../../Schemas";
import axios from "../../Components/Common/Api/index";
import { toast } from "react-toastify";
import { GlobalContext } from "../../../GlobalContext";
import {
	X,
	Save,
	Globe,
	Languages,
	Loader2,
	CheckCircle,
	AlertCircle,
	Edit3,
	RefreshCw,
} from "lucide-react";

const initialValues = {
	English: "",
	Roman: "",
};

const EditSpeciality = ({ show, onHide, GetUserdata }) => {
	const token = JSON.parse(localStorage.getItem("login"));
	const [loading, setLoading] = useState(false);
	const [formTouched, setFormTouched] = useState(false);
	const { id, setId } = useContext(GlobalContext);

	const onSubmit = async (values, { resetForm }) => {
		setLoading(true);
		try {
			const res = await axios.post(
				`v1/metadata/editspeciality`,
				{
					nameEn: values.English,
					nameRo: values.Roman,
					specilityId: id._id,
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
			toast.error("Failed to update speciality. Please try again.", {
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

	useEffect(() => {
		if (id) {
			setFieldValue("English", id.nameEn || "");
			setFieldValue("Roman", id.nameRo || "");
			setFormTouched(false);
		}
	}, [id, setFieldValue]);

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

	const hasChanges =
		id && (values.English !== id.nameEn || values.Roman !== id.nameRo);
	const isFormValid =
		values.English.trim() &&
		values.Roman.trim() &&
		!errors.English &&
		!errors.Roman &&
		hasChanges;

	return (
		<>
			<Modal
				show={show}
				onHide={handleClose}
				size="md"
				centered
				backdrop="static"
				className="modern-modal edit-modal">
				<div className="modal-container">
					{/* Header */}
					<div className="modal-header-modern edit-header">
						<div className="header-content">
							<div className="header-icon">
								<Edit3 size={24} />
							</div>
							<div className="header-text">
								<h2 className="modal-title">Edit Medical Speciality</h2>
								<p className="modal-subtitle">
									Update the speciality information in multiple languages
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

							{/* Current Values Indicator */}
							{/* {id && (
								<div className="current-values-indicator">
									<div className="current-values-header">
										<RefreshCw size={16} />
										<span>Current Values</span>
									</div>
									<div className="current-values-content">
										<div className="current-value">
											<span className="current-label">English:</span>
											<span className="current-text">{id.nameEn}</span>
										</div>
										<div className="current-value">
											<span className="current-label">Romanian:</span>
											<span className="current-text">{id.nameRo}</span>
										</div>
									</div>
								</div>
							)} */}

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
									{hasChanges ? (
										isFormValid ? (
											<div className="status-message success">
												<CheckCircle size={16} />
												<span>Ready to update</span>
											</div>
										) : (
											<div className="status-message warning">
												<AlertCircle size={16} />
												<span>Please fill in all required fields</span>
											</div>
										)
									) : (
										<div className="status-message info">
											<AlertCircle size={16} />
											<span>No changes detected</span>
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
										<span>Updating...</span>
									</>
								) : (
									<>
										<Save size={16} />
										<span>Update Speciality</span>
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
						<p>Updating speciality...</p>
					</div>
				</div>
			)}
		</>
	);
};

export default EditSpeciality;
