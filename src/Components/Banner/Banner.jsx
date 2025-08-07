// export default Banner;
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
	Layout,
	Monitor,
} from "lucide-react";
import { GlobalContext } from "../../../GlobalContext";
import "./Banner.css";
import axios from "../Common/Api/index";
import moment from "moment";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Banner = () => {
	const navigate = useNavigate();
	const [show, setShow] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [page, setPage] = useState([]);
	const [getuser, setUserdata] = useState([]);
	const [loading, setloading] = useState(false);
	const [searchInput, setSearchInput] = useState("");
	const [selectedBanner, setSelectedBanner] = useState(null);
	const token = JSON.parse(localStorage.getItem("login"));

	const Apiurl = "http://3.72.244.24:3000/";

	const GetUserdata = async (id) => {
		console.log(id);
		setloading(true);
		try {
			const res = await axios.get("v1/banner/listBanners", {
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
				"v1/banner/deleteBanner",
				{
					bannerId: id._id,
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

	const handleDelete = (banner) => {
		setSelectedBanner(banner);
		setShow(true);
	};

	const confirmDelete = () => {
		if (selectedBanner) {
			DeleteApi(selectedBanner);
		}
	};

	const closeModal = () => {
		setShow(false);
		setSelectedBanner(null);
	};

	const handleEdit = async (item) => {
		navigate("/Banner/EditBanner", {
			state: {
				item,
			},
		});
	};

	const handleView = async (item) => {
		navigate("/Banner/ViewBannerDetails", {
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

	const filteredBanners = (getuser || []).filter((banner) => {
		const matchesSearch =
			(banner.titleEn || "")
				.toLowerCase()
				.includes(searchInput.toLowerCase()) ||
			(banner.titleRo || "")
				.toLowerCase()
				.includes(searchInput.toLowerCase()) ||
			(banner.descriptionEn || "")
				.toLowerCase()
				.includes(searchInput.toLowerCase()) ||
			(banner.descriptionRo || "")
				.toLowerCase()
				.includes(searchInput.toLowerCase());
		return matchesSearch;
	});

	const formatDate = (dateString) => {
		return moment(dateString).format("DD/MM/YYYY");
	};

	const truncateText = (text, maxLength = 50) => {
		if (!text) return "";
		if (text.length <= maxLength) return text;
		return text.substring(0, maxLength) + "...";
	};

	return (
		<div className="banner-container">
			{/* Header Section */}
			<div className="banner-header">
				<div className="header-content">
					<div className="breadcrumb-section">
						<div className="page-title-section">
							<h1 className="page-title">BANNER MANAGEMENT</h1>
							<div className="title-underline"></div>
							{/* <p className="page-subtitle">
								Manage home page banners and promotional content
							</p> */}
						</div>
						<div className="breadcrumb-nav">
							<a href="/DashBoard" className="breadcrumb-link">
								<Home size={20} />
							</a>
							<ChevronRight size={16} className="breadcrumb-separator" />
							<span className="breadcrumb-current">BANNER</span>
						</div>
					</div>

					<div className="header-actions">
						<div className="search-container">
							<Search size={20} className="search-icon" />
							<input
								type="search"
								placeholder="Search banners..."
								value={searchInput}
								onChange={(e) => setSearchInput(e.target.value)}
								className="search-input"
							/>
						</div>
						<button
							className="add-button"
							onClick={() => navigate("/Banner/AddBanner")}>
							<Plus size={20} />
							Add Banner
						</button>
					</div>
				</div>
			</div>

			{/* Stats Summary */}
			<div className="stats-summary">
				<div className="stat-item">
					<div className="stat-icon stat-icon-total-banner">
						<Layout size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{getuser.length}</span>
						<span className="stat-label">Total Banners</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-active-banner">
						<Monitor size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">{filteredBanners.length}</span>
						<span className="stat-label">Filtered Results</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-inactive-banner">
						<Languages size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">2</span>
						<span className="stat-label">Languages</span>
					</div>
				</div>
			</div>

			{/* Banner Grid */}
			<div className="table-container">
				{loading ? (
					<div className="loading-container">
						<Loader2 size={48} className="loading-spinner" />
						<p className="loading-text">Loading banners...</p>
					</div>
				) : filteredBanners.length === 0 ? (
					<div className="no-data-container">
						<Layout size={64} className="no-data-icon" />
						<h3 className="no-data-title">No banners found</h3>
						<p className="no-data-text">Try adjusting your search criteria</p>
					</div>
				) : (
					<div className="banner-grid">
						{filteredBanners.map((item, index) => (
							<div key={item._id} className="banner-card">
								<div className="banner-card-header">
									<div className="banner-number-badge">
										<span>{index + 1}</span>
									</div>
									<div className="banner-date">
										<Calendar size={14} />
										<span>{formatDate(item.created_at)}</span>
									</div>
								</div>

								<div className="banner-image-container">
									{item.image ? (
										<img
											src={`${Apiurl}${item.image}`}
											alt="Banner"
											className="banner-card-image"
										/>
									) : (
										<div className="banner-placeholder-image">
											<ImageIcon size={32} />
											<span>No Image</span>
										</div>
									)}
									<div className="banner-overlay">
										<div className="banner-overlay-content">
											<Monitor size={20} />
											<span>Home Page Banner</span>
										</div>
									</div>
								</div>

								<div className="banner-content">
									<div className="banner-titles">
										<div className="banner-title-section">
											<div className="language-indicator english">
												<Globe size={12} />
												<span>EN</span>
											</div>
											<h3 className="banner-title" title={item.titleEn}>
												{truncateText(item.titleEn, 45)}
											</h3>
										</div>

										<div className="banner-title-section">
											<div className="language-indicator romanian">
												<Languages size={12} />
												<span>RO</span>
											</div>
											<h3 className="banner-title" title={item.titleRo}>
												{truncateText(item.titleRo, 45)}
											</h3>
										</div>
									</div>

									<div className="banner-descriptions">
										<div className="banner-description-section">
											<div className="description-label">
												<FileText size={12} />
												<span>English Description</span>
											</div>
											<p
												className="banner-description"
												title={item.descriptionEn}>
												{truncateText(item.descriptionEn, 80)}
											</p>
										</div>

										<div className="banner-description-section">
											<div className="description-label">
												<FileText size={12} />
												<span>Romanian Description</span>
											</div>
											<p
												className="banner-description"
												title={item.descriptionRo}>
												{truncateText(item.descriptionRo, 80)}
											</p>
										</div>
									</div>
								</div>

								<div className="banner-card-actions">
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
										title="Edit Banner">
										<Edit size={16} />
										<span>Edit</span>
									</button>
									<button
										className="action-btn delete-btn"
										onClick={() => handleDelete(item)}
										disabled={loading}
										title="Delete Banner">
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
					<span>Showing {filteredBanners.length} banners</span>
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
							<h3 className="modal-title">Delete Banner</h3>
							<button className="modal-close" onClick={closeModal}>
								<X size={20} />
							</button>
						</div>
						<div className="modal-body">
							<div className="delete-icon-container">
								<Trash2 size={48} className="delete-icon" />
							</div>
							<p>
								Are you sure you want to delete the banner{" "}
								<strong>"{selectedBanner?.titleEn}"</strong>?
							</p>
							<p className="warning-text">
								This action cannot be undone and will remove the banner from
								your home page.
							</p>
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

export default Banner;
