import { Route, Router, Routes } from "react-router-dom";
import Login from "./Components/Login/Login";
import ForgotPassword from "./Components/ForgotPassword/ForgotPassword";
import Sidebar from "./Components/Sidebar/Sidebar";
import DashBoard from "./Components/DashBoard/DashBoard";
import Users from "./Components/Users/Users";
import Message from "./Components/Message/Message";
import Order from "./Components/Order/Order";
import Saved from "./Components/Saved/Saved";
import Setting from "./Components/Setting/Setting";
import { Helmet } from "react-helmet";
import Socialuser from "./SocialUser/Socialuser";
import PostDetail from "./Components/PostDetail/PostDetail";
import Profile from "./Components/Profile/Profile";
import Employee from "./Components/Users/Users";
import EditProfile from "./Components/EditProfile/EditProfile";
import ViewPostDetail from "./Components/ViewPostDetail/ViewPostDetail";
import GlobalContextProvider from "../GlobalContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Product from "./Components/Product/Product";
import Doctor from "./Components/Doctor/Doctor";
import Patient from "./Components/Patient/Patient";
import Speciality from "./Components/Speciality/Speciality";
import Relation from "./Components/Relation/Relation";
import PrivacyPolicy from "./Components/PrivacyPolicy/PrivacyPolicy";
import MedicalNews from "./Components/MedicalNews/MedicalNews";
import AddMedicalNews from "./Components/AddMedicalNews/AddMedicalNews";
import EditMedicalNews from "./Components/EditMedicalNews/EditMedicalNews";
import Banner from "./Components/Banner/Banner";
import AddBanner from "./Components/AddBanner/AddBanner";
import EditBanner from "./Components/EditBanner/EditBanner";
import ViewBannerDetails from "./Components/ViewBannerDetails/ViewBannerDetails";
import ViewMedicalDetails from "./Components/ViewMedicalDetails/ViewMedicalDetails";
import ChangePassword from "./Components/Change Password/ChangePassword";
import Notifications from "./Components/Notification/Notification";
import OTPVerification from "./Components/OTP/OTPVerification";
import CreateNewPassword from "./Components/Createnewpassword/CreateNewPassword";
import PatientDetails from "./Components/Patientdetails/PatientDetails";
import DoctorDetails from "./Components/DoctorDetails/DoctorDetails";

function App() {
	return (
		<>
			<ToastContainer />
			<GlobalContextProvider>
				<Routes>
					<Route
						path="/"
						element={
							<>
								<Helmet>
									<title>Login</title>
								</Helmet>
								<Login />
							</>
						}></Route>
					<Route
						path="/ForgotPassword"
						element={
							<>
								<Helmet>
									<title>ForgotPassword</title>
								</Helmet>
								<ForgotPassword />
							</>
						}></Route>
					<Route
						path="/OtpVerification"
						element={
							<>
								<Helmet>
									<title>OTP Verification</title>
								</Helmet>
								<OTPVerification />
							</>
						}></Route>
					<Route
						path="/CreateNewPassword"
						element={
							<>
								<Helmet>
									<title>Create New Password</title>
								</Helmet>
								<CreateNewPassword />
							</>
						}></Route>
					<Route
						path="/DashBoard"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<DashBoard />
								</div>
								<Helmet>
									<title>DashBoard</title>
									<DashBoard />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/ChangePassword"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<ChangePassword />
								</div>
								<Helmet>
									<title>Change Password</title>
									<ChangePassword />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Profile"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Profile />
								</div>
								<Helmet>
									<title>Profile</title>
									<Profile />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/EditProfile"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<EditProfile />
								</div>
								<Helmet>
									<title>EditProfile</title>
									<EditProfile />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Notification"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Notifications />
								</div>
								<Helmet>
									<title>Notification</title>
									<Notifications />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Users"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Users />
								</div>
								<Helmet>
									<title>Users</title>
									<Users />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Doctor"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Doctor />
								</div>
								<Helmet>
									<title>Doctor</title>
									<Doctor />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/DoctorDetails"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<DoctorDetails />
								</div>
								<Helmet>
									<title>Doctor Details</title>
									<DoctorDetails />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Patient"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Patient />
								</div>
								<Helmet>
									<title>Patient</title>
									<Patient />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/patientDetails"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<PatientDetails />
								</div>
								<Helmet>
									<title>Patient Detail</title>
									<PatientDetails />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Speciality"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Speciality />
								</div>
								<Helmet>
									<title>Speciality</title>
									<Speciality />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Relation"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Relation />
								</div>
								<Helmet>
									<title>Relation</title>
									<Relation />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Product"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Product />
								</div>
								<Helmet>
									<title>Product</title>
									<Product />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/PrivacyPolicy"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<PrivacyPolicy />
								</div>
								<Helmet>
									<title>PrivacyPolicy</title>
									<PrivacyPolicy />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/MedicalNews"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<MedicalNews />
								</div>
								<Helmet>
									<title>Medical News</title>
									<MedicalNews />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Banner"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Banner />
								</div>
								<Helmet>
									<title>Banner</title>
									<Banner />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Banner/AddBanner"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<AddBanner />
								</div>
								<Helmet>
									<title>Add Banner</title>
									<AddBanner />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Banner/EditBanner"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<EditBanner />
								</div>
								<Helmet>
									<title>Edit Banner</title>
									<EditBanner />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Banner/ViewBannerDetails"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<ViewBannerDetails />
								</div>
								<Helmet>
									<title>Banner Details</title>
									<ViewBannerDetails />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/MedicalNews/ViewMedicalDetails"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<ViewMedicalDetails />
								</div>
								<Helmet>
									<title>Medical News Details</title>
									<ViewMedicalDetails />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/MedicalNews/AddMedicalNews"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<AddMedicalNews />
								</div>
								<Helmet>
									<title>Add Medical News</title>
									<AddMedicalNews />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/MedicalNews/EditMedicalNews"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<EditMedicalNews />
								</div>
								<Helmet>
									<title>Edit Medical News</title>
									<EditMedicalNews />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/ViewPostDetail"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<ViewPostDetail />
								</div>
								<Helmet>
									<title>ViewPostDetail</title>
									<ViewPostDetail />
								</Helmet>
							</>
						}></Route>

					<Route
						path="/social-user"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<Socialuser />
								</div>
								<Helmet>
									<title>Socialuser</title>
									<Socialuser />
								</Helmet>
							</>
						}></Route>

					<Route
						path="/PostDetail"
						element={
							<>
								<div
									style={{
										display: "flex",
										alignItems: "flex-start",
									}}>
									<Sidebar />
									<PostDetail />
								</div>
								<Helmet>
									<title>PostDetail</title>
									<PostDetail />
								</Helmet>
							</>
						}></Route>
					<Route
						path="/Message"
						element={
							<div
								style={{
									display: "flex",
									alignItems: "flex-start",
								}}>
								<Sidebar />
								<Message />
							</div>
						}
					/>
					<Route
						path="/Order"
						element={
							<div
								style={{
									display: "flex",
									alignItems: "flex-start",
								}}>
								<Sidebar />
								<Order />
							</div>
						}
					/>
					<Route
						path="/Saved"
						element={
							<div
								style={{
									display: "flex",
									alignItems: "flex-start",
								}}>
								<Sidebar />
								<Saved />
							</div>
						}
					/>
					<Route
						path="/Setting"
						element={
							<div
								style={{
									display: "flex",
									alignItems: "flex-start",
								}}>
								<Sidebar />
								<Setting />
							</div>
						}
					/>
				</Routes>
			</GlobalContextProvider>
		</>
	);
}

export default App;
