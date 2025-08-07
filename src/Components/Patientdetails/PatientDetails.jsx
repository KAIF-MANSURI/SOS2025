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
	Users,
	Heart,
	Activity,
	FileText,
	Edit,
	Download,
	Share2,
	MoreVertical,
	Loader2,
	AlertCircle,
	Star,
	Shield,
	Clock,
} from "lucide-react";
import "./PatientDetails.css";
import axios from "../Common/Api/index";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";

const PatientDetails = () => {
	const navigate = useNavigate();
	const { patientId } = useParams();
	const [patientData, setPatientData] = useState(null);
	const [familyMembers, setFamilyMembers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [activeTab, setActiveTab] = useState("overview");

	const token = JSON.parse(localStorage.getItem("login"));
	const Apiurl = "http://3.72.244.24:3000/";

	// Fetch patient details
	const fetchPatientDetails = async (id) => {
		setLoading(true);
		setError(null);
		try {
			const res = await axios.post(
				`${Apiurl}v1/admin/patientDetails`,
				{ patientId: id },
				{
					headers: {
						Authorization: `${token.data.data.token}`,
						"Content-Type": "application/json",
					},
				}
			);

			if (res.data.status === 1) {
				setPatientData(res.data.data);
				setFamilyMembers(res.data.data.familyMembers || []);
			} else {
				setError("Failed to fetch patient details");
			}
		} catch (error) {
			console.error("Error fetching patient details:", error);
			setError("Network error. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		const id = patientId || localStorage.getItem("selectedPatientId");
		if (id) {
			fetchPatientDetails(id);
		} else {
			setError("No patient ID provided");
			setLoading(false);
		}
	}, [patientId]);

	const handleBackToPatients = () => {
		navigate("/Patient");
	};

	const formatDate = (dateString) => {
		return moment(dateString).format("MMM DD, YYYY");
	};

	const calculateAge = (birthDate) => {
		if (!birthDate) return "N/A";
		// Handle different date formats
		const formats = ["DD-MM-YYYY", "YYYY-MM-DD", "MM/DD/YYYY"];
		let validDate = null;

		for (const format of formats) {
			const parsed = moment(birthDate, format);
			if (parsed.isValid()) {
				validDate = parsed;
				break;
			}
		}

		if (validDate) {
			return moment().diff(validDate, "years");
		}

		return "N/A";
	};

	const getStatusColor = (isBlock) => {
		return isBlock ? "#ef4444" : "#10b981";
	};

	const getStatusText = (isBlock) => {
		return isBlock ? "Blocked" : "Active";
	};

	if (loading) {
		return (
			<div className="patient-details-container">
				<div className="loading-container">
					<div className="loading-spinner-wrapper">
						<Loader2 size={48} className="loading-spinner" />
					</div>
					<p className="loading-text">Loading patient details...</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="patient-details-container">
				<div className="error-container">
					<div className="error-icon-wrapper">
						<AlertCircle size={48} className="error-icon" />
					</div>
					<h3 className="error-title">Error Loading Patient Details</h3>
					<p className="error-text">{error}</p>
					<button onClick={handleBackToPatients} className="error-back-button">
						<ArrowLeft size={16} />
						Back to Patients
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="patient-details-container">
			{/* Header Section */}
			<div className="details-header">
				<div className="header-content">
					<div className="header-left">
						<button onClick={handleBackToPatients} className="back-button">
							<ArrowLeft size={20} />
							Back to Patients
						</button>

						<div className="breadcrumb-section">
							<div className="breadcrumb-nav">
								<a href="/DashBoard" className="breadcrumb-link">
									<Home size={16} />
								</a>
								<ChevronRight size={14} className="breadcrumb-separator" />
								<a href="/Patient" className="breadcrumb-link">
									Patients
								</a>
								<ChevronRight size={14} className="breadcrumb-separator" />
								<span className="breadcrumb-current">Patient Details</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Patient Profile Card */}
			<div className="patient-profile-card">
				<div className="profile-header">
					<div className="profile-avatar">
						<img
							src={patientData?.image || "/default-avatar.png"}
							alt={`${patientData?.firstName} ${patientData?.lastName}`}
							className="avatar-image"
						/>
						<div
							className="status-indicator"
							style={{
								backgroundColor: getStatusColor(patientData?.isBlock),
							}}></div>
					</div>

					<div className="profile-info">
						<div className="profile-name-section">
							<h1 className="patient-name">
								{patientData?.firstName} {patientData?.lastName}
							</h1>
							<div className="patient-status">
								<span
									className="status-badge"
									style={{
										backgroundColor: getStatusColor(patientData?.isBlock),
										color: "white",
									}}>
									{getStatusText(patientData?.isBlock)}
								</span>
							</div>
						</div>

						<div className="patient-meta">
							<span className="patient-id">ID: #{patientData?._id}</span>
							<span className="patient-age">
								{calculateAge(patientData?.dateOfBirth)} years old
							</span>
							<span className="patient-gender">
								{patientData?.gender || "Not specified"}
							</span>
						</div>

						<div className="contact-info">
							<div className="contact-item">
								<Mail size={16} />
								<span>{patientData?.email}</span>
							</div>
							<div className="contact-item">
								<Phone size={16} />
								<span>
									{patientData?.contryCodeMobile} {patientData?.mobileNumber}
								</span>
							</div>
							{/* <div className="contact-item">
								<MapPin size={16} />
								<span>{patientData?.address || "Address not provided"}</span>
							</div> */}
						</div>
					</div>
				</div>

				<div className="profile-stats">
					<div className="stat-item">
						<div className="stat-icon-detail">
							<Calendar size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Member Since</span>
							<span className="stat-value">
								{formatDate(patientData?.created_at)}
							</span>
						</div>
					</div>
					<div className="stat-item">
						<div className="stat-icon-detail">
							<Users size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Family Members</span>
							<span className="stat-value">
								{patientData?.familyMembersCount || 0}
							</span>
						</div>
					</div>
					<div className="stat-item">
						<div className="stat-icon-detail">
							<Star size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Rating</span>
							<span className="stat-value">
								{patientData?.rating?.avgRating || 0}/5 (
								{patientData?.rating?.totalReview || 0} reviews)
							</span>
						</div>
					</div>
					<div className="stat-item">
						<div className="stat-icon-detail">
							<Shield size={20} />
						</div>
						<div className="stat-content">
							<span className="stat-label">Account Status</span>
							<span className="stat-value">
								{patientData?.isAccountDelete ? "Deleted" : "Active"}
							</span>
						</div>
					</div>
				</div>
			</div>

			{/* Tab Navigation */}
			<div className="tab-navigation">
				<button
					className={`tab-button ${activeTab === "overview" ? "active" : ""}`}
					onClick={() => setActiveTab("overview")}>
					<User size={16} />
					Overview
				</button>
				<button
					className={`tab-button ${activeTab === "family" ? "active" : ""}`}
					onClick={() => setActiveTab("family")}>
					<Users size={16} />
					Family Members ({familyMembers.length})
				</button>
				<button
					className={`tab-button ${activeTab === "medical" ? "active" : ""}`}
					onClick={() => setActiveTab("medical")}>
					<Heart size={16} />
					Medical History
				</button>
				<button
					className={`tab-button ${activeTab === "documents" ? "active" : ""}`}
					onClick={() => setActiveTab("documents")}>
					<FileText size={16} />
					Documents
				</button>
			</div>

			{/* Tab Content */}
			<div className="tab-content">
				{activeTab === "overview" && (
					<div className="overview-content">
						<div className="info-grid">
							<div className="info-card">
								<div className="card-header">
									<h3 className="card-title">Personal Information</h3>
									<User size={20} className="card-icon" />
								</div>
								<div className="info-list">
									<div className="info-item">
										<span className="info-label">Full Name</span>
										<span className="info-value">
											{patientData?.firstName} {patientData?.lastName}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Email Address</span>
										<span className="info-value">{patientData?.email}</span>
									</div>
									<div className="info-item">
										<span className="info-label">Phone Number</span>
										<span className="info-value">
											{patientData?.mobileNumber}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Gender</span>
										<span className="info-value">
											{patientData?.gender || "Not specified"}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Date of Birth</span>
										<span className="info-value">
											{patientData?.dateOfBirth || "Not provided"}
										</span>
									</div>
								</div>
							</div>

							<div className="info-card">
								<div className="card-header">
									<h3 className="card-title">Account Information</h3>
									<Shield size={20} className="card-icon" />
								</div>
								<div className="info-list">
									<div className="info-item">
										<span className="info-label">Account Status</span>
										<span
											className={`info-value status-${
												patientData?.isBlock ? "blocked" : "active"
											}`}>
											{getStatusText(patientData?.isBlock)}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Role</span>
										<span className="info-value">
											{patientData?.role || "User"}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Language</span>
										<span className="info-value">
											{patientData?.language === "en"
												? "English"
												: patientData?.language || "English"}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Device Type</span>
										<span className="info-value">
											{patientData?.device_type || "Not specified"}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Notifications</span>
										<span
											className={`info-value ${
												patientData?.isNotificationsEnabled
													? "enabled"
													: "disabled"
											}`}>
											{patientData?.isNotificationsEnabled
												? "Enabled"
												: "Disabled"}
										</span>
									</div>
								</div>
							</div>

							<div className="info-card">
								<div className="card-header">
									<h3 className="card-title">Activity & Ratings</h3>
									<Activity size={20} className="card-icon" />
								</div>
								<div className="info-list">
									<div className="info-item">
										<span className="info-label">Average Rating</span>
										<span className="info-value">
											{patientData?.rating?.avgRating || 0}/5
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Total Reviews</span>
										<span className="info-value">
											{patientData?.rating?.totalReview || 0}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Member Since</span>
										<span className="info-value">
											{formatDate(patientData?.created_at)}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Last Updated</span>
										<span className="info-value">
											{patientData?.updated_at
												? formatDate(patientData?.updated_at)
												: "Never"}
										</span>
									</div>
									<div className="info-item">
										<span className="info-label">Stripe Account</span>
										<span className="info-value">
											{patientData?.stripeAccountId
												? "Connected"
												: "Not connected"}
										</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}

				{activeTab === "family" && (
					<div className="family-content">
						<div className="family-header">
							<h3 className="section-title">Family Members</h3>
							<div className="family-count">
								<span className="count-badge">{familyMembers.length}</span>
							</div>
						</div>

						{familyMembers.length === 0 ? (
							<div className="no-family-container">
								<div className="no-family-icon-wrapper">
									<Users size={64} className="no-family-icon" />
								</div>
								<h4 className="no-family-title">No Family Members</h4>
								<p className="no-family-text">
									This patient hasn't added any family members to their account
									yet.
								</p>
							</div>
						) : (
							<div className="family-grid">
								{familyMembers.map((member, index) => (
									<div key={member._id || index} className="family-card">
										<div className="family-card-header">
											<div className="family-avatar">
												<img
													src={member.image || "/default-avatar.png"}
													alt={`${member.firstName} ${member.lastName}`}
													className="family-avatar-image"
												/>
											</div>
											<div className="family-basic-info">
												<h4 className="family-name">
													{member.firstName} {member.lastName}
												</h4>
												<span className="family-relation">
													{member.relationShip || "Family Member"}
												</span>
											</div>
										</div>

										<div className="family-details">
											<div className="family-detail-item">
												<span className="detail-label">Age</span>
												<span className="detail-value">
													{member.age || "N/A"}
												</span>
											</div>
											<div className="family-detail-item">
												<span className="detail-label">Gender</span>
												<span className="detail-value">
													{member.gender || "N/A"}
												</span>
											</div>
											<div className="family-detail-item">
												<span className="detail-label">Date of Birth</span>
												<span className="detail-value">
													{member.dateOfBirth || "N/A"}
												</span>
											</div>
											<div className="family-detail-item">
												<span className="detail-label">Added On</span>
												<span className="detail-value">
													{formatDate(member.created_at)}
												</span>
											</div>
										</div>
									</div>
								))}
							</div>
						)}
					</div>
				)}

				{activeTab === "medical" && (
					<div className="medical-content">
						<div className="medical-placeholder">
							<div className="placeholder-icon-wrapper">
								<Heart size={64} className="medical-icon" />
							</div>
							<h4 className="medical-title">Medical History</h4>
							<p className="medical-text">
								Medical history and health records will be displayed here once
								available.
							</p>
						</div>
					</div>
				)}

				{activeTab === "documents" && (
					<div className="documents-content">
						<div className="documents-placeholder">
							<div className="placeholder-icon-wrapper">
								<FileText size={64} className="documents-icon" />
							</div>
							<h4 className="documents-title">Documents</h4>
							<p className="documents-text">
								Patient documents and files will be displayed here once
								uploaded.
							</p>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default PatientDetails;
