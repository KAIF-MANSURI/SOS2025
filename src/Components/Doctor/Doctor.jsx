import React, { useState, useEffect } from "react";
import {
	Search,
	Home,
	ChevronRight,
	UserCheck,
	Mail,
	Phone,
	Calendar,
	CheckCircle,
	XCircle,
	ChevronLeft,
	ChevronsLeft,
	ChevronsRight,
	Loader2,
	Users,
	X,
	Eye,
} from "lucide-react";
import "./Doctor.css";
import axios from "../Common/Api/index";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const Doctor = () => {
	const navigate = useNavigate();
	const [currentPage, setCurrentPage] = useState(1);
	const [page, setPage] = useState([]);
	const [getuser, setUserdata] = useState([]);
	const [loading, setloading] = useState(false);
	const [searchInput, setSearchInput] = useState("");
	const [activeFilter, setActiveFilter] = useState("all");
	const [showModal, setShowModal] = useState(false);
	const [selectedDoctor, setSelectedDoctor] = useState(null);
	const [actionType, setActionType] = useState("");
	const token = JSON.parse(localStorage.getItem("login"));
	const Apiurl = "http://3.72.244.24:3000/";

	const GetUserdata = async (id) => {
		console.log(id);
		setloading(true);
		try {
			const res = await axios.post(
				`${Apiurl}v1/admin/doctorList`,
				{},
				{
					headers: {
						Authorization: `${token.data.data.token}`,
						"Content-Type": "application/json",
					},
				}
			);
			setloading(false);
			setUserdata(res.data.data.items);
			// setPage(res.data.pagination);
			console.log(res);
		} catch (error) {
			setloading(false);
			console.log(error);
		}
	};

	useEffect(() => {
		GetUserdata(currentPage);
	}, [currentPage]);

	const onSubmit = async (doctor) => {
		setloading(true);
		try {
			const res = await axios.post(
				`${Apiurl}v1/admin/doctorProfileApproval`,
				{
					doctor_id: doctor._id,
					isApprovedProfile: doctor.isApprovedProfile == true ? false : true,
				},
				{
					headers: {
						Authorization: `${token.data.data.token}`,
						"Content-Type": "application/json",
					},
				}
			);
			setloading(false);
			console.log(res);
			GetUserdata();
			setShowModal(false);
		} catch (error) {
			setloading(false);
			console.log(error);
		}
	};

	const handleStatusChange = (doctor, action) => {
		setSelectedDoctor(doctor);
		setActionType(action);
		setShowModal(true);
	};

	const confirmStatusChange = () => {
		if (selectedDoctor) {
			onSubmit(selectedDoctor);
		}
	};

	const closeModal = () => {
		setShowModal(false);
		setSelectedDoctor(null);
		setActionType("");
	};

	function prePage() {
		if (currentPage !== 1) {
			setCurrentPage(currentPage - 1);
		}
	}

	function nextPage() {
		if (currentPage < page.total_pages) {
			setCurrentPage(currentPage + 1);
		}
	}

	const handleFirstPage = () => {
		setCurrentPage(1);
	};

	const handleLastPage = () => {
		setCurrentPage(page.total_pages);
	};

	const filteredDoctors = getuser.filter((doctor) => {
		const matchesSearch =
			`${doctor.firstName} ${doctor.lastName}`
				.toLowerCase()
				.includes(searchInput.toLowerCase()) ||
			doctor.email.toLowerCase().includes(searchInput.toLowerCase()) ||
			doctor.mobileNumber.includes(searchInput);

		const matchesFilter =
			activeFilter === "all" ||
			(activeFilter === "approved" && doctor.isApprovedProfile) ||
			(activeFilter === "pending" && !doctor.isApprovedProfile);

		return matchesSearch && matchesFilter;
	});

	const formatDate = (dateString) => {
		return moment(dateString).format("YYYY-MM-DD");
	};

	const handleFilterClick = (filter) => {
		setActiveFilter(filter);
	};

	const handleViewDoctor = (doctor) => {
		// Store doctor ID in localStorage for the details page
		localStorage.setItem("selectedDoctorId", doctor._id);
		navigate(`/DoctorDetails`);
	};

	return (
		<div className="doctor-container">
			{/* Header Section */}
			<div className="doctor-header">
				<div className="header-content">
					<div className="breadcrumb-section">
						<div className="page-title-section">
							<h1 className="page-title">DOCTORS</h1>
							<div className="title-underline"></div>
						</div>
						<div className="breadcrumb-nav">
							<a href="/DashBoard" className="breadcrumb-link">
								<Home size={20} />
							</a>
							<ChevronRight size={16} className="breadcrumb-separator" />
							<span className="breadcrumb-current">DOCTORS</span>
						</div>
					</div>

					<div className="header-actions">
						<div className="search-container">
							<Search size={20} className="search-icon" />
							<input
								type="search"
								placeholder="Search doctors..."
								value={searchInput}
								onChange={(e) => setSearchInput(e.target.value)}
								className="search-input"
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Stats Summary */}
			<div className="stats-summary">
				<div
					className={`stat-item ${activeFilter === "all" ? "active" : ""}`}
					onClick={() => handleFilterClick("all")}>
					<div className="stat-icon-total stat-icon-total-dr-list">
						<Users size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{getuser.length}</span>
						<span className="stat-label">Total Doctors</span>
					</div>
				</div>
				<div
					className={`stat-item ${activeFilter === "approved" ? "active" : ""}`}
					onClick={() => handleFilterClick("approved")}>
					<div className="stat-icon-total stat-icon-approved-dr-list">
						<CheckCircle size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">
							{getuser.filter((d) => d.isApprovedProfile).length}
						</span>
						<span className="stat-label">Approved</span>
					</div>
				</div>
				<div
					className={`stat-item ${activeFilter === "pending" ? "active" : ""}`}
					onClick={() => handleFilterClick("pending")}>
					<div className="stat-icon-total stat-icon-pending-dr-list">
						<XCircle size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">
							{getuser.filter((d) => !d.isApprovedProfile).length}
						</span>
						<span className="stat-label">Pending</span>
					</div>
				</div>
			</div>

			{/* Doctors Table */}
			<div className="table-container">
				{loading ? (
					<div className="loading-container">
						<Loader2 size={48} className="loading-spinner" />
						<p className="loading-text">Loading doctors...</p>
					</div>
				) : filteredDoctors.length === 0 ? (
					<div className="no-data-container">
						<Users size={64} className="no-data-icon" />
						<h3 className="no-data-title">No doctors found</h3>
						<p className="no-data-text">Try adjusting your search criteria</p>
					</div>
				) : (
					<table className="doctors-table">
						<thead>
							<tr>
								<th>Doctor</th>
								<th>Contact</th>
								<th>Join Date</th>
								<th>Status</th>
								<th>Actions</th>
							</tr>
						</thead>
						<tbody>
							{filteredDoctors.map((doctor, index) => (
								<tr key={doctor._id}>
									<td>
										<div className="doctor-cell">
											<div className="doctor-avatar-list">
												<img
													src={doctor.image}
													alt={`${doctor.firstName} ${doctor.lastName}`}
													className="avatar-image-list"
												/>
											</div>
											<div className="doctor-info">
												<h3 className="doctor-name-list">
													{doctor.firstName} {doctor.lastName}
												</h3>
												<p className="doctor-id">ID: {index + 1}</p>
											</div>
										</div>
									</td>
									<td>
										<div className="contact-cell">
											<div className="contact-item">
												<Mail size={14} className="contact-icon" />
												<span className="contact-text">{doctor.email}</span>
											</div>
											<div className="contact-item">
												<Phone size={14} className="contact-icon" />
												<span className="contact-text">
													{doctor.mobileNumber}
												</span>
											</div>
										</div>
									</td>
									<td>
										<div className="date-cell">
											<Calendar size={14} className="date-icon" />
											<span className="date-text">
												{formatDate(doctor.created_at)}
											</span>
										</div>
									</td>
									<td>
										<div
											className={`status-badge ${
												doctor.isApprovedProfile ? "approved" : "pending"
											}`}>
											{doctor.isApprovedProfile ? (
												<>
													<CheckCircle size={14} />
													<span>Approved</span>
												</>
											) : (
												<>
													<XCircle size={14} />
													<span>Pending</span>
												</>
											)}
										</div>
									</td>
									<td>
										<div className="action-buttons">
											<button
												className="action-btn view-btn-dr-list"
												onClick={() => handleViewDoctor(doctor)}
												title="View Doctor Details">
												View
											</button>
											<button
												className={`action-btn approve-btn ${
													doctor.isApprovedProfile ? "disabled" : ""
												}`}
												onClick={() => handleStatusChange(doctor, "approve")}
												disabled={loading || doctor.isApprovedProfile}>
												<CheckCircle size={14} />
												Approve
											</button>
											<button
												className={`action-btn pending-btn ${
													!doctor.isApprovedProfile ? "disabled" : ""
												}`}
												onClick={() => handleStatusChange(doctor, "pending")}
												disabled={loading || !doctor.isApprovedProfile}>
												<XCircle size={14} />
												Pending
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				)}
			</div>

			{/* Pagination */}
			<div className="pagination-container">
				<div className="pagination-info">
					<span>Showing {filteredDoctors.length} doctors</span>
				</div>
				<div className="pagination-controls">
					<button
						className="pagination-button"
						onClick={handleFirstPage}
						disabled={currentPage === 1}>
						<ChevronsLeft size={16} />
						First
					</button>
					<button
						className="pagination-button"
						onClick={prePage}
						disabled={currentPage === 1}>
						<ChevronLeft size={16} />
						Previous
					</button>
					<span className="pagination-current">Page {currentPage}</span>
					<button
						className="pagination-button"
						onClick={nextPage}
						disabled={currentPage >= page.total_pages}>
						Next
						<ChevronRight size={16} />
					</button>
					<button
						className="pagination-button"
						onClick={handleLastPage}
						disabled={currentPage >= page.total_pages}>
						Last
						<ChevronsRight size={16} />
					</button>
				</div>
			</div>

			{/* Confirmation Modal */}
			{showModal && (
				<div className="modal-overlay">
					<div className="modal-content">
						<div className="modal-header">
							<h3 className="modal-title-dr">
								{actionType === "approve" ? "Approve Doctor" : "Set as Pending"}
							</h3>
							<button className="modal-close" onClick={closeModal}>
								<X size={20} />
							</button>
						</div>
						<div className="modal-body">
							<p>
								Are you sure you want to{" "}
								{actionType === "approve" ? "approve" : "set as pending"} the
								doctor{" "}
								<strong>
									{selectedDoctor?.firstName} {selectedDoctor?.lastName}
								</strong>
								?
							</p>
						</div>
						<div className="modal-footer">
							<button className="modal-btn cancel-btn" onClick={closeModal}>
								Cancel
							</button>
							<button
								className={`modal-btn confirm-btn ${
									actionType === "approve" ? "approve" : "pending"
								}`}
								onClick={confirmStatusChange}
								disabled={loading}>
								{loading ? (
									<Loader2 size={16} className="loading-spinner" />
								) : (
									"Sure"
								)}
							</button>
						</div>
					</div>
				</div>
			)}

			{/* Loading Overlay */}
			{loading && (
				<div className="loading-overlay">
					<div className="loading-content">
						<Loader2 size={48} className="loading-spinner" />
						<p>Processing...</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default Doctor;
