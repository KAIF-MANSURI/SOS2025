import React, { useState, useEffect } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import {
	Home,
	ChevronRight,
	Globe,
	Languages,
	Save,
	FileText,
	Shield,
	Loader2,
	CheckCircle,
	AlertCircle,
} from "lucide-react";
import "./PrivacyPolicy.css";
import { toast } from "react-toastify";
import axios from "../Common/Api/index";

const PrivacyPolicy = () => {
	const [loading, setLoading] = useState(false);
	const [initialLoading, setInitialLoading] = useState(true);
	const [englishData, setEnglishData] = useState({ textEn: "" });
	const [romanianData, setRomanianData] = useState({ textRo: "" });
	const [hasChanges, setHasChanges] = useState(false);
	const token = JSON.parse(localStorage.getItem("login"));

	const GetEnglishData = async () => {
		try {
			const res = await axios.get("v1/cms/privacyPolicy/En", {
				headers: {
					Authorization: `${token.data.data.token}`,
					"Content-Type": "application/json",
				},
			});
			console.log("English data:", res);
			setEnglishData(res.data.data || { textEn: "" });
		} catch (error) {
			console.log("Error fetching English data:", error);
			setEnglishData({ textEn: "" });
		}
	};

	const GetRomanianData = async () => {
		try {
			const res = await axios.get("v1/cms/privacyPolicy/Ro", {
				headers: {
					Authorization: `${token.data.data.token}`,
					"Content-Type": "application/json",
				},
			});
			console.log("Romanian data:", res);
			setRomanianData(res.data.data || { textRo: "" });
		} catch (error) {
			console.log("Error fetching Romanian data:", error);
			setRomanianData({ textRo: "" });
		}
	};

	const loadData = async () => {
		setInitialLoading(true);
		try {
			await Promise.all([GetEnglishData(), GetRomanianData()]);
		} catch (error) {
			console.log("Error loading data:", error);
		} finally {
			setInitialLoading(false);
		}
	};

	useEffect(() => {
		loadData();
	}, []);

	const onSubmit = async () => {
		if (!hasChanges) {
			toast.info("No changes to save", {
				position: "top-right",
			});
			return;
		}

		setLoading(true);
		try {
			const res = await axios.post(
				"v1/cms/privacyPolicy",
				{
					textEn: englishData.textEn,
					textRo: romanianData.textRo,
				},
				{
					headers: {
						"Content-Type": "application/json",
						Authorization: `${token.data.data.token}`,
					},
				}
			);
			console.log("Update response:", res);
			if (res.data.status === 0) {
				toast.error(res.data.message, {
					position: "top-right",
				});
			} else if (res.data.status === 1) {
				toast.success(res.data.message, {
					position: "top-right",
				});
				setHasChanges(false);
				await loadData();
			}
		} catch (error) {
			console.log("Update error:", error);
			toast.error("Failed to update privacy policy", {
				position: "top-right",
			});
		} finally {
			setLoading(false);
		}
	};

	const handleEnglishEditorChange = (event, editor) => {
		const data = editor.getData();
		setEnglishData((prevData) => ({
			...prevData,
			textEn: data,
		}));
		setHasChanges(true);
	};

	const handleRomanianEditorChange = (event, editor) => {
		const data = editor.getData();
		setRomanianData((prevData) => ({
			...prevData,
			textRo: data,
		}));
		setHasChanges(true);
	};

	if (initialLoading) {
		return (
			<div className="privacy-policy-container">
				<div className="loading-container">
					<Loader2 size={48} className="loading-spinner" />
					<p className="loading-text">Loading Privacy Policy...</p>
				</div>
			</div>
		);
	}

	return (
		<div className="privacy-policy-container">
			{/* Header Section */}
			<div className="privacy-policy-header">
				<div className="header-content">
					<div className="breadcrumb-section">
						<div className="page-title-section">
							<h1 className="page-title">PRIVACY POLICY</h1>
							<div className="title-underline"></div>
						</div>
						<div className="breadcrumb-nav">
							<a href="/DashBoard" className="breadcrumb-link">
								<Home size={20} />
							</a>
							<ChevronRight size={16} className="breadcrumb-separator" />
							<span className="breadcrumb-current">PRIVACY POLICY</span>
						</div>
					</div>

					<div className="header-actions">
						<div className="status-indicator-privacy">
							{hasChanges ? (
								<div className="status-badge unsaved">
									<AlertCircle size={16} />
									<span>Unsaved Changes</span>
								</div>
							) : (
								<div className="status-badge saved">
									<CheckCircle size={16} />
									<span>All Changes Saved</span>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>

			{/* Stats Summary */}
			<div className="stats-summary">
				<div className="stat-item">
					<div className="stat-icon stat-icon-total-privacy">
						<Shield size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">2</span>
						<span className="stat-label">Languages</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-active-privacy">
						<FileText size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">
							{englishData.textEn ? englishData.textEn.length : 0}
						</span>
						<span className="stat-label">English Characters</span>
					</div>
				</div>
				<div className="stat-item">
					<div className="stat-icon stat-icon-inactive-privacy">
						<FileText size={24} />
					</div>
					<div className="stat-content">
						<span className="stat-number">
							{romanianData.textRo ? romanianData.textRo.length : 0}
						</span>
						<span className="stat-label">Romanian Characters</span>
					</div>
				</div>
			</div>

			{/* Editor Section */}
			<div className="editor-container">
				{/* English Editor */}
				<div className="editor-card">
					<div className="editor-header">
						<div className="language-indicator english">
							<Globe size={16} />
							<span>English Version</span>
						</div>
						<div className="editor-info">
							<FileText size={14} />
							<span>
								{englishData.textEn ? englishData.textEn.length : 0} characters
							</span>
						</div>
					</div>
					<div className="editor-wrapper">
						<CKEditor
							editor={ClassicEditor}
							data={englishData.textEn || ""}
							onReady={(editor) => {
								console.log("English Editor is ready to use!", editor);
							}}
							onChange={handleEnglishEditorChange}
							onBlur={(event, editor) => {
								console.log("English Editor Blur.", editor);
							}}
							onFocus={(event, editor) => {
								console.log("English Editor Focus.", editor);
							}}
							config={{
								placeholder: "Enter privacy policy content in English...",
								toolbar: [
									"heading",
									"|",
									"bold",
									"italic",
									"link",
									"bulletedList",
									"numberedList",
									"|",
									"outdent",
									"indent",
									"|",
									"blockQuote",
									"insertTable",
									"undo",
									"redo",
								],
							}}
						/>
					</div>
				</div>

				{/* Romanian Editor */}
				<div className="editor-card">
					<div className="editor-header">
						<div className="language-indicator romanian">
							<Languages size={16} />
							<span>Romanian Version</span>
						</div>
						<div className="editor-info">
							<FileText size={14} />
							<span>
								{romanianData.textRo ? romanianData.textRo.length : 0}{" "}
								characters
							</span>
						</div>
					</div>
					<div className="editor-wrapper">
						<CKEditor
							editor={ClassicEditor}
							data={romanianData.textRo || ""}
							onReady={(editor) => {
								console.log("Romanian Editor is ready to use!", editor);
							}}
							onChange={handleRomanianEditorChange}
							onBlur={(event, editor) => {
								console.log("Romanian Editor Blur.", editor);
							}}
							onFocus={(event, editor) => {
								console.log("Romanian Editor Focus.", editor);
							}}
							config={{
								placeholder: "Enter privacy policy content in Romanian...",
								toolbar: [
									"heading",
									"|",
									"bold",
									"italic",
									"link",
									"bulletedList",
									"numberedList",
									"|",
									"outdent",
									"indent",
									"|",
									"blockQuote",
									"insertTable",
									"undo",
									"redo",
								],
							}}
						/>
					</div>
				</div>
			</div>

			{/* Action Button */}
			<div className="action-container">
				<button
					type="button"
					className={`update-button ${hasChanges ? "has-changes" : ""}`}
					onClick={onSubmit}
					disabled={loading || !hasChanges}>
					{loading ? (
						<>
							<Loader2 size={20} className="loading-spinner" />
							<span>Updating...</span>
						</>
					) : (
						<>
							<Save size={20} />
							<span>Update Privacy Policy</span>
						</>
					)}
				</button>
			</div>

			{/* Loading Overlay */}
			{loading && (
				<div className="loading-overlay">
					<div className="loading-content">
						<Loader2 size={48} className="loading-spinner" />
						<p>Updating Privacy Policy...</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default PrivacyPolicy;
