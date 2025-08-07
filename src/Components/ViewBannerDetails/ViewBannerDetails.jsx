import React, { useState, useEffect } from "react";
import "./ViewBannerDetails.css";
import axios from "../Common/Api/index";
import { Backdrop, CircularProgress } from "@mui/material";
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
} from "lucide-react";

const ViewBannerDetails = () => {
	const navigate = useNavigate();
	const [getuser, setUserdata] = useState([]);
	const [loading, setloading] = useState(false);
	const [imageLoaded, setImageLoaded] = useState(false);
	const token = JSON.parse(localStorage.getItem("login"));
	const ApiUrl = import.meta.env.VITE_REACT_APP_API_KEY;
	let route = useLocation();
	const getdata = route.state.item;

	const handleImageLoad = () => {
		setImageLoaded(true);
	};

	const handleUrlClick = (url) => {
		if (url) {
			window.open(url, "_blank", "noopener,noreferrer");
		}
	};

	return (
		<>
			<div className="view-banner-container">
				{/* Header */}
				<div className="page-header">
					<div className="header-content">
						<div className="header-left">
							<button
								className="back-button"
								onClick={() => navigate("/Banner")}
								type="button">
								<ArrowLeft size={20} />
							</button>
							<div className="header-text">
								<h1 className="page-title-view-banner">Banner Details</h1>
								<p className="page-subtitle">
									View complete banner information and content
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
						<a href="/Banner" className="breadcrumb-item">
							<Newspaper size={16} />
							<span>Banner</span>
						</a>
						<ChevronRight size={16} className="breadcrumb-separator" />
						<span className="breadcrumb-item active">
							<Eye size={16} />
							<span>Banner Details</span>
						</span>
					</div>
				</div>

				{/* Main Content */}
				<div className="main-content">
					<div className="banner-details">
						{/* Banner Image Section */}
						<div className="details-section image-section">
							<div className="section-header">
								<div className="section-icon image">
									<ImageIcon size={24} />
								</div>
								<div className="section-title">
									<h3>Banner Image</h3>
									<p>Preview of the banner visual content</p>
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
									className={`banner-image ${imageLoaded ? "loaded" : ""}`}
									src={`${ApiUrl}${getdata.image}`}
									alt="Banner"
									onLoad={handleImageLoad}
									style={{ display: imageLoaded ? "block" : "none" }}
								/>
							</div>
						</div>

						{/* URL Section */}
						<div className="details-section url-section">
							<div className="section-header">
								<div className="section-icon url">
									<Link size={24} />
								</div>
								<div className="section-title">
									<h3>Banner URL</h3>
									<p>Link destination for the banner</p>
								</div>
							</div>

							<div className="url-content">
								<div className="url-display">
									<div className="url-icon">
										<ExternalLink size={20} />
									</div>
									<div className="url-text">
										<span className="url-label">Destination URL:</span>
										<a
											href={getdata?.urlBanner}
											target="_blank"
											rel="noopener noreferrer"
											className="url-link">
											{getdata?.urlBanner}
										</a>
									</div>
									<button
										className="open-url-btn"
										onClick={() => handleUrlClick(getdata?.urlBanner)}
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
										<p>Banner content in English language</p>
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
											<h4 className="content-title">{getdata?.titleEn}</h4>
										</div>
									</div>

									<div className="content-field">
										<div className="field-label">
											<FileText size={16} />
											<span>Description</span>
										</div>
										<div className="field-content">
											<p className="content-description">
												{getdata?.descriptionEn}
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
										<p>Banner content in Romanian language</p>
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
											<h4 className="content-title">{getdata?.titleRo}</h4>
										</div>
									</div>

									<div className="content-field">
										<div className="field-label">
											<FileText size={16} />
											<span>Description</span>
										</div>
										<div className="field-content">
											<p className="content-description">
												{getdata?.descriptionRo}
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
								onClick={() => navigate("/Banner")}
								type="button">
								<ArrowLeft size={20} />
								<span>Back to Banner List</span>
							</button>
							<button
								className="btn-primary"
								onClick={() => handleUrlClick(getdata?.item?.urlBanner)}
								type="button">
								<ExternalLink size={20} />
								<span>Visit Banner URL</span>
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
						<h3>Loading Banner Details</h3>
						<p>Please wait while we fetch the banner information...</p>
					</div>
				</div>
			)}
		</>
	);
};

export default ViewBannerDetails;
