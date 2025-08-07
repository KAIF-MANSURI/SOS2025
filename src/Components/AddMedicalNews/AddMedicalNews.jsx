import React, { useState, useEffect, useRef } from "react";
import "./AddMedicalNews.css";
import axios from "../Common/Api/index";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { useNavigate, useLocation } from "react-router-dom";
import { AddMedicalSchemas } from "../../Schemas/index";
import {
	ArrowLeft,
	Save,
	Upload,
	Globe,
	Languages,
	Link,
	Image as ImageIcon,
	FileText,
	CheckCircle,
	AlertCircle,
	Loader2,
	X,
	Camera,
	Home,
	ChevronRight,
	Newspaper,
	Plus,
	Calendar,
	User,
	Tag,
} from "lucide-react";

const initialValues = {
	EnTitle: "",
	RoTitle: "",
	EnDescription: "",
	RoDescription: "",
	EnContent: "",
	RoContent: "",
	Url: "",
	Category: "",
	Author: "",
	PublishDate: "",
	Tags: "",
};

const AddMedicalNews = () => {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const [formTouched, setFormTouched] = useState(false);
	const [img, setImg] = useState("");
	const [imagePreview, setImagePreview] = useState("");
	const [dragActive, setDragActive] = useState(false);
	const fileInputRef = useRef(null);
	const token = JSON.parse(localStorage.getItem("login"));

	const onSubmit = async () => {
		setLoading(true);
		const formdata = new FormData();
		formdata.append("titleEn", values.EnTitle);
		formdata.append("titleRo", values.RoTitle);
		formdata.append("descriptionEn", values.EnDescription);
		formdata.append("descriptionRo", values.RoDescription);
		formdata.append("newsUrl", values.Url);
		formdata.append("publishDate", values.PublishDate);
		formdata.append("image", img);

		try {
			let config = {
				url: "/v1/medicalNews/inserNews",
				method: "post",
				data: formdata,
				headers: {
					"Content-Type": "multipart/form-data",
					Authorization: `${token.data.data.token}`,
				},
			};
			const response = await axios(config);
			setLoading(false);
			if (response.data.status === 0) {
				toast.error(response.data.message, {
					position: "top-right",
				});
			} else if (response.data.status === 1) {
				toast.success(response.data.message, {
					position: "top-right",
				});
				navigate("/MedicalNews");
			}
		} catch (error) {
			setLoading(false);
			toast.error("Failed to add medical news. Please try again.", {
				position: "top-right",
			});
			console.log(error);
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
		validationSchema: AddMedicalSchemas,
		onSubmit,
	});

	const handleInputChange = (e) => {
		handleChange(e);
		setFormTouched(true);
	};

	const handleFileChange = (file) => {
		if (file) {
			setImg(file);
			setImagePreview(URL.createObjectURL(file));
			setFormTouched(true);
		}
	};

	const handleDrag = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (e.type === "dragenter" || e.type === "dragover") {
			setDragActive(true);
		} else if (e.type === "dragleave") {
			setDragActive(false);
		}
	};

	const handleDrop = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(false);
		if (e.dataTransfer.files && e.dataTransfer.files[0]) {
			handleFileChange(e.dataTransfer.files[0]);
		}
	};

	const removeImage = () => {
		setImg("");
		setImagePreview("");
		setFormTouched(true);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	const isFormValid =
		values.EnTitle.trim() &&
		values.RoTitle.trim() &&
		values.EnDescription.trim() &&
		values.RoDescription.trim() &&
		values.Url.trim() &&
		values.PublishDate.trim() &&
		img &&
		!Object.keys(errors).length;

	const completionPercentage = () => {
		const fields = [
			values.EnTitle,
			values.RoTitle,
			values.EnDescription,
			values.RoDescription,
			values.EnContent,
			values.RoContent,
			values.Url,
			values.Category,
			values.Author,
			values.PublishDate,
			img,
		];
		const completed = fields.filter(
			(field) => field && field.toString().trim()
		).length;
		return Math.round((completed / fields.length) * 100);
	};

	return (
		<div className="add-medical-news-container">
			{/* Header */}
			<div className="page-header">
				<div className="header-content">
					<div className="header-left">
						<button
							className="back-button"
							onClick={() => navigate("/MedicalNews")}
							type="button">
							<ArrowLeft size={20} />
						</button>
						<div className="header-text">
							<h1 className="page-title-add-medical-news">Add Medical News</h1>
							<p className="page-subtitle">
								Create a new medical news article with comprehensive information
							</p>
						</div>
					</div>
					<div className="completion-indicator">
						<div className="completion-circle">
							<svg className="progress-ring" width="60" height="60">
								<circle
									className="progress-ring-background"
									stroke="#e5e7eb"
									strokeWidth="4"
									fill="transparent"
									r="26"
									cx="30"
									cy="30"
								/>
								<circle
									className="progress-ring-progress"
									stroke="#10b981"
									strokeWidth="4"
									fill="transparent"
									r="26"
									cx="30"
									cy="30"
									strokeDasharray={`${2 * Math.PI * 26}`}
									strokeDashoffset={`${
										2 * Math.PI * 26 * (1 - completionPercentage() / 100)
									}`}
								/>
							</svg>
							<span className="completion-text">{completionPercentage()}%</span>
						</div>
					</div>
				</div>

				{/* Breadcrumb */}
				<div className="breadcrumb">
					<a href="/Admin/DashBoard" className="breadcrumb-item">
						<Home size={16} />
						<span>Dashboard</span>
					</a>
					<ChevronRight size={16} className="breadcrumb-separator" />
					<a href="/MedicalNews" className="breadcrumb-item">
						<Newspaper size={16} />
						<span>Medical News</span>
					</a>
					<ChevronRight size={16} className="breadcrumb-separator" />
					<span className="breadcrumb-item active">
						<Plus size={16} />
						<span>Add News</span>
					</span>
				</div>
			</div>

			{/* Main Content */}
			<div className="main-content">
				<form onSubmit={handleSubmit} className="medical-news-form">
					{/* Progress Steps */}
					<div className="progress-steps">
						<div className="step active">
							<div className="step-icon">
								<Globe size={20} />
							</div>
							<span>English Content</span>
						</div>
						<div className="step-line"></div>
						<div className="step active">
							<div className="step-icon">
								<Languages size={20} />
							</div>
							<span>Romanian Content</span>
						</div>
						<div className="step-line"></div>
						<div className="step active">
							<div className="step-icon">
								<ImageIcon size={20} />
							</div>
							<span>Media & Details</span>
						</div>
					</div>

					{/* Form Content */}
					<div className="form-sections">
						{/* English Section */}
						<div className="form-section">
							<div className="section-header">
								<div className="section-icon english">
									<Globe size={24} />
								</div>
								<div className="section-title">
									<h3>English Content</h3>
									<p>Enter the medical news content in English</p>
								</div>
								<div className="language-badge english">EN</div>
							</div>

							<div className="form-grid">
								<div className="form-group">
									<label className="form-label">
										<FileText size={16} />
										Title
									</label>
									<div
										className={`input-container ${
											errors.EnTitle && touched.EnTitle ? "error" : ""
										} ${values.EnTitle ? "filled" : ""}`}>
										<input
											type="text"
											name="EnTitle"
											placeholder="Enter news title in English"
											value={values.EnTitle}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.EnTitle && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.EnTitle && touched.EnTitle && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.EnTitle}</span>
										</div>
									)}
								</div>

								<div className="form-group">
									<label className="form-label">
										<FileText size={16} />
										Description
									</label>
									<div
										className={`textarea-container ${
											errors.EnDescription && touched.EnDescription
												? "error"
												: ""
										} ${values.EnDescription ? "filled" : ""}`}>
										<textarea
											name="EnDescription"
											placeholder="Enter brief description in English"
											value={values.EnDescription}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-textarea"
											rows="3"
										/>
										{values.EnDescription && (
											<div className="textarea-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.EnDescription && touched.EnDescription && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.EnDescription}</span>
										</div>
									)}
								</div>
							</div>
						</div>

						{/* Romanian Section */}
						<div className="form-section">
							<div className="section-header">
								<div className="section-icon romanian">
									<Languages size={24} />
								</div>
								<div className="section-title">
									<h3>Romanian Content</h3>
									<p>Enter the medical news content in Romanian</p>
								</div>
								<div className="language-badge romanian">RO</div>
							</div>

							<div className="form-grid">
								<div className="form-group">
									<label className="form-label">
										<FileText size={16} />
										Title
									</label>
									<div
										className={`input-container ${
											errors.RoTitle && touched.RoTitle ? "error" : ""
										} ${values.RoTitle ? "filled" : ""}`}>
										<input
											type="text"
											name="RoTitle"
											placeholder="Enter news title in Romanian"
											value={values.RoTitle}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.RoTitle && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.RoTitle && touched.RoTitle && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.RoTitle}</span>
										</div>
									)}
								</div>

								<div className="form-group">
									<label className="form-label">
										<FileText size={16} />
										Description
									</label>
									<div
										className={`textarea-container ${
											errors.RoDescription && touched.RoDescription
												? "error"
												: ""
										} ${values.RoDescription ? "filled" : ""}`}>
										<textarea
											name="RoDescription"
											placeholder="Enter brief description in Romanian"
											value={values.RoDescription}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-textarea"
											rows="3"
										/>
										{values.RoDescription && (
											<div className="textarea-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.RoDescription && touched.RoDescription && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.RoDescription}</span>
										</div>
									)}
								</div>
							</div>
						</div>

						{/* Media & Details Section */}
						<div className="form-section">
							<div className="section-header">
								<div className="section-icon media">
									<ImageIcon size={24} />
								</div>
								<div className="section-title">
									<h3>Media & Article Details</h3>
									<p>Upload image and add article metadata</p>
								</div>
							</div>

							<div className="form-grid">
								<div className="form-group">
									<label className="form-label">
										<Link size={16} />
										News URL
									</label>
									<div
										className={`input-container ${
											errors.Url && touched.Url ? "error" : ""
										} ${values.Url ? "filled" : ""}`}>
										<input
											type="url"
											name="Url"
											placeholder="https://example.com/news-article"
											value={values.Url}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.Url && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.Url && touched.Url && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.Url}</span>
										</div>
									)}
								</div>

								<div className="form-group">
									<label className="form-label">
										<Calendar size={16} />
										Publish Date
									</label>
									<div
										className={`input-container ${
											errors.PublishDate && touched.PublishDate ? "error" : ""
										} ${values.PublishDate ? "filled" : ""}`}>
										<input
											type="date"
											name="PublishDate"
											value={values.PublishDate}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.PublishDate && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.PublishDate && touched.PublishDate && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.PublishDate}</span>
										</div>
									)}
								</div>

								<div className="form-group full-width">
									<label className="form-label">
										<ImageIcon size={16} />
										News Image
									</label>

									{!imagePreview ? (
										<div
											className={`upload-area ${
												dragActive ? "drag-active" : ""
											}`}
											onDragEnter={handleDrag}
											onDragLeave={handleDrag}
											onDragOver={handleDrag}
											onDrop={handleDrop}
											onClick={() => fileInputRef.current?.click()}>
											<div className="upload-content">
												<div className="upload-icon">
													<Upload size={48} />
												</div>
												<div className="upload-text">
													<h4>Drop your image here, or click to browse</h4>
													<p>Supports: JPG, PNG, GIF up to 10MB</p>
												</div>
											</div>
											<input
												ref={fileInputRef}
												type="file"
												accept="image/*"
												onChange={(e) => handleFileChange(e.target.files[0])}
												className="file-input"
											/>
										</div>
									) : (
										<div className="image-preview">
											<div className="preview-container">
												<img
													src={imagePreview}
													alt="News preview"
													className="preview-image"
												/>
												<div className="preview-overlay">
													<button
														type="button"
														className="remove-image"
														onClick={removeImage}>
														<X size={20} />
													</button>
													<button
														type="button"
														className="change-image"
														onClick={() => fileInputRef.current?.click()}>
														<Camera size={20} />
													</button>
												</div>
											</div>
											<input
												ref={fileInputRef}
												type="file"
												accept="image/*"
												onChange={(e) => handleFileChange(e.target.files[0])}
												className="file-input"
											/>
										</div>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Form Status */}
					{formTouched && (
						<div className="form-status">
							{isFormValid ? (
								<div className="status-message success">
									<CheckCircle size={20} />
									<div>
										<h4>Ready to publish</h4>
										<p>All required fields are completed</p>
									</div>
								</div>
							) : (
								<div className="status-message warning">
									<AlertCircle size={20} />
									<div>
										<h4>Complete all fields</h4>
										<p>
											Please fill in all required information before publishing
										</p>
									</div>
								</div>
							)}
						</div>
					)}

					{/* Form Actions */}
					<div className="form-actions">
						<button
							type="button"
							className="btn-secondary"
							onClick={() => navigate("/MedicalNews")}
							disabled={loading}>
							Cancel
						</button>
						<button
							type="submit"
							className={`btn-primary ${!isFormValid ? "disabled" : ""}`}
							disabled={loading || !isFormValid}>
							{loading ? (
								<>
									<Loader2 size={20} className="loading-spinner" />
									<span>Publishing...</span>
								</>
							) : (
								<>
									<Save size={20} />
									<span>Publish News</span>
								</>
							)}
						</button>
					</div>
				</form>
			</div>

			{/* Loading Overlay */}
			{loading && (
				<div className="loading-overlay">
					<div className="loading-content">
						<Loader2 size={48} className="loading-spinner" />
						<h3>Publishing Medical News</h3>
						<p>Please wait while we create your news article...</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default AddMedicalNews;
