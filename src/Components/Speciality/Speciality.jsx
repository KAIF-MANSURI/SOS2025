import React, { useState, useEffect, useContext } from "react";
import {
	Search,
	Home,
	ChevronRight,
	Calendar,
	Globe,
	Languages,
	CheckCircle,
	XCircle,
	ChevronLeft,
	ChevronsLeft,
	ChevronsRight,
	Loader2,
	Plus,
	Edit,
	Trash2,
	X,
	Settings,
} from "lucide-react";
import "./Speciality.css";
import axios from "../Common/Api/index";
import moment from "moment";
import AddSpeciality from "../../Modals/AddSpeciality/AddSpeciality";
import EditSpeciality from "../../Modals/EditSpeciality/EditSpeciality";
import { GlobalContext } from "../../../GlobalContext";
import { toast } from "react-toastify";

const Speciality = () => {
	const [show, setShow] = useState(false);
	const [open, setOpen] = useState(false);
	const [edits, setEdits] = useState(false);
	const [pop, setPop] = useState();
	const [currentPage, setCurrentPage] = useState(1);
	const [page, setPage] = useState([]);
	const [getuser, setUserdata] = useState([]);
	const [loading, setloading] = useState(false);
	const [searchInput, setSearchInput] = useState("");
	const [activeFilter, setActiveFilter] = useState("all");
	const [selectedSpeciality, setSelectedSpeciality] = useState(null);
	const [actionType, setActionType] = useState("");
	const token = JSON.parse(localStorage.getItem("login"));
	const { id, setId } = useContext(GlobalContext);
	const Apiurl = "http://3.72.244.24:3000/";

	const GetUserdata = async (id) => {
		console.log(id);
		setloading(true);
		try {
			const res = await axios.get("v1/metadata/speciality", {
				headers: {
					Authorization: `${token.data.data.token}`,
					"Content-Type": "application/json",
				},
			});
			setloading(false);
			setUserdata(res.data.data);
			console.log(res);
		} catch (error) {
			setloading(false);
			console.log(error);
		}
	};

	useEffect(() => {
		GetUserdata(currentPage);
	}, [currentPage]);

	const DeleteApi = async (id) => {
		setloading(true);
		console.log(id);
		try {
			const res = await axios.post(
				"v1/metadata/deletespeciality",
				{
					specilityId: id._id,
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
			if (res.data.status === "failed") {
				toast.error(res.data.message, {
					position: "top-right",
				});
			} else if (res.data.status === "success") {
				toast.success(res.data.message, {
					position: "top-right",
				});
				setShow(false);
				GetUserdata();
			}
		} catch (error) {
			setloading(false);
			console.log(error);
		}
	};

	const handleDelete = (speciality) => {
		setSelectedSpeciality(speciality);
		setActionType("delete");
		setShow(true);
	};

	const confirmDelete = () => {
		if (selectedSpeciality) {
			DeleteApi(selectedSpeciality);
		}
	};

	const closeModal = () => {
		setShow(false);
		setSelectedSpeciality(null);
		setActionType("");
	};

	const handleEdit = (id) => {
		setId(id);
		setEdits(true);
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

	const filteredSpecialities = getuser.filter((speciality) => {
		const matchesSearch =
			speciality.nameEn.toLowerCase().includes(searchInput.toLowerCase()) ||
			speciality.nameRo.toLowerCase().includes(searchInput.toLowerCase());

		const matchesFilter =
			activeFilter === "all" ||
			(activeFilter === "active" && speciality.isActive) ||
			(activeFilter === "inactive" && !speciality.isActive);

		return matchesSearch && matchesFilter;
	});

	const formatDate = (dateString) => {
		return moment(dateString).format("YYYY-MM-DD");
	};

	const handleFilterClick = (filter) => {
		setActiveFilter(filter);
	};

	return (
		<div className="speciality-container">
			{/* Add Speciality Modal */}
			<AddSpeciality
				show={open}
				GetUserdata={GetUserdata}
				onHide={() => setOpen(false)}
			/>

			{/* Edit Speciality Modal */}
			<EditSpeciality
				show={edits}
				GetUserdata={GetUserdata}
				onHide={() => setEdits(false)}
			/>

			{/* Header Section */}
			<div className="speciality-header">
				<div className="header-content">
					<div className="breadcrumb-section">
						<div className="page-title-section">
							<h1 className="page-title">SPECIALITIES</h1>
							<div className="title-underline"></div>
						</div>
						<div className="breadcrumb-nav">
							<a href="/DashBoard" className="breadcrumb-link">
								<Home size={20} />
							</a>
							<ChevronRight size={16} className="breadcrumb-separator" />
							<span className="breadcrumb-current">SPECIALITIES</span>
						</div>
					</div>

					<div className="header-actions">
						<div className="search-container">
							<Search size={20} className="search-icon" />
							<input
								type="search"
								placeholder="Search specialities..."
								value={searchInput}
								onChange={(e) => setSearchInput(e.target.value)}
								className="search-input"
							/>
						</div>
						<button className="add-button" onClick={() => setOpen(true)}>
							<Plus size={20} />
							Add Speciality
						</button>
					</div>
				</div>
			</div>

			{/* Stats Summary */}
			<div className="stats-summary">
				<div
					className={`stat-item ${activeFilter === "all" ? "active" : ""}`}
					onClick={() => handleFilterClick("all")}>
					<div className="stat-icon stat-icon-total-specialities">
						<Settings size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{getuser.length}</span>
						<span className="stat-label">Total Specialities</span>
					</div>
				</div>
				<div
					className={`stat-item ${activeFilter === "active" ? "active" : ""}`}
					onClick={() => handleFilterClick("active")}>
					<div className="stat-icon stat-icon-active-specialities">
						<CheckCircle size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">
							{getuser.filter((s) => s.isActive).length}
						</span>
						<span className="stat-label">Active</span>
					</div>
				</div>
				<div
					className={`stat-item ${activeFilter === "inactive" ? "active" : ""}`}
					onClick={() => handleFilterClick("inactive")}>
					<div className="stat-icon stat-icon-inactive-specialities">
						<XCircle size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">
							{getuser.filter((s) => !s.isActive).length}
						</span>
						<span className="stat-label">Inactive</span>
					</div>
				</div>
			</div>

			{/* Specialities Table */}
			<div className="table-container">
				{loading ? (
					<div className="loading-container">
						<Loader2 size={48} className="loading-spinner" />
						<p className="loading-text">Loading specialities...</p>
					</div>
				) : filteredSpecialities.length === 0 ? (
					<div className="no-data-container">
						<Settings size={64} className="no-data-icon" />
						<h3 className="no-data-title">No specialities found</h3>
						<p className="no-data-text">Try adjusting your search criteria</p>
					</div>
				) : (
					<table className="specialities-table">
						<thead>
							<tr>
								<th>NO</th>
								<th>DATE</th>
								<th>ENGLISH</th>
								<th>ROMANIAN</th>
								<th>STATUS</th>
								<th>ACTIONS</th>
							</tr>
						</thead>
						<tbody>
							{filteredSpecialities.map((speciality, index) => (
								<tr key={speciality._id}>
									<td>
										<div className="number-cell">
											<span className="speciality-number">{index + 1}</span>
										</div>
									</td>
									<td>
										<div className="date-cell">
											<Calendar size={14} className="date-icon" />
											<span className="date-text">
												{formatDate(speciality.created_at)}
											</span>
										</div>
									</td>
									<td>
										<div className="language-cell">
											<Globe size={14} className="language-icon" />
											<span className="language-text">{speciality.nameEn}</span>
										</div>
									</td>
									<td>
										<div className="language-cell">
											<Languages size={14} className="language-icon" />
											<span className="language-text">{speciality.nameRo}</span>
										</div>
									</td>
									<td>
										<div
											className={`status-badge ${
												speciality.isActive ? "active" : "inactive"
											}`}>
											{speciality.isActive ? (
												<>
													<CheckCircle size={14} />
													<span>Active</span>
												</>
											) : (
												<>
													<XCircle size={14} />
													<span>Inactive</span>
												</>
											)}
										</div>
									</td>
									<td>
										<div className="action-buttons">
											<button
												className="action-btn edit-btn"
												onClick={() => handleEdit(speciality)}
												disabled={loading}>
												<Edit size={14} />
											</button>
											<button
												className="action-btn delete-btn"
												onClick={() => handleDelete(speciality)}
												disabled={loading}>
												<Trash2 size={14} />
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
					<span>Showing {filteredSpecialities.length} specialities</span>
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

			{/* Delete Confirmation Modal */}
			{show && (
				<div className="modal-overlay">
					<div className="modal-content">
						<div className="modal-header">
							<h3 className="modal-title">Delete Speciality</h3>
							<button className="modal-close" onClick={closeModal}>
								<X size={20} />
							</button>
						</div>
						<div className="modal-body">
							<div className="delete-icon-container">
								<Trash2 size={48} className="delete-icon" />
							</div>
							<p>
								Are you sure you want to delete the speciality{" "}
								<strong>"{selectedSpeciality?.nameEn}"</strong>?
							</p>
							<p className="warning-text">This action cannot be undone.</p>
						</div>
						<div className="modal-footer">
							<button className="modal-btn cancel-btn" onClick={closeModal}>
								Cancel
							</button>
							<button
								className="modal-btn confirm-btn delete"
								onClick={confirmDelete}
								disabled={loading}>
								{loading ? (
									<Loader2 size={16} className="loading-spinner" />
								) : (
									"Delete"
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

export default Speciality;
