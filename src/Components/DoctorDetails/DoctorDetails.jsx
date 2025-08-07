import React, { useState, useEffect } from "react";
import {
	ArrowLeft,
	Home,
	ChevronRight,
	User,
	Mail,
	Phone,
	Calendar,
	MapPin,
	Star,
	Users,
	Clock,
	Video,
	Home as HomeIcon,
	Building2,
	Loader2,
	AlertCircle,
	Award,
	Stethoscope,
	Heart,
	Shield,
	CheckCircle,
	XCircle,
} from "lucide-react";
import "./DoctorDetails.css";
import axios from "../Common/Api/index";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";

const DoctorDetails = () => {
	const navigate = useNavigate();
	const { doctorId } = useParams();
	const [doctorData, setDoctorData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [activeTab, setActiveTab] = useState("overview");

	const token = JSON.parse(localStorage.getItem("login"));
	const Apiurl = "http://3.72.244.24:3000/";

	// Fetch doctor details
	const fetchDoctorDetails = async (id) => {
		setLoading(true);
		setError(null);
		try {
			const res = await axios.post(
				`${Apiurl}v1/admin/doctorDetails`,
				{ doctor_id: id },
				{
					headers: {
						Authorization: `${token.data.data.token}`,
						"Content-Type": "application/json",
					},
				}
			);

			console.log("DOCTOR DETAILS RESPONSE:", res.data);

			if (res.data.status === 1) {
				setDoctorData(res.data.data);
			} else {
				setError("Failed to fetch doctor details");
			}
		} catch (error) {
			console.error("Error fetching doctor details:", error);
			setError("Network error. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const id = doctorId || localStorage.getItem("selectedDoctorId");
		console.log("DOCTOR ID FOR DETAILS:", id);
		if (id) {
			fetchDoctorDetails(id);
		} else {
			setError("No doctor ID provided");
			setLoading(false);
		}
	}, [doctorId]);

	const handleBackToDoctors = () => {
		navigate("/Doctor");
	};

	const formatDate = (dateString) => {
		return moment(dateString).format("MMM DD, YYYY");
	};

	const renderStars = (rating) => {
		const stars = [];
		const fullStars = Math.floor(rating);
		const hasHalfStar = rating % 1 !== 0;

		for (let i = 0; i < fullStars; i++) {
			stars.push(<Star key={i} size={16} className="star-filled" />);
		}

		if (hasHalfStar) {
			stars.push(<Star key="half" size={16} className="star-half" />);
		}

		const emptyStars = 5 - Math.ceil(rating);
		for (let i = 0; i < emptyStars; i++) {
			stars.push(<Star key={`empty-${i}`} size={16} className="star-empty" />);
		}

		return stars;
	};

	const getServiceIcon = (type) => {
		switch (type) {
			case "video":
				return <Video size={24} />;
			case "home":
				return <HomeIcon size={24} />;
			case "clinic":
			case "hospital":
				return <Building2 size={24} />;
			default:
				return <Video size={24} />;
		}
	};

	// Process services from API data
	const getServices = () => {
		if (!doctorData) return [];

		const services = [];

		// Video consultation service
		if (doctorData.videoCall_price) {
			services.push({
				type: "Video Consultation",
				price: doctorData.videoCall_price,
				duration: "30 minutes",
				icon: "video",
			});
		}

		// Home services
		if (doctorData.homeServices && doctorData.homeServices.length > 0) {
			doctorData.homeServices.forEach((homeService) => {
				services.push({
					type: "Home Visit",
					price: homeService.price || 0,
					duration: "45 minutes",
					icon: "home",
				});
			});
		}

		// Hospital/Clinic services from workPlace
		if (doctorData.workPlace && doctorData.workPlace.length > 0) {
			doctorData.workPlace.forEach((workplace) => {
				if (workplace.isActive) {
					services.push({
						type: `${workplace.workPlace_name} Consultation`,
						price: workplace.price,
						duration: "60 minutes",
						icon: "clinic",
						hospitalName: workplace.workPlace_name,
						address: workplace.hospitalAddress,
					});
				}
			});
		}

		return services;
	};

	// Get primary hospital (first active workplace)
	const getPrimaryHospital = () => {
		if (doctorData?.workPlace && doctorData.workPlace.length > 0) {
			const activeWorkplace = doctorData.workPlace.find((wp) => wp.isActive);
			return activeWorkplace || doctorData.workPlace[0];
		}
		return null;
	};

	// Calculate experience from join date
	const calculateExperience = () => {
		if (!doctorData?.created_at) return "N/A";
		const years = moment().diff(moment(doctorData.created_at), "years");
		return years > 0 ? `${years}+ years` : "Less than 1 year";
	};

	// Get estimated patient count (mock calculation based on rating and reviews)
	const getEstimatedPatientCount = () => {
		if (!doctorData?.rating) return 0;
		const { totalReview } = doctorData.rating;
		// Rough estimation: assume each patient leaves review after 5 visits on average
		return Math.round(totalReview * 5 + Math.random() * 100);
	};

	if (loading) {
		return (
			<div className="doctor-details-container">
				<div className="loading-container">
					<div className="loading-spinner-wrapper">
						<Loader2 size={48} className="loading-spinner" />
					</div>
					<p className="loading-text">Loading doctor details...</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="doctor-details-container">
				<div className="error-container">
					<div className="error-icon-wrapper">
						<AlertCircle size={48} className="error-icon" />
					</div>
					<h3 className="error-title">Error Loading Doctor Details</h3>
					<p className="error-text">{error}</p>
					<button onClick={handleBackToDoctors} className="error-back-button">
						<ArrowLeft size={16} />
						Back to Doctors
					</button>
				</div>
			</div>
		);
	}

	const services = getServices();
	const primaryHospital = getPrimaryHospital();
	const experience = calculateExperience();
	const estimatedPatients = getEstimatedPatientCount();

	return (
		<div className="doctor-details-container">
			{/* Header Section */}
			<div className="details-header">
				<div className="header-content">
					<div className="header-left">
						<button onClick={handleBackToDoctors} className="back-button">
							<ArrowLeft size={20} />
							Back to Doctors
						</button>

						<div className="breadcrumb-section">
							<div className="breadcrumb-nav">
								<a href="/DashBoard" className="breadcrumb-link">
									<Home size={16} />
								</a>
								<ChevronRight size={14} className="breadcrumb-separator" />
								<a href="/Doctor" className="breadcrumb-link">
									Doctors
								</a>
								<ChevronRight size={14} className="breadcrumb-separator" />
								<span className="breadcrumb-current">Doctor Details</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Doctor Profile Card */}
			<div className="doctor-profile-card">
				<div className="profile-header">
					<div className="profile-avatar">
						<img
							src={doctorData?.image || "/default-avatar.png"}
							alt={`${doctorData?.firstName} ${doctorData?.lastName}`}
							className="avatar-image"
						/>
						<div
							className="status-indicator"
							style={{
								backgroundColor: doctorData?.isApprovedProfile
									? "#10b981"
									: "#f59e0b",
							}}></div>
					</div>

					<div className="profile-info">
						<div className="profile-name-section">
							<h1 className="doctor-name">
								Dr. {doctorData?.firstName} {doctorData?.lastName}
							</h1>
							<div className="doctor-status">
								<span
									className="status-badge"
									style={{
										backgroundColor: doctorData?.isApprovedProfile
											? "#10b981"
											: "#f59e0b",
										color: "white",
									}}>
									{doctorData?.isApprovedProfile ? "Approved" : "Pending"}
								</span>
							</div>
						</div>

						<div className="doctor-meta">
							<div className="speciality-badge">
								<Stethoscope size={16} />
								<span>{doctorData?.speciality || "General Practitioner"}</span>
							</div>
							<div className="experience-badge">
								<Award size={16} />
								<span>{experience}</span>
							</div>
						</div>

						<div className="rating-section">
							<div className="rating-stars">
								{renderStars(doctorData?.rating?.avgRating || 0)}
							</div>
							<span className="rating-text">
								{doctorData?.rating?.avgRating || 0} (
								{doctorData?.rating?.totalReview || 0} reviews)
							</span>
						</div>

						<div className="contact-info">
							<div className="contact-item">
								<Mail size={16} />
								<span>{doctorData?.email}</span>
							</div>
							<div className="contact-item">
								<Phone size={16} />
								<span>{doctorData?.mobileNumber}</span>
							</div>
							{primaryHospital && (
								<div className="contact-item">
									<MapPin size={16} />
									<span>{primaryHospital.hospitalAddress}</span>
								</div>
							)}
						</div>
					</div>
				</div>

				<div className="profile-stats">
					<div className="stat-item">
						<div className="stat-icon-dr-detail">
							<Users size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Patients Treated</span>
							<span className="stat-value">{estimatedPatients}</span>
						</div>
					</div>
					<div className="stat-item">
						<div className="stat-icon-dr-detail">
							<Star size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Average Rating</span>
							<span className="stat-value">
								{doctorData?.rating?.avgRating || 0}/5
							</span>
						</div>
					</div>
					<div className="stat-item">
						<div className="stat-icon-dr-detail">
							<Calendar size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Joined</span>
							<span className="stat-value">
								{formatDate(doctorData?.created_at)}
							</span>
						</div>
					</div>
					<div className="stat-item">
						<div className="stat-icon-dr-detail">
							<Building2 size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Primary Hospital</span>
							<span className="stat-value">
								{primaryHospital?.workPlace_name || "Not specified"}
							</span>
						</div>
					</div>
				</div>
			</div>

			{/* Services Section */}
			{services.length > 0 && (
				<div className="services-section">
					<h2 className="section-title">
						<Heart size={24} />
						Services & Pricing
					</h2>
					<div className="services-grid">
						{services.map((service, index) => (
							<div key={index} className="service-card">
								<div className="service-icon-dr-details">
									{getServiceIcon(service.icon)}
								</div>
								<div className="service-info">
									<h3 className="service-title">{service.type}</h3>
									<div className="service-details">
										<div className="service-price">₹{service.price}</div>
										<div className="service-duration">
											<Clock size={14} />
											{service.duration}
										</div>
									</div>
									{service.hospitalName && (
										<div className="service-location">
											<MapPin size={12} />
											<span>{service.hospitalName}</span>
										</div>
									)}
								</div>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Tab Navigation */}
			<div className="tab-navigation">
				<button
					className={`tab-button ${activeTab === "overview" ? "active" : ""}`}
					onClick={() => setActiveTab("overview")}>
					<User size={16} />
					About Doctor
				</button>
				<button
					className={`tab-button ${activeTab === "location" ? "active" : ""}`}
					onClick={() => setActiveTab("location")}>
					<MapPin size={16} />
					Hospitals & Location
				</button>
			</div>

			{/* Tab Content */}
			<div className="tab-content">
				{activeTab === "overview" && (
					<div className="overview-content">
						<div className="about-section">
							<h3 className="about-title">
								<Shield size={20} />
								About Dr. {doctorData?.firstName} {doctorData?.lastName}
							</h3>
							<p className="about-text">
								{doctorData?.about ||
									"No additional information available about this doctor."}
							</p>
						</div>

						<div className="info-grid">
							<div className="info-card">
								<div className="card-header">
									<h3 className="card-title">Professional Information</h3>
									<Stethoscope size={20} className="card-icon" />
								</div>
								<div className="info-list">
									<div className="info-item">
										<span className="info-label">Speciality</span>
										<span className="info-value">
											{doctorData?.speciality || "General Practitioner"}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Experience</span>
										<span className="info-value">{experience}</span>
									</div>
									<div className="info-item">
										<span className="info-label">Profile Status</span>
										<span
											className={`info-value ${
												doctorData?.isApprovedProfile ? "approved" : "pending"
											}`}>
											{doctorData?.isApprovedProfile
												? "Approved"
												: "Pending Approval"}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Profile Complete</span>
										<span
											className={`info-value ${
												doctorData?.isCompleteProfile ? "approved" : "pending"
											}`}>
											{doctorData?.isCompleteProfile
												? "Complete"
												: "Incomplete"}
										</span>
									</div>
								</div>
							</div>

							<div className="info-card">
								<div className="card-header">
									<h3 className="card-title">Performance Metrics</h3>
									<Star size={20} className="card-icon" />
								</div>
								<div className="info-list">
									<div className="info-item">
										<span className="info-label">Average Rating</span>
										<span className="info-value">
											{doctorData?.rating?.avgRating || 0}/5
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Total Reviews</span>
										<span className="info-value">
											{doctorData?.rating?.totalReview || 0}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Video Call Price</span>
										<span className="info-value">
											₹{doctorData?.videoCall_price || 0}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Member Since</span>
										<span className="info-value">
											{formatDate(doctorData?.created_at)}
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}

				{activeTab === "location" && (
					<div className="location-content">
						<div className="location-info">
							<h3 className="location-title">
								<MapPin size={20} />
								Hospital Locations & Contact
							</h3>

							{doctorData?.workPlace && doctorData.workPlace.length > 0 ? (
								<div className="hospitals-grid">
									{doctorData.workPlace.map((workplace, index) => (
										<div key={workplace._id} className="hospital-card">
											<div className="hospital-header">
												<div className="hospital-icon">
													<Building2 size={24} />
												</div>
												<div className="hospital-info">
													<h4 className="hospital-name">
														{workplace.workPlace_name}
													</h4>
													<span
														className={`hospital-status ${
															workplace.isActive ? "active" : "inactive"
														}`}>
														{workplace.isActive ? "Active" : "Inactive"}
													</span>
												</div>
											</div>

											<div className="hospital-details">
												<div className="hospital-detail-item">
													<MapPin size={16} />
													<span>{workplace.hospitalAddress}</span>
												</div>
												<div className="hospital-detail-item">
													<span className="price-label">Consultation Fee:</span>
													<span className="price-value">
														₹{workplace.price}
													</span>
												</div>
												{workplace.lat && workplace.lng && (
													<div className="hospital-detail-item">
														<span className="coord-label">Coordinates:</span>
														<span className="coord-value">
															{workplace.lat}, {workplace.lng}
														</span>
													</div>
												)}
											</div>

											{/* Individual Hospital Map Placeholder */}
											<div className="hospital-map">
												<div className="map-placeholder-small">
													<MapPin size={24} className="map-icon-small" />
													<span>Map View</span>
												</div>
											</div>
										</div>
									))}
								</div>
							) : (
								<div className="no-hospitals">
									<Building2 size={48} className="no-hospitals-icon" />
									<p>No hospital locations available</p>
								</div>
							)}
						</div>

						{/* Contact Information */}
						<div className="contact-section">
							<h4 className="contact-title">Contact Information</h4>
							<div className="contact-details-grid">
								<div className="contact-detail-item">
									<Phone size={18} />
									<div>
										<span className="contact-label">Phone</span>
										<span className="contact-value">
											{doctorData?.mobileNumber}
										</span>
									</div>
								</div>
								<div className="contact-detail-item">
									<Mail size={18} />
									<div>
										<span className="contact-label">Email</span>
										<span className="contact-value">{doctorData?.email}</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default DoctorDetails;
