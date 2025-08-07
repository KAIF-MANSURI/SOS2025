import React, { useState, useEffect, useRef } from "react";
import "./EditMedicalNews.css";
import axios from "../Common/Api/index";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { useNavigate, useLocation } from "react-router-dom";
// import { NewsSchemas } from "../../Schemas/index";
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
	Edit3,
	RefreshCw,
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

const EditMedicalNews = () => {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const [formTouched, setFormTouched] = useState(false);
	const [img, setImg] = useState("");
	const [imagePreview, setImagePreview] = useState("");
	const [dragActive, setDragActive] = useState(false);
	const [originalData, setOriginalData] = useState(null);
	const fileInputRef = useRef(null);
	const token = JSON.parse(localStorage.getItem("login"));
	const Apiurl = "http://3.72.244.24:3000/";

	let route = useLocation();
	const getdata = route.state;

	const onSubmit = async () => {
		setLoading(true);
		const formdata = new FormData();
		formdata.append("titleEn", values.EnTitle);
		formdata.append("titleRo", values.RoTitle);
		formdata.append("descriptionEn", values.EnDescription);
		formdata.append("descriptionRo", values.RoDescription);
		formdata.append("urlNews", values.Url);
		formdata.append("dateNews", values.PublishDate);
		formdata.append("tags", values.Tags);
		if (img) {
			formdata.append("image", img);
		}
		formdata.append("newsId", getdata.item._id);

		try {
			let config = {
				url: "/v1/medicalNews/updateNews",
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
			toast.error("Failed to update medical news. Please try again.", {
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
		// validationSchema: NewsSchemas,
		onSubmit,
	});

	useEffect(() => {
		if (getdata?.item) {
			const item = getdata.item;
			setFieldValue("EnTitle", item.titleEn || "");
			setFieldValue("RoTitle", item.titleRo || "");
			setFieldValue("EnDescription", item.descriptionEn || "");
			setFieldValue("RoDescription", item.descriptionRo || "");
			setFieldValue("Url", item.newsUrl || "");
			setFieldValue("PublishDate", item.publishDate || "");
			setImagePreview(Apiurl + item.image);

			// Store original data for comparison
			setOriginalData({
				EnTitle: item.titleEn || "",
				RoTitle: item.titleRo || "",
				EnDescription: item.descriptionEn || "",
				RoDescription: item.descriptionRo || "",
				Url: item.newsUrl || "",
				PublishDate: item.publishDate || "",
				image: Apiurl + item.image,
			});
			setFormTouched(false);
		}
	}, [getdata, setFieldValue]);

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
		setImagePreview(originalData?.image || "");
		setFormTouched(true);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	const hasChanges =
		originalData &&
		(values.EnTitle !== originalData.EnTitle ||
			values.RoTitle !== originalData.RoTitle ||
			values.EnDescription !== originalData.EnDescription ||
			values.RoDescription !== originalData.RoDescription ||
			values.Url !== originalData.Url ||
			values.PublishDate !== originalData.PublishDate ||
			img !== "");

	const isFormValid =
		values.EnTitle.trim() &&
		values.RoTitle.trim() &&
		values.EnDescription.trim() &&
		values.RoDescription.trim() &&
		values.Url.trim() &&
		values.PublishDate.trim() &&
		imagePreview &&
		!Object.keys(errors).length &&
		hasChanges;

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
			imagePreview,
		];
		const completed = fields.filter(
			(field) => field && field.toString().trim()
		).length;
		return Math.round((completed / fields.length) * 100);
	};

	return (
		<div className="edit-medical-news-container">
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
							<h1 className="page-title-edit-medical-news">
								Edit Medical News
							</h1>
							<p className="page-subtitle">
								Update medical news article information and content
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
									stroke="#f59e0b"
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
					<a href="/DashBoard" className="breadcrumb-item">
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
						<Edit3 size={16} />
						<span>Edit News</span>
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
									<p>Update the medical news content in English</p>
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

								{/* <div className="form-group full-width">
									<label className="form-label">
										<FileText size={16} />
										Full Content
									</label>
									<div
										className={`textarea-container ${
											errors.EnContent && touched.EnContent ? "error" : ""
										} ${values.EnContent ? "filled" : ""}`}>
										<textarea
											name="EnContent"
											placeholder="Enter complete article content in English"
											value={values.EnContent}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-textarea"
											rows="6"
										/>
										{values.EnContent && (
											<div className="textarea-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.EnContent && touched.EnContent && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.EnContent}</span>
										</div>
									)}
								</div> */}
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
									<p>Update the medical news content in Romanian</p>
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

								{/* <div className="form-group full-width">
									<label className="form-label">
										<FileText size={16} />
										Full Content
									</label>
									<div
										className={`textarea-container ${
											errors.RoContent && touched.RoContent ? "error" : ""
										} ${values.RoContent ? "filled" : ""}`}>
										<textarea
											name="RoContent"
											placeholder="Enter complete article content in Romanian"
											value={values.RoContent}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-textarea"
											rows="6"
										/>
										{values.RoContent && (
											<div className="textarea-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.RoContent && touched.RoContent && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.RoContent}</span>
										</div>
									)}
								</div> */}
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
									<p>Update image and article metadata</p>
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

								{/* <div className="form-group">
									<label className="form-label">
										<Tag size={16} />
										Category
									</label>
									<div
										className={`input-container ${
											errors.Category && touched.Category ? "error" : ""
										} ${values.Category ? "filled" : ""}`}>
										<select
											name="Category"
											value={values.Category}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input">
											<option value="">Select category</option>
											<option value="General Medicine">General Medicine</option>
											<option value="Cardiology">Cardiology</option>
											<option value="Neurology">Neurology</option>
											<option value="Pediatrics">Pediatrics</option>
											<option value="Surgery">Surgery</option>
											<option value="Research">Research</option>
											<option value="Public Health">Public Health</option>
										</select>
										{values.Category && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.Category && touched.Category && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.Category}</span>
										</div>
									)}
								</div> */}

								{/* <div className="form-group">
									<label className="form-label">
										<User size={16} />
										Author
									</label>
									<div
										className={`input-container ${
											errors.Author && touched.Author ? "error" : ""
										} ${values.Author ? "filled" : ""}`}>
										<input
											type="text"
											name="Author"
											placeholder="Enter author name"
											value={values.Author}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.Author && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
									{errors.Author && touched.Author && (
										<div className="error-message">
											<AlertCircle size={14} />
											<span>{errors.Author}</span>
										</div>
									)}
								</div> */}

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

								{/* <div className="form-group">
									<label className="form-label">
										<Tag size={16} />
										Tags (Optional)
									</label>
									<div
										className={`input-container ${
											values.Tags ? "filled" : ""
										}`}>
										<input
											type="text"
											name="Tags"
											placeholder="Enter tags separated by commas"
											value={values.Tags}
											onChange={handleInputChange}
											onBlur={handleBlur}
											className="form-input"
										/>
										{values.Tags && (
											<div className="input-icon success">
												<CheckCircle size={16} />
											</div>
										)}
									</div>
								</div> */}

								<div className="form-group full-width">
									<label className="form-label">
										<ImageIcon size={16} />
										News Image
									</label>

									{!img && imagePreview ? (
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
									) : img ? (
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
									) : (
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
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Form Status */}
					{formTouched && (
						<div className="form-status">
							{hasChanges ? (
								isFormValid ? (
									<div className="status-message success">
										<CheckCircle size={20} />
										<div>
											<h4>Ready to update</h4>
											<p>All changes are valid and ready to be saved</p>
										</div>
									</div>
								) : (
									<div className="status-message warning">
										<AlertCircle size={20} />
										<div>
											<h4>Complete all fields</h4>
											<p>
												Please fill in all required information before updating
											</p>
										</div>
									</div>
								)
							) : (
								<div className="status-message info">
									<AlertCircle size={20} />
									<div>
										<h4>No changes detected</h4>
										<p>Make changes to update the news article</p>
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
									<span>Updating...</span>
								</>
							) : (
								<>
									<Save size={20} />
									<span>Update News</span>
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
						<h3>Updating Medical News</h3>
						<p>Please wait while we save your changes...</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default EditMedicalNews;
