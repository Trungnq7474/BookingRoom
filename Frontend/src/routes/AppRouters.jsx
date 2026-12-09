import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/LoginPage/LoginPage.jsx";
import MainLayoutAdmin from "../layouts/MainLayoutAdmin.jsx";
import MainLayoutUser from "../layouts/MainLayoutUser.jsx";
import DashBoard from "../pages/Admin/DashBoard/DashBoard.jsx";
import ManagerUser from "../pages/Admin/ManagerUser/ManagerUser.jsx";
import ManagerCalendar from "../pages/Admin/ManagerCalendar/ManagerCalendar.jsx";
import ManagerRoom from "../pages/Admin/ManagerRoom/ManagerRoom.jsx";
import ManagerTool from "../pages/Admin/ManagerTool/ManagerTool.jsx";
import ManagerProblem from "../pages/Admin/ManagerProblem/ManagerProblem.jsx";
import ManagerMaintenance from "../pages/Admin/ManagerMaintenance/ManagerMaintenance.jsx";

import Home from "../pages/Users/Home/Home.jsx";
import Calendar from "../pages/Users/Calendar/Calendar.jsx";
import Support from "../pages/Users/Support/Support.jsx";
import Profile from "../pages/Users/Profile/Profile.jsx";   
import Guide from "../pages/Users/Guide/Guide.jsx";
import Booking from "../pages/Users/Booking/Booking.jsx";
import Report from "../pages/Users/Report/Report.jsx";
import RoomTool from "../pages/Users/RoomTool/RoomTool.jsx";
import History from "../pages/Users/History/History.jsx";

import Maintenance from "../pages/Users/Maintenance/Maintenance.jsx";
import Incident from "../pages/Users/Incident/Incident.jsx";
import UpdateProcess from "../pages/Users/UpdateProcess/UpdateProcess.jsx";

function AppRouters() {
    return (
        <Routes>

            <Route path="/" element={
                    <LoginPage />
            } />

            <Route path="/admin" element={
                <MainLayoutAdmin>
                    <DashBoard />
                </MainLayoutAdmin>
            } />

            <Route path="/manageruser" element={
                <MainLayoutAdmin>
                    <ManagerUser />
                </MainLayoutAdmin>
            } />

            <Route path="/managercalendar" element={
                <MainLayoutAdmin>
                    <ManagerCalendar />
                </MainLayoutAdmin>
            } />

            <Route path="/managerroom" element={
                <MainLayoutAdmin>
                    <ManagerRoom />
                </MainLayoutAdmin>
            } />

            <Route path="/managertool" element={
                <MainLayoutAdmin>
                    <ManagerTool />
                </MainLayoutAdmin>
            } />

            <Route path="/managerassignment" element={
                <MainLayoutAdmin>
                    <ManagerProblem />
                </MainLayoutAdmin>
            } />

            <Route path="/managermaintenance" element={
                <MainLayoutAdmin>
                    <ManagerMaintenance />
                </MainLayoutAdmin>
            } />



            <Route path="/user" element={
                <MainLayoutUser>
                    <Home />
                </MainLayoutUser>
            } />

            <Route path="/user/calendar" element={
                <MainLayoutUser>
                    <Calendar />
                </MainLayoutUser>
            } />

            <Route path="/user/support" element={
                <MainLayoutUser>
                    <Support />
                </MainLayoutUser>
            } />

            <Route path="/user/profile" element={
                <MainLayoutUser>
                    <Profile />
                </MainLayoutUser>
            } />

            <Route path="/user/profile" element={
                <MainLayoutUser>
                    <Profile />
                </MainLayoutUser>
            } />

            <Route path="/user/guide" element={
                <MainLayoutUser>
                    <Guide />
                </MainLayoutUser>
            } />

            <Route path="/user/booking" element={
                <MainLayoutUser>
                    <Booking />
                </MainLayoutUser>
            } />

            <Route path="/user/report" element={
                <MainLayoutUser>
                    <Report />
                </MainLayoutUser>
            } />

            <Route path="/user/roomtool" element={
                <MainLayoutUser>
                    <RoomTool />
                </MainLayoutUser>
            } />

            <Route path="/user/history" element={
                <MainLayoutUser>
                    <History />
                </MainLayoutUser>
            } />



            <Route path="/user/maintenance" element={
                <MainLayoutUser>
                    <Maintenance />
                </MainLayoutUser>
            } />

            <Route path="/user/incident" element={
                <MainLayoutUser>
                    <Incident />
                </MainLayoutUser>
            } />

            <Route path="/user/update" element={
                <MainLayoutUser>
                    <UpdateProcess />
                </MainLayoutUser>
            } />



        </Routes>
    )
}

export default AppRouters;