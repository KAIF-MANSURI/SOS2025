import React, { useState, useEffect } from "react";
import "./Notifications.css";
import axios from "../Common/Api/index";
import { useNavigate } from "react-router-dom";
import {
	ArrowLeft,
	Home,
	ChevronRight,
	Bell,
	BellRing,
	Check,
	CheckCheck,
	Trash2,
	Filter,
	Search,
	Calendar,
	Clock,
	User,
	Settings,
	AlertCircle,
	Info,
	CheckCircle,
	XCircle,
	Loader2,
	ChevronLeft,
	MoreHorizontal,
	Star,
	Archive,
	RefreshCw,
	Download,
	Zap,
	Mail,
	MailOpen,
} from "lucide-react";

const Notifications = () => {
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const [notifications, setNotifications] = useState([]);
	const [filteredNotifications, setFilteredNotifications] = useState([]);
	const [searchTerm, setSearchTerm] = useState("");
	const [filterType, setFilterType] = useState("all");
	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage] = useState(10);
	const [selectedNotifications, setSelectedNotifications] = useState([]);
	const [showFilters, setShowFilters] = useState(false);
	const token = JSON.parse(localStorage.getItem("login"));

	// Mock notifications data - replace with actual API call
	const mockNotifications = [
		{
			id: 1,
			title: "New User Registration",
			message: "A new user has registered to the system",
			type: "info",
			isRead: false,
			createdAt: "2024-01-15T10:30:00Z",
			sender: "System",
			category: "user",
			priority: "medium",
		},
		{
			id: 2,
			title: "System Update Completed",
			message: "The system has been successfully updated to version 2.1.0",
			type: "success",
			isRead: true,
			createdAt: "2024-01-15T09:15:00Z",
			sender: "Admin",
			category: "system",
			priority: "high",
		},
		{
			id: 3,
			title: "Security Alert",
			message: "Multiple failed login attempts detected",
			type: "warning",
			isRead: false,
			createdAt: "2024-01-15T08:45:00Z",
			sender: "Security",
			category: "security",
			priority: "high",
		},
		{
			id: 4,
			title: "Backup Failed",
			message: "Daily backup process failed. Please check system logs.",
			type: "error",
			isRead: false,
			createdAt: "2024-01-14T23:30:00Z",
			sender: "System",
			category: "system",
			priority: "urgent",
		},
		{
			id: 5,
			title: "New Medical News Published",
			message: "A new medical news article has been published",
			type: "info",
			isRead: true,
			createdAt: "2024-01-14T16:20:00Z",
			sender: "Content Team",
			category: "content",
			priority: "low",
		},
		{
			id: 6,
			title: "Banner Updated",
			message: "Medical banner has been updated successfully",
			type: "success",
			isRead: false,
			createdAt: "2024-01-14T14:10:00Z",
			sender: "Marketing",
			category: "content",
			priority: "medium",
		},
		{
			id: 7,
			title: "User Profile Updated",
			message: "User profile information has been modified",
			type: "info",
			isRead: true,
			createdAt: "2024-01-14T12:05:00Z",
			sender: "User Management",
			category: "user",
			priority: "low",
		},
		{
			id: 8,
			title: "Storage Warning",
			message: "System storage is 85% full. Consider cleaning up old files.",
			type: "warning",
			isRead: false,
			createdAt: "2024-01-14T10:30:00Z",
			sender: "System",
			category: "system",
			priority: "medium",
		},
		{
			id: 9,
			title: "Password Changed",
			message: "Your password has been successfully changed",
			type: "success",
			isRead: true,
			createdAt: "2024-01-13T18:45:00Z",
			sender: "Security",
			category: "security",
			priority: "medium",
		},
		{
			id: 10,
			title: "Maintenance Scheduled",
			message: "System maintenance is scheduled for tomorrow at 2:00 AM",
			type: "info",
			isRead: false,
			createdAt: "2024-01-13T15:20:00Z",
			sender: "Admin",
			category: "system",
			priority: "high",
		},
		// Add more mock data for pagination testing
		...Array.from({ length: 25 }, (_, i) => ({
			id: i + 11,
			title: `Notification ${i + 11}`,
			message: `This is a sample notification message ${i + 11}`,
			type: ["info", "success", "warning", "error"][i % 4],
			isRead: Math.random() > 0.5,
			createdAt: new Date(
				Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
			).toISOString(),
			sender: ["System", "Admin", "User Management", "Security"][i % 4],
			category: ["system", "user", "content", "security"][i % 4],
			priority: ["low", "medium", "high", "urgent"][i % 4],
		})),
	];

	useEffect(() => {
		// Initialize with mock data - replace with actual API call
		setNotifications(mockNotifications);
		setFilteredNotifications(mockNotifications);
	}, []);

	// Filter and search functionality
	useEffect(() => {
		let filtered = notifications;

		// Apply search filter
		if (searchTerm) {
			filtered = filtered.filter(
				(notification) =>
					notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
					notification.message
						.toLowerCase()
						.includes(searchTerm.toLowerCase()) ||
					notification.sender.toLowerCase().includes(searchTerm.toLowerCase())
			);
		}

		// Apply type filter
		if (filterType !== "all") {
			if (filterType === "unread") {
				filtered = filtered.filter((notification) => !notification.isRead);
			} else if (filterType === "read") {
				filtered = filtered.filter((notification) => notification.isRead);
			} else {
				filtered = filtered.filter(
					(notification) => notification.type === filterType
				);
			}
		}

		setFilteredNotifications(filtered);
		setCurrentPage(1); // Reset to first page when filtering
	}, [searchTerm, filterType, notifications]);

	// Pagination logic
	const indexOfLastItem = currentPage * itemsPerPage;
	const indexOfFirstItem = indexOfLastItem - itemsPerPage;
	const currentNotifications = filteredNotifications.slice(
		indexOfFirstItem,
		indexOfLastItem
	);
	const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage);

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		const now = new Date();
		const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

		if (diffInHours < 1) {
			const diffInMinutes = Math.floor((now - date) / (1000 * 60));
			return `${diffInMinutes} min ago`;
		} else if (diffInHours < 24) {
			return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
		} else {
			const diffInDays = Math.floor(diffInHours / 24);
			return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
		}
	};

	const getNotificationIcon = (type) => {
		switch (type) {
			case "success":
				return <CheckCircle size={20} />;
			case "warning":
				return <AlertCircle size={20} />;
			case "error":
				return <XCircle size={20} />;
			default:
				return <Info size={20} />;
		}
	};

	const getNotificationTypeClass = (type) => {
		switch (type) {
			case "success":
				return "notification-success";
			case "warning":
				return "notification-warning";
			case "error":
				return "notification-error";
			default:
				return "notification-info";
		}
	};

	const handleMarkAsRead = (id) => {
		setNotifications((prev) =>
			prev.map((notification) =>
				notification.id === id
					? { ...notification, isRead: true }
					: notification
			)
		);
	};

	const handleMarkAsUnread = (id) => {
		setNotifications((prev) =>
			prev.map((notification) =>
				notification.id === id
					? { ...notification, isRead: false }
					: notification
			)
		);
	};

	const handleSelectNotification = (id) => {
		setSelectedNotifications((prev) =>
			prev.includes(id)
				? prev.filter((notificationId) => notificationId !== id)
				: [...prev, id]
		);
	};

	const handleSelectAll = () => {
		if (selectedNotifications.length === currentNotifications.length) {
			setSelectedNotifications([]);
		} else {
			setSelectedNotifications(currentNotifications.map((n) => n.id));
		}
	};

	const handleBulkMarkAsRead = () => {
		setNotifications((prev) =>
			prev.map((notification) =>
				selectedNotifications.includes(notification.id)
					? { ...notification, isRead: true }
					: notification
			)
		);
		setSelectedNotifications([]);
	};

	const handleBulkDelete = () => {
		setNotifications((prev) =>
			prev.filter(
				(notification) => !selectedNotifications.includes(notification.id)
			)
		);
		setSelectedNotifications([]);
	};

	const handleRefresh = () => {
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
		}, 1000);
	};

	const unreadCount = notifications.filter((n) => !n.isRead).length;

	const renderPagination = () => {
		const pages = [];
		const maxVisiblePages = 5;
		let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
		let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

		if (endPage - startPage + 1 < maxVisiblePages) {
			startPage = Math.max(1, endPage - maxVisiblePages + 1);
		}

		// Previous button
		pages.push(
			<button
				key="prev"
				className={`pagination-btn ${currentPage === 1 ? "disabled" : ""}`}
				onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
				disabled={currentPage === 1}>
				<ChevronLeft size={16} />
				Previous
			</button>
		);

		// First page
		if (startPage > 1) {
			pages.push(
				<button
					key={1}
					className={`page-number ${currentPage === 1 ? "active" : ""}`}
					onClick={() => setCurrentPage(1)}>
					1
				</button>
			);
			if (startPage > 2) {
				pages.push(
					<span key="ellipsis1" className="pagination-dots">
						...
					</span>
				);
			}
		}

		// Visible pages
		for (let i = startPage; i <= endPage; i++) {
			pages.push(
				<button
					key={i}
					className={`page-number ${currentPage === i ? "active" : ""}`}
					onClick={() => setCurrentPage(i)}>
					{i}
				</button>
			);
		}

		// Last page
		if (endPage < totalPages) {
			if (endPage < totalPages - 1) {
				pages.push(
					<span key="ellipsis2" className="pagination-dots">
						...
					</span>
				);
			}
			pages.push(
				<button
					key={totalPages}
					className={`page-number ${
						currentPage === totalPages ? "active" : ""
					}`}
					onClick={() => setCurrentPage(totalPages)}>
					{totalPages}
				</button>
			);
		}

		// Next button
		pages.push(
			<button
				key="next"
				className={`pagination-btn ${
					currentPage === totalPages ? "disabled" : ""
				}`}
				onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
				disabled={currentPage === totalPages}>
				Next
				<ChevronRight size={16} />
			</button>
		);

		return pages;
	};

	return (
		<div className="notification-list-container">
			{/* Header */}
			<div className="notification-header">
				<div className="header-top">
					<div className="header-title-section">
						<button
							className="back-button"
							onClick={() => navigate(-1)}
							type="button">
							<ArrowLeft size={20} />
						</button>
						<h1 className="page-title">Notifications</h1>
						{unreadCount > 0 && (
							<span className="unread-badge">{unreadCount} new</span>
						)}
					</div>
				</div>

				<div className="notification-controls">
					<div className="search-container">
						<Search className="search-icon" />
						<input
							type="text"
							placeholder="Search notifications..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="search-input"
						/>
					</div>

					<div className="filter-container">
						<Filter className="filter-icon" />
						<select
							value={filterType}
							onChange={(e) => setFilterType(e.target.value)}
							className="filter-select">
							<option value="all">All Types</option>
							<option value="unread">Unread Only</option>
							<option value="read">Read Only</option>
							<option value="info">Information</option>
							<option value="success">Success</option>
							<option value="warning">Warning</option>
							<option value="error">Error</option>
						</select>
					</div>

					<button className="refresh-btn" onClick={handleRefresh}>
						<RefreshCw size={16} className={loading ? "spinning" : ""} />
						Refresh
					</button>
				</div>
			</div>

			{/* Main Content */}
			<div className="notification-content">
				{filteredNotifications.length === 0 ? (
					<div className="empty-state">
						<Bell className="empty-icon" />
						<h3>No notifications found</h3>
						<p>
							{searchTerm || filterType !== "all"
								? "Try adjusting your search or filter criteria"
								: "You're all caught up! No new notifications at the moment."}
						</p>
					</div>
				) : (
					<>
						{/* List Header */}
						<div className="list-header">
							<div className="header-left-section">
								<input
									type="checkbox"
									checked={
										selectedNotifications.length ===
											currentNotifications.length &&
										currentNotifications.length > 0
									}
									onChange={handleSelectAll}
									className="notification-checkbox"
								/>
								<span className="header-info">
									Showing {indexOfFirstItem + 1}-
									{Math.min(indexOfLastItem, filteredNotifications.length)} of{" "}
									{filteredNotifications.length} notifications
								</span>
							</div>
							{selectedNotifications.length > 0 && (
								<div className="bulk-actions">
									<button
										className="bulk-action-btn primary"
										onClick={handleBulkMarkAsRead}>
										<CheckCheck size={16} />
										<span>Mark as Read</span>
									</button>
									<button
										className="bulk-action-btn delete"
										onClick={handleBulkDelete}>
										<Trash2 size={16} />
										<span>Delete</span>
									</button>
								</div>
							)}
						</div>

						{/* Notifications List */}
						<div className="notification-list">
							{currentNotifications.map((notification) => (
								<div
									key={notification.id}
									className={`notification-card ${
										!notification.isRead ? "unread" : ""
									} ${
										selectedNotifications.includes(notification.id)
											? "selected"
											: ""
									}`}>
									<div className="notification-checkbox-container">
										<input
											type="checkbox"
											checked={selectedNotifications.includes(notification.id)}
											onChange={() => handleSelectNotification(notification.id)}
											className="notification-checkbox"
										/>
									</div>

									<div className="notification-avatar">
										<div
											className={`notification-icon ${getNotificationTypeClass(
												notification.type
											)}`}>
											{getNotificationIcon(notification.type)}
										</div>
									</div>

									<div className="notification-content-area">
										<div className="notification-header-row">
											<span className="sender-name">{notification.sender}</span>
											<div className="notification-meta">
												<span className="notification-type-label">
													{notification.category}
												</span>
												<span className="notification-time">
													<Clock className="time-icon" />
													{formatDate(notification.createdAt)}
												</span>
											</div>
										</div>

										<h4 className="notification-title">{notification.title}</h4>
										<p className="notification-message">
											{notification.message}
										</p>
									</div>

									<div className="notification-actions">
										{!notification.isRead ? (
											<button
												className="mark-read-btn"
												onClick={() => handleMarkAsRead(notification.id)}>
												<Check size={16} />
												Mark as Read
											</button>
										) : null}
									</div>

									{/* Unread Indicator */}
									{!notification.isRead && (
										<div className="unread-indicator"></div>
									)}
								</div>
							))}
						</div>

						{/* Pagination */}
						{totalPages > 1 && (
							<div className="pagination-container">
								<div className="pagination-info">
									<span>
										Page {currentPage} of {totalPages}
									</span>
								</div>
								<div className="pagination-controls">{renderPagination()}</div>
							</div>
						)}
					</>
				)}
			</div>

			{/* Loading Overlay */}
			{loading && (
				<div className="loading-overlay">
					<div className="loading-content">
						<Loader2 size={48} className="loading-spinner" />
						<h3>Refreshing Notifications</h3>
						<p>Please wait while we fetch your latest notifications...</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default Notifications;
