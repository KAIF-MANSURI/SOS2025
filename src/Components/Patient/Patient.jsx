import React, { useState, useEffect } from "react";
import {
	Search,
	Home,
	ChevronRight,
	Users,
	Phone,
	Calendar,
	ChevronLeft,
	ChevronsLeft,
	ChevronsRight,
	Loader2,
	User,
	Mail,
	Eye,
} from "lucide-react";
import "./Patient.css";
import axios from "../Common/Api/index";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const Patient = () => {
	const detailsNavigate = useNavigate();
	const [currentPage, setCurrentPage] = useState(1);
	const [page, setPage] = useState([]);
	const [getuser, setUserdata] = useState([]);
	const [loading, setloading] = useState(false);
	const [searchInput, setSearchInput] = useState("");
	const token = JSON.parse(localStorage.getItem("login"));
	const Apiurl = "http://3.72.244.24:3000/";

	const GetUserdata = async (id) => {
		console.log(id);
		setloading(true);
		try {
			const res = await axios.post(
				`${Apiurl}v1/admin/patientList`,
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

	const filteredPatients = getuser.filter(
		(patient) =>
			`${patient.firstName} ${patient.lastName}`
				.toLowerCase()
				.includes(searchInput.toLowerCase()) ||
			patient.email.toLowerCase().includes(searchInput.toLowerCase()) ||
			patient.mobileNumber.includes(searchInput)
	);

	const formatDate = (dateString) => {
		return moment(dateString).format("YYYY-MM-DD");
	};

	return (
		<div className="patient-container">
			{/* Header Section */}
			<div className="patient-header">
				<div className="header-content">
					<div className="breadcrumb-section">
						<div className="page-title-section">
							<h1 className="page-title">PATIENTS</h1>
							<div className="title-underline"></div>
						</div>
						<div className="breadcrumb-nav">
							<a href="/DashBoard" className="breadcrumb-link">
								<Home size={20} />
							</a>
							<ChevronRight size={16} className="breadcrumb-separator" />
							<span className="breadcrumb-current">PATIENTS</span>
						</div>
					</div>

					<div className="header-actions">
						<div className="search-container">
							<Search size={20} className="search-icon" />
							<input
								type="search"
								placeholder="Search patients..."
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
				<div className="stat-item">
					<div className="stat-icon stat-icon-total-pt-list">
						<Users size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{filteredPatients.length}</span>
						<span className="stat-label">Total Patients</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-active-pt-list">
						<User size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{filteredPatients.length}</span>
						<span className="stat-label">Active Patients</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-new-pt-list">
						<Calendar size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">
							{
								filteredPatients.filter(
									(p) => moment().diff(moment(p.created_at), "days") <= 7
								).length
							}
						</span>
						<span className="stat-label">New This Week</span>
					</div>
				</div>
			</div>

			{/* Patients Table */}
			<div className="table-container">
				{loading ? (
					<div className="loading-container">
						<Loader2 size={48} className="loading-spinner" />
						<p className="loading-text">Loading patients...</p>
					</div>
				) : filteredPatients.length === 0 ? (
					<div className="no-data-container">
						<Users size={64} className="no-data-icon" />
						<h3 className="no-data-title">No patients found</h3>
						<p className="no-data-text">Try adjusting your search criteria</p>
					</div>
				) : (
					<table className="patients-table">
						<thead>
							<tr>
								<th>NO</th>
								<th>PATIENT DETAILS</th>
								<th>CREATE DATE</th>
								<th>MOBILE NUMBER</th>
								<th>ACTION</th>
							</tr>
						</thead>
						<tbody>
							{filteredPatients.map((patient, index) => (
								<tr key={patient._id}>
									<td>
										<div className="number-cell">
											<span className="patient-number">{index + 1}</span>
										</div>
									</td>
									<td>
										<div className="patient-cell">
											<div className="patient-avatar">
												<img
													src={patient.image}
													alt={`${patient.firstName} ${patient.lastName}`}
													className="avatar-image-list"
												/>
											</div>
											<div className="patient-info">
												<h3 className="patient-name-list">
													{patient.firstName} {patient.lastName}
												</h3>
												<div className="patient-email-list">
													<Mail size={14} className="email-icon" />
													<span>{patient.email}</span>
												</div>
											</div>
										</div>
									</td>
									<td>
										<div className="date-cell">
											<Calendar size={14} className="date-icon" />
											<span className="date-text">
												{formatDate(patient.created_at)}
											</span>
										</div>
									</td>
									<td>
										<div className="mobile-cell">
											<Phone size={14} className="mobile-icon" />
											<span className="mobile-text">
												{patient.contryCodeMobile} {patient.mobileNumber}
											</span>
										</div>
									</td>
									<td>
										<div
											className="eye-cell"
											onClick={() => {
												detailsNavigate("/PatientDetails");
												localStorage.setItem("selectedPatientId", patient._id);
												detailsNavigate(`/PatientDetails`);
											}}>
											<Eye size={24} className="eye-icon" />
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
					<span>Showing {filteredPatients.length} patients</span>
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

			{/* Loading Overlay */}
			{loading && (
				<div className="loading-overlay">
					<div className="loading-content">
						<Loader2 size={48} className="loading-spinner" />
						<p>Loading...</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default Patient;
