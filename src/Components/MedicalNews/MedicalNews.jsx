import React, { useState, useEffect, useContext } from "react";
import {
	Search,
	Home,
	ChevronRight,
	Calendar,
	Globe,
	Languages,
	Image as ImageIcon,
	ChevronLeft,
	ChevronsLeft,
	ChevronsRight,
	Loader2,
	Plus,
	Edit,
	Trash2,
	Eye,
	X,
	FileText,
	Newspaper,
} from "lucide-react";
import { GlobalContext } from "../../../GlobalContext";
import "./MedicalNews.css";
import axios from "../Common/Api/index";
import moment from "moment";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const MedicalNews = () => {
	const navigate = useNavigate();
	const [show, setShow] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [page, setPage] = useState([]);
	const [getuser, setUserdata] = useState([]);
	const [loading, setloading] = useState(false);
	const [searchInput, setSearchInput] = useState("");
	const [selectedNews, setSelectedNews] = useState(null);
	const token = JSON.parse(localStorage.getItem("login"));

	const Apiurl = "http://3.72.244.24:3000/";

	// console.log("TOKEN NEWS>>>>>>>>>>>>>>", token.data.data.token);

	const GetUserdata = async (id) => {
		console.log(id);
		setloading(true);
		try {
			const res = await axios.get("v1/medicalNews/listNews", {
				headers: {
					Authorization: `${token.data.data.token}`,
					"Content-Type": "application/json",
				},
			});
			setloading(false);
			setUserdata(res.data.data || []);
			console.log(res);
		} catch (error) {
			setloading(false);
			setUserdata([]);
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
				"v1/medicalNews/deleteNews",
				{
					newsId: id._id,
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

	const handleDelete = (news) => {
		setSelectedNews(news);
		setShow(true);
	};

	const confirmDelete = () => {
		if (selectedNews) {
			DeleteApi(selectedNews);
		}
	};

	const closeModal = () => {
		setShow(false);
		setSelectedNews(null);
	};

	const handleEdit = async (item) => {
		navigate("/MedicalNews/EditMedicalNews", {
			state: {
				item,
			},
		});
	};

	const handleView = async (item) => {
		navigate("/MedicalNews/ViewMedicalDetails", {
			state: {
				item,
			},
		});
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

	const filteredNews = (getuser || []).filter((news) => {
		const matchesSearch =
			(news.titleEn || "").toLowerCase().includes(searchInput.toLowerCase()) ||
			(news.titleRo || "").toLowerCase().includes(searchInput.toLowerCase()) ||
			(news.descriptionEn || "")
				.toLowerCase()
				.includes(searchInput.toLowerCase()) ||
			(news.descriptionRo || "")
				.toLowerCase()
				.includes(searchInput.toLowerCase());
		return matchesSearch;
	});

	const formatDate = (dateString) => {
		return moment(dateString).format("YYYY-MM-DD");
	};

	const truncateText = (text, maxLength = 50) => {
		if (!text) return "";
		if (text.length <= maxLength) return text;
		return text.substring(0, maxLength) + "...";
	};

	return (
		<div className="medical-news-container">
			{/* Header Section */}
			<div className="medical-news-header">
				<div className="header-content">
					<div className="breadcrumb-section">
						<div className="page-title-section">
							<h1 className="page-title">MEDICAL NEWS</h1>
							<div className="title-underline"></div>
						</div>
						<div className="breadcrumb-nav">
							<a href="/DashBoard" className="breadcrumb-link">
								<Home size={20} />
							</a>
							<ChevronRight size={16} className="breadcrumb-separator" />
							<span className="breadcrumb-current">MEDICAL NEWS</span>
						</div>
					</div>

					<div className="header-actions">
						<div className="search-container">
							<Search size={20} className="search-icon" />
							<input
								type="search"
								placeholder="Search medical news..."
								value={searchInput}
								onChange={(e) => setSearchInput(e.target.value)}
								className="search-input"
							/>
						</div>
						<button
							className="add-button"
							onClick={() => navigate("/MedicalNews/AddMedicalNews")}>
							<Plus size={20} />
							Add Medical News
						</button>
					</div>
				</div>
			</div>

			{/* Stats Summary */}
			<div className="stats-summary">
				<div className="stat-item">
					<div className="stat-icon stat-icon-total-news">
						<Newspaper size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{getuser.length}</span>
						<span className="stat-label">Total News</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-active-news">
						<FileText size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{filteredNews.length}</span>
						<span className="stat-label">Filtered Results</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-inactive-news">
						<Languages size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">2</span>
						<span className="stat-label">Languages</span>
					</div>
				</div>
			</div>

			{/* Medical News Table */}
			<div className="table-container">
				{loading ? (
					<div className="loading-container">
						<Loader2 size={48} className="loading-spinner" />
						<p className="loading-text">Loading medical news...</p>
					</div>
				) : filteredNews.length === 0 ? (
					<div className="no-data-container">
						<Newspaper size={64} className="no-data-icon" />
						<h3 className="no-data-title">No medical news found</h3>
						<p className="no-data-text">Try adjusting your search criteria</p>
					</div>
				) : (
					<div className="news-grid">
						{filteredNews.map((item, index) => (
							<div key={item._id} className="news-card">
								<div className="news-card-header">
									<div className="news-number-badge">
										<span>{index + 1}</span>
									</div>
									<div className="news-date">
										<Calendar size={14} />
										<span>{formatDate(item.created_at)}</span>
									</div>
								</div>

								<div className="news-image-container">
									{item.image ? (
										<img
											src={`${Apiurl}${item.image}`}
											alt="News"
											className="news-card-image"
										/>
									) : (
										<div className="news-placeholder-image">
											<ImageIcon size={32} />
											<span>No Image</span>
										</div>
									)}
								</div>

								<div className="news-content">
									<div className="news-titles">
										<div className="news-title-section">
											<div className="language-indicator english">
												<Globe size={12} />
												<span>EN</span>
											</div>
											<h3 className="news-title" title={item.titleEn}>
												{truncateText(item.titleEn, 45)}
											</h3>
										</div>

										<div className="news-title-section">
											<div className="language-indicator romanian">
												<Languages size={12} />
												<span>RO</span>
											</div>
											<h3 className="news-title" title={item.titleRo}>
												{truncateText(item.titleRo, 45)}
											</h3>
										</div>
									</div>

									<div className="news-descriptions">
										<div className="news-description-section">
											<div className="description-label">
												<FileText size={12} />
												<span>English Description</span>
											</div>
											<p
												className="news-description"
												title={item.descriptionEn}>
												{truncateText(item.descriptionEn, 80)}
											</p>
										</div>

										<div className="news-description-section">
											<div className="description-label">
												<FileText size={12} />
												<span>Romanian Description</span>
											</div>
											<p
												className="news-description"
												title={item.descriptionRo}>
												{truncateText(item.descriptionRo, 80)}
											</p>
										</div>
									</div>
								</div>

								<div className="news-card-actions">
									<button
										className="action-btn view-btn"
										onClick={() => handleView(item)}
										disabled={loading}
										title="View Details">
										<Eye size={16} />
										<span>View</span>
									</button>
									<button
										className="action-btn edit-btn"
										onClick={() => handleEdit(item)}
										disabled={loading}
										title="Edit News">
										<Edit size={16} />
										<span>Edit</span>
									</button>
									<button
										className="action-btn delete-btn"
										onClick={() => handleDelete(item)}
										disabled={loading}
										title="Delete News">
										<Trash2 size={16} />
										<span>Delete</span>
									</button>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Pagination */}
			<div className="pagination-container">
				<div className="pagination-info">
					<span>Showing {filteredNews.length} medical news</span>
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
							<h3 className="modal-title">Delete Medical News</h3>
							<button className="modal-close" onClick={closeModal}>
								<X size={20} />
							</button>
						</div>
						<div className="modal-body">
							<div className="delete-icon-container">
								<Trash2 size={48} className="delete-icon" />
							</div>
							<p>
								Are you sure you want to delete the medical news{" "}
								<strong>"{selectedNews?.titleEn}"</strong>?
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

export default MedicalNews;
