import React, { useState, useEffect } from "react";
import "./ViewMedicalDetails.css";
import axios from "../Common/Api/index";
import { useNavigate, useLocation } from "react-router-dom";
import {
	ArrowLeft,
	Home,
	ChevronRight,
	Newspaper,
	Eye,
	ExternalLink,
	Globe,
	Languages,
	Image as ImageIcon,
	Calendar,
	Link,
	FileText,
	Loader2,
	User,
	Tag,
	Clock,
} from "lucide-react";

const ViewMedicalNews = () => {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const [imageLoaded, setImageLoaded] = useState(false);
	const token = JSON.parse(localStorage.getItem("login"));
	const ApiUrl = import.meta.env.VITE_REACT_APP_API_KEY;
	let route = useLocation();
	const getdata = route.state;

	const handleImageLoad = () => {
		setImageLoaded(true);
	};

	const handleUrlClick = (url) => {
		if (url) {
			window.open(url, "_blank", "noopener,noreferrer");
		}
	};

	const formatDate = (dateString) => {
		if (!dateString) return "Not specified";
		const date = new Date(dateString);
		return date.toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
		});
	};

	const formatTags = (tags) => {
		if (!tags) return [];
		return tags
			.split(",")
			.map((tag) => tag.trim())
			.filter((tag) => tag);
	};

	return (
		<>
			<div className="view-medical-news-container">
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
								<h1 className="page-title-view-medical-news">
									Medical News Details
								</h1>
								<p className="page-subtitle">
									View complete medical news article information and content
								</p>
							</div>
						</div>
						<div className="header-badge">
							<Eye size={20} />
							<span>View Mode</span>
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
							<Eye size={16} />
							<span>News Details</span>
						</span>
					</div>
				</div>

				{/* Main Content */}
				<div className="main-content">
					<div className="medical-news-details">
						{/* News Image Section */}
						<div className="details-section image-section">
							<div className="section-header">
								<div className="section-icon image">
									<ImageIcon size={24} />
								</div>
								<div className="section-title">
									<h3>News Image</h3>
									<p>Preview of the medical news visual content</p>
								</div>
							</div>

							<div className="image-preview-container">
								{!imageLoaded && (
									<div className="image-loading">
										<Loader2 size={32} className="loading-spinner" />
										<span>Loading image...</span>
									</div>
								)}
								<img
									className={`news-image ${imageLoaded ? "loaded" : ""}`}
									src={`${ApiUrl}${getdata.item.image}`}
									alt="Medical News"
									onLoad={handleImageLoad}
									style={{ display: imageLoaded ? "block" : "none" }}
								/>
							</div>
						</div>

						{/* Article Metadata Section */}
						<div className="details-section metadata-section">
							<div className="section-header">
								<div className="section-icon metadata">
									<FileText size={24} />
								</div>
								<div className="section-title">
									<h3>Article Information</h3>
									<p>Metadata and publication details</p>
								</div>
							</div>

							<div className="metadata-grid">
								<div className="metadata-item">
									<div className="metadata-label">
										<Calendar size={16} />
										<span>Publish Date</span>
									</div>
									<div className="metadata-value">
										<span>{formatDate(getdata?.item?.dateNews)}</span>
									</div>
								</div>
							</div>
						</div>

						{/* URL Section */}
						<div className="details-section url-section">
							<div className="section-header">
								<div className="section-icon url">
									<Link size={24} />
								</div>
								<div className="section-title">
									<h3>News URL</h3>
									<p>Link destination for the news article</p>
								</div>
							</div>

							<div className="url-content">
								<div className="url-display">
									<div className="url-icon">
										<ExternalLink size={20} />
									</div>
									<div className="url-text">
										<span className="url-label">Article URL:</span>
										<a
											href={getdata?.item?.urlNews}
											target="_blank"
											rel="noopener noreferrer"
											className="url-link">
											{getdata?.item?.urlNews}
										</a>
									</div>
									<button
										className="open-url-btn"
										onClick={() => handleUrlClick(getdata?.item?.urlNews)}
										title="Open in new tab">
										<ExternalLink size={16} />
									</button>
								</div>
							</div>
						</div>

						{/* Content Sections */}
						<div className="content-sections">
							{/* English Content */}
							<div className="details-section content-section">
								<div className="section-header">
									<div className="section-icon english">
										<Globe size={24} />
									</div>
									<div className="section-title">
										<h3>English Content</h3>
										<p>Medical news content in English language</p>
									</div>
									<div className="language-badge english">EN</div>
								</div>

								<div className="content-body">
									<div className="content-field">
										<div className="field-label">
											<FileText size={16} />
											<span>Title</span>
										</div>
										<div className="field-content">
											<h4 className="content-title">
												{getdata?.item?.titleEn}
											</h4>
										</div>
									</div>

									<div className="content-field">
										<div className="field-label">
											<FileText size={16} />
											<span>Description</span>
										</div>
										<div className="field-content">
											<p className="content-description">
												{getdata?.item?.descriptionEn}
											</p>
										</div>
									</div>
								</div>
							</div>

							{/* Romanian Content */}
							<div className="details-section content-section">
								<div className="section-header">
									<div className="section-icon romanian">
										<Languages size={24} />
									</div>
									<div className="section-title">
										<h3>Romanian Content</h3>
										<p>Medical news content in Romanian language</p>
									</div>
									<div className="language-badge romanian">RO</div>
								</div>

								<div className="content-body">
									<div className="content-field">
										<div className="field-label">
											<FileText size={16} />
											<span>Title</span>
										</div>
										<div className="field-content">
											<h4 className="content-title">
												{getdata?.item?.titleRo}
											</h4>
										</div>
									</div>

									<div className="content-field">
										<div className="field-label">
											<FileText size={16} />
											<span>Description</span>
										</div>
										<div className="field-content">
											<p className="content-description">
												{getdata?.item?.descriptionRo}
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Action Buttons */}
						<div className="details-actions">
							<button
								className="btn-secondary"
								onClick={() => navigate("/MedicalNews")}
								type="button">
								<ArrowLeft size={20} />
								<span>Back to News List</span>
							</button>
							<button
								className="btn-primary"
								onClick={() => handleUrlClick(getdata?.item?.urlNews)}
								type="button">
								<ExternalLink size={20} />
								<span>Visit Article URL</span>
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Loading Overlay */}
			{loading && (
				<div className="loading-overlay">
					<div className="loading-content">
						<Loader2 size={48} className="loading-spinner" />
						<h3>Loading Medical News Details</h3>
						<p>Please wait while we fetch the news information...</p>
					</div>
				</div>
			)}
		</>
	);
};

export default ViewMedicalNews;
