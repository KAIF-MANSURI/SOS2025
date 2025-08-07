import React, { useState, useEffect, useContext } from "react";
import {
	Search,
	Home,
	ChevronRight,
	Calendar,
	Globe,
	Languages,
	ChevronLeft,
	ChevronsLeft,
	ChevronsRight,
	Loader2,
	Plus,
	Edit,
	Trash2,
	X,
	Users,
} from "lucide-react";
import { GlobalContext } from "../../../GlobalContext";
import "./Relation.css";
import axios from "../Common/Api/index";
import { Backdrop, CircularProgress } from "@mui/material";
import moment from "moment";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import AddRelation from "../../Modals/AddRelation/AddRelation";
import Editrelation from "../../Modals/EditRelation/EditRelation";

const Relation = () => {
	const [show, setShow] = useState(false);
	const [open, setOpen] = useState(false);
	const [edits, setEdits] = useState(false);
	const [pop, setPop] = useState();
	const [currentPage, setCurrentPage] = useState(1);
	const [page, setPage] = useState([]);
	const [getuser, setUserdata] = useState([]);
	const [loading, setloading] = useState(false);
	const [searchInput, setSearchInput] = useState("");
	const [selectedRelation, setSelectedRelation] = useState(null);
	const token = JSON.parse(localStorage.getItem("login"));
	const { setRelationid } = useContext(GlobalContext);

	const Apiurl = "http://3.72.244.24:3000/";

	const GetUserdata = async (id) => {
		console.log(id);
		setloading(true);
		try {
			const res = await axios.get("v1/relation/relation", {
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
				"v1/relation/deleteRelation",
				{
					relationId: id._id,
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
			if (res.data.status === 0) {
				toast.error(res.data.message, {
					position: "top-right",
				});
			} else if (res.data.status === 1) {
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

	const handleDelete = (relation) => {
		setSelectedRelation(relation);
		setPop(relation);
		setShow(true);
	};

	const confirmDelete = () => {
		if (selectedRelation) {
			DeleteApi(selectedRelation);
		}
	};

	const closeModal = () => {
		setShow(false);
		setSelectedRelation(null);
		setPop(null);
	};

	const handleEdit = (id) => {
		setRelationid(id);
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

	const filteredRelations = getuser.filter((relation) => {
		const matchesSearch =
			relation.nameEn.toLowerCase().includes(searchInput.toLowerCase()) ||
			relation.nameRo.toLowerCase().includes(searchInput.toLowerCase());
		return matchesSearch;
	});

	const formatDate = (dateString) => {
		return moment(dateString).format("YYYY-MM-DD");
	};

	return (
		<div className="relation-container">
			{/* Add Relation Modal */}
			<AddRelation
				show={open}
				GetUserdata={GetUserdata}
				onHide={() => setOpen(false)}
			/>

			{/* Edit Relation Modal */}
			<Editrelation
				show={edits}
				GetUserdata={GetUserdata}
				onHide={() => setEdits(false)}
			/>

			{/* Header Section */}
			<div className="relation-header">
				<div className="header-content">
					<div className="breadcrumb-section">
						<div className="page-title-section">
							<h1 className="page-title">RELATIONS</h1>
							<div className="title-underline"></div>
						</div>
						<div className="breadcrumb-nav">
							<a href="/DashBoard" className="breadcrumb-link">
								<Home size={20} />
							</a>
							<ChevronRight size={16} className="breadcrumb-separator" />
							<span className="breadcrumb-current">RELATIONS</span>
						</div>
					</div>

					<div className="header-actions">
						<div className="search-container">
							<Search size={20} className="search-icon" />
							<input
								type="search"
								placeholder="Search relations..."
								value={searchInput}
								onChange={(e) => setSearchInput(e.target.value)}
								className="search-input"
							/>
						</div>
						<button className="add-button" onClick={() => setOpen(true)}>
							<Plus size={20} />
							Add Relation
						</button>
					</div>
				</div>
			</div>

			{/* Stats Summary */}
			<div className="stats-summary">
				<div className="stat-item">
					<div className="stat-icon stat-icon-total-relations">
						<Users size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{getuser.length}</span>
						<span className="stat-label">Total Relations</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-active-relations">
						<Globe size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{filteredRelations.length}</span>
						<span className="stat-label">Filtered Results</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-inactive-relations">
						<Languages size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">2</span>
						<span className="stat-label">Languages</span>
					</div>
				</div>
			</div>

			{/* Relations Table */}
			<div className="table-container">
				{loading ? (
					<div className="loading-container">
						<Loader2 size={48} className="loading-spinner" />
						<p className="loading-text">Loading relations...</p>
					</div>
				) : filteredRelations.length === 0 ? (
					<div className="no-data-container">
						<Users size={64} className="no-data-icon" />
						<h3 className="no-data-title">No relations found</h3>
						<p className="no-data-text">Try adjusting your search criteria</p>
					</div>
				) : (
					<table className="relations-table">
						<thead>
							<tr>
								<th>NO</th>
								<th>DATE</th>
								<th>ENGLISH</th>
								<th>ROMANIAN</th>
								<th>ACTIONS</th>
							</tr>
						</thead>
						<tbody>
							{filteredRelations.map((relation, index) => (
								<tr key={relation._id}>
									<td>
										<div className="number-cell">
											<span className="relation-number">{index + 1}</span>
										</div>
									</td>
									<td>
										<div className="date-cell">
											<Calendar size={14} className="date-icon" />
											<span className="date-text">
												{formatDate(relation.created_at)}
											</span>
										</div>
									</td>
									<td>
										<div className="language-cell">
											<Globe size={14} className="language-icon" />
											<span className="language-text">{relation.nameEn}</span>
										</div>
									</td>
									<td>
										<div className="language-cell">
											<Languages size={14} className="language-icon" />
											<span className="language-text">{relation.nameRo}</span>
										</div>
									</td>
									<td>
										<div className="action-buttons">
											<button
												className="action-btn edit-btn"
												onClick={() => handleEdit(relation)}
												disabled={loading}>
												<Edit size={14} />
											</button>
											<button
												className="action-btn delete-btn"
												onClick={() => handleDelete(relation)}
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
					<span>Showing {filteredRelations.length} relations</span>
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
							<h3 className="modal-title">Delete Relation</h3>
							<button className="modal-close" onClick={closeModal}>
								<X size={20} />
							</button>
						</div>
						<div className="modal-body">
							<div className="delete-icon-container">
								<Trash2 size={48} className="delete-icon" />
							</div>
							<p>
								Are you sure you want to delete the relation{" "}
								<strong>"{selectedRelation?.nameEn}"</strong>?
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

export default Relation;
