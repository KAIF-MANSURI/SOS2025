import React, { useState } from "react";
import {
	Users,
	UserCheck,
	Calendar,
	Video,
	Clock,
	Activity,
	Heart,
	Stethoscope,
	TrendingUp,
	BarChart3,
	Phone,
	MessageSquare,
	AlertCircle,
	CheckCircle,
} from "lucide-react";
import "./Dashboard.css";

const Dashboard = () => {
	const [selectedChart, setSelectedChart] = useState("appointments");

	const statsData = [
		{
			id: 1,
			title: "Total Doctors",
			count: 45,
			icon: <UserCheck size={32} />,
			trend: "+3 this week",
			bgGradient: "from-blue-500 to-blue-600",
			iconBg: "bg-blue-500",
			subtitle: "Active specialists",
		},
		{
			id: 2,
			title: "Total Patients",
			count: 1247,
			icon: <Users size={32} />,
			trend: "+127 this month",
			bgGradient: "from-emerald-500 to-emerald-600",
			iconBg: "bg-emerald-500",
			subtitle: "Registered patients",
		},
		{
			id: 3,
			title: "Virtual Appointments",
			count: 89,
			icon: <Video size={32} />,
			trend: "+15 today",
			bgGradient: "from-purple-500 to-purple-600",
			iconBg: "bg-purple-500",
			subtitle: "Online consultations",
		},
		{
			id: 4,
			title: "Online Appointments",
			count: 156,
			icon: <Calendar size={32} />,
			trend: "+23 today",
			bgGradient: "from-amber-500 to-amber-600",
			iconBg: "bg-amber-500",
			subtitle: "Scheduled visits",
		},
		{
			id: 5,
			title: "Emergency Cases",
			count: 12,
			icon: <AlertCircle size={32} />,
			trend: "3 critical",
			bgGradient: "from-red-500 to-red-600",
			iconBg: "bg-red-500",
			subtitle: "Urgent attention",
		},
		{
			id: 6,
			title: "Lab Reports",
			count: 234,
			icon: <Activity size={32} />,
			trend: "+45 pending",
			bgGradient: "from-teal-500 to-teal-600",
			iconBg: "bg-teal-500",
			subtitle: "Test results",
		},
	];

	const appointmentData = [
		{ label: "Virtual Consultations", value: 35, color: "#8B5CF6" },
		{ label: "In-Person Visits", value: 40, color: "#3B82F6" },
		{ label: "Emergency Cases", value: 15, color: "#EF4444" },
		{ label: "Follow-ups", value: 10, color: "#10B981" },
	];

	const monthlyData = [
		{ month: "Jan", virtual: 65, online: 78, emergency: 12 },
		{ month: "Feb", virtual: 78, online: 85, emergency: 8 },
		{ month: "Mar", virtual: 92, online: 76, emergency: 15 },
		{ month: "Apr", virtual: 85, online: 92, emergency: 10 },
		{ month: "May", virtual: 98, online: 88, emergency: 7 },
		{ month: "Jun", virtual: 105, online: 95, emergency: 12 },
	];

	const departmentData = [
		{ department: "Cardiology", inPatient: 45, outPatient: 65, emergency: 8 },
		{ department: "Neurology", inPatient: 32, outPatient: 48, emergency: 5 },
		{ department: "Orthopedics", inPatient: 58, outPatient: 72, emergency: 12 },
		{ department: "Pediatrics", inPatient: 28, outPatient: 55, emergency: 3 },
		{ department: "Dermatology", inPatient: 15, outPatient: 68, emergency: 2 },
		{ department: "Oncology", inPatient: 42, outPatient: 38, emergency: 6 },
	];

	return (
		<div className="dashboard-container">
			<div className="dashboard-header">
				<div className="header-content">
					<h1 className="dashboard-title">Medical Dashboard</h1>
					<p className="dashboard-subtitle">
						Real-time healthcare analytics and insights
					</p>
				</div>
			</div>

			{/* Stats Cards */}
			<div className="stats-grid">
				{statsData.map((stat) => (
					<div key={stat.id} className="stat-card">
						<div className="stat-card-content">
							<div className="stat-header">
								<div className={`das-stat-icon ${stat.iconBg}`}>
									{stat.icon}
								</div>
								<div className="stat-trend">
									<TrendingUp size={14} />
									<span>{stat.trend}</span>
								</div>
							</div>
							<div className="stat-body">
								<h3 className="stat-count">{stat.count}</h3>
								<p className="stat-title">{stat.title}</p>
								<p className="stat-subtitle">{stat.subtitle}</p>
							</div>
						</div>
						<div
							className={`stat-card-gradient bg-gradient-to-br ${stat.bgGradient}`}></div>
					</div>
				))}
			</div>

			{/* Charts Section */}
			<div className="charts-section">
				<div className="chart-container">
					<div className="chart-header">
						<h3 className="chart-title">Healthcare Analytics</h3>
						<div className="chart-tabs">
							<button
								className={`chart-tab ${
									selectedChart === "appointments" ? "active" : ""
								}`}
								onClick={() => setSelectedChart("appointments")}>
								<Calendar size={16} />
								Appointments
							</button>
							<button
								className={`chart-tab ${
									selectedChart === "departments" ? "active" : ""
								}`}
								onClick={() => setSelectedChart("departments")}>
								<Stethoscope size={16} />
								Departments
							</button>
							<button
								className={`chart-tab ${
									selectedChart === "monthly" ? "active" : ""
								}`}
								onClick={() => setSelectedChart("monthly")}>
								<TrendingUp size={16} />
								Monthly Trends
							</button>
						</div>
					</div>

					<div className="chart-content">
						{selectedChart === "appointments" ? (
							<div className="pie-chart-container">
								<div className="pie-chart">
									<div className="pie-center">
										<span className="pie-total">100%</span>
										<span className="pie-label">Total</span>
									</div>
								</div>
								<div className="pie-legend">
									{appointmentData.map((item) => (
										<div key={item.label} className="legend-item">
											<div
												className="legend-color"
												style={{ backgroundColor: item.color }}></div>
											<span className="legend-label">{item.label}</span>
											<span className="legend-value">{item.value}%</span>
										</div>
									))}
								</div>
							</div>
						) : selectedChart === "departments" ? (
							<div className="line-chart-container">
								<div className="line-chart">
									<div className="chart-legend-horizontal">
										<div className="legend-item-horizontal">
											<div
												className="legend-color"
												style={{ backgroundColor: "#3B82F6" }}></div>
											<span>In-Patient</span>
										</div>
										<div className="legend-item-horizontal">
											<div
												className="legend-color"
												style={{ backgroundColor: "#10B981" }}></div>
											<span>Out-Patient</span>
										</div>
										<div className="legend-item-horizontal">
											<div
												className="legend-color"
												style={{ backgroundColor: "#EF4444" }}></div>
											<span>Emergency</span>
										</div>
									</div>
									<div className="line-chart-grid">
										{departmentData.map((item, index) => (
											<div key={item.department} className="line-chart-column">
												<div className="line-chart-bars">
													<div
														className="line-bar department-inpatient"
														style={{
															height: `${(item.inPatient / 80) * 100}%`,
														}}
														title={`In-Patient: ${item.inPatient}`}></div>
													<div
														className="line-bar department-outpatient"
														style={{
															height: `${(item.outPatient / 80) * 100}%`,
														}}
														title={`Out-Patient: ${item.outPatient}`}></div>
													<div
														className="line-bar department-emergency"
														style={{
															height: `${(item.emergency / 80) * 100}%`,
														}}
														title={`Emergency: ${item.emergency}`}></div>
												</div>
												<div className="line-chart-label">
													{item.department}
												</div>
											</div>
										))}
									</div>
								</div>
							</div>
						) : (
							<div className="line-chart-container">
								<div className="line-chart">
									<div className="chart-legend-horizontal">
										<div className="legend-item-horizontal">
											<div
												className="legend-color"
												style={{ backgroundColor: "#8B5CF6" }}></div>
											<span>Virtual</span>
										</div>
										<div className="legend-item-horizontal">
											<div
												className="legend-color"
												style={{ backgroundColor: "#3B82F6" }}></div>
											<span>Online</span>
										</div>
										<div className="legend-item-horizontal">
											<div
												className="legend-color"
												style={{ backgroundColor: "#EF4444" }}></div>
											<span>Emergency</span>
										</div>
									</div>
									<div className="line-chart-grid">
										{monthlyData.map((item, index) => (
											<div key={item.month} className="line-chart-column">
												<div className="line-chart-bars">
													<div
														className="line-bar virtual"
														style={{ height: `${(item.virtual / 120) * 100}%` }}
														title={`Virtual: ${item.virtual}`}></div>
													<div
														className="line-bar online"
														style={{ height: `${(item.online / 120) * 100}%` }}
														title={`Online: ${item.online}`}></div>
													<div
														className="line-bar emergency"
														style={{
															height: `${(item.emergency / 120) * 100}%`,
														}}
														title={`Emergency: ${item.emergency}`}></div>
												</div>
												<div className="line-chart-label">{item.month}</div>
											</div>
										))}
									</div>
								</div>
							</div>
						)}
					</div>
				</div>

				{/* Quick Stats */}
				<div className="quick-stats">
					<h3 className="quick-stats-title">Live Hospital Status</h3>
					<div className="quick-stats-list">
						<div className="quick-stat-item">
							<div className="quick-stat-icon quick-stat-icon-blue">
								<Phone size={20} />
							</div>
							<div className="quick-stat-content">
								<span className="quick-stat-label">Active Calls</span>
								<span className="quick-stat-value">23</span>
							</div>
						</div>
						<div className="quick-stat-item">
							<div className="quick-stat-icon quick-stat-icon-green">
								<CheckCircle size={20} />
							</div>
							<div className="quick-stat-content">
								<span className="quick-stat-label">Completed Today</span>
								<span className="quick-stat-value">187</span>
							</div>
						</div>
						<div className="quick-stat-item">
							<div className="quick-stat-icon quick-stat-icon-amber">
								<MessageSquare size={20} />
							</div>
							<div className="quick-stat-content">
								<span className="quick-stat-label">Messages</span>
								<span className="quick-stat-value">45</span>
							</div>
						</div>
						<div className="quick-stat-item">
							<div className="quick-stat-icon quick-stat-icon-red">
								<AlertCircle size={20} />
							</div>
							<div className="quick-stat-content">
								<span className="quick-stat-label">Urgent Cases</span>
								<span className="quick-stat-value">3</span>
							</div>
						</div>
						<div className="quick-stat-item">
							<div className="quick-stat-icon quick-stat-icon-purple">
								<Video size={20} />
							</div>
							<div className="quick-stat-content">
								<span className="quick-stat-label">Live Sessions</span>
								<span className="quick-stat-value">12</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
