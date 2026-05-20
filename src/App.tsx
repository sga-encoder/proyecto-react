import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/Example/UserProfiles";
import Videos from "./pages/Example/UiElements/Videos";
import Images from "./pages/Example/UiElements/Images";
import Alerts from "./pages/Example/UiElements/Alerts";
import Badges from "./pages/Example/UiElements/Badges";
import Avatars from "./pages/Example/UiElements/Avatars";
import Buttons from "./pages/Example/UiElements/Buttons";
import LineChart from "./pages/Example/Charts/LineChart";
import BarChart from "./pages/Example/Charts/BarChart";
import Calendar from "./pages/Example/Calendar";
import BasicTables from "./pages/Example/Tables/BasicTables";
import FormElements from "./pages/Example/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Example/Dashboard/Home";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import ManagementUser from "./pages/Management/User";
import { Toaster } from "./components/ui/toast/Toaster";
import AcademicCareers from "./pages/Academic/Careers";
import AcademicSemesters from "./pages/Academic/Semesters";
import AcademicSubjects from "./pages/Academic/Subjects";
import AcademicStudyPlan from "./pages/Academic/StudyPlan";
import ManagementRegistrationStudents from "./pages/Management/RegistrationStudent";
import AcademicGroups from "./pages/Academic/Group";
import ManagementEnrollments from "./pages/Management/Enrollments";
import ManagementTeacherAssignments from "./pages/Management/TeacherAssignments";
import Rubrics from "./pages/Rubric/Rubric";
import Evaluation from "./pages/Evaluation/Evaluation";
import Grade from "./pages/MyCourses/Grade";
import FinalGrades from "./pages/MyCourses/FinalGrades";
import RoleBasedHome from "./components/auth/RoleBasedHome";
import SeeRubric from "./pages/Rubric/SeeRubric";
import MyGrades from "./pages/MyCourses/MyGrades";
import DetailPage from "./pages/Detail/DetailPage";
import AdminApprovalPage from "./pages/Management/AdminApprovalPage";

export default function App() {
  return (
    <>
      <Toaster />
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/auth/signin" element={<SignIn />} />
          <Route path="/auth/signup" element={<SignUp />} />
          {/* Home routes — role-aware, any authenticated user */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route index path="/" element={<RoleBasedHome />} />
              <Route path="/home" element={<RoleBasedHome />} />
              <Route path="/details/:entity/:id" element={<DetailPage />} />
            </Route>
          </Route>

          {/* Dashboard Layout */}
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route element={<AppLayout />}>
              <Route index path="/management/users" element={<ManagementUser />} />
              <Route index path="/management/approval" element={<AdminApprovalPage />} />
              <Route index path="/management/registration-students" element={<ManagementRegistrationStudents />} />
              <Route index path="/management/enrollments" element={<ManagementEnrollments />} />
              <Route index path="/management/teacher-assignments" element={<ManagementTeacherAssignments />} />

              <Route index path="/academic/careers" element={<AcademicCareers />} />
              <Route index path="/academic/semesters" element={<AcademicSemesters />} />
              <Route index path="/academic/study-plans" element={<AcademicStudyPlan />} />
              <Route index path="/academic/subjects" element={<AcademicSubjects />} />
              <Route index path="/academic/groups" element={<AcademicGroups />} />

              <Route path="/details/:entity/:id" element={<DetailPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["TEACHER"]} />}>
            <Route element={<AppLayout />}>
              <Route index path="/rubrics" element={<Rubrics />} />
              <Route index path="/evaluation" element={<Evaluation />} />
              <Route index path="/my-courses/grade" element={<Grade />} />
              <Route index path="/my-courses/final-grades" element={<FinalGrades />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
            <Route element={<AppLayout />}>
              <Route index path="/my-rubrics" element={<SeeRubric />} />
              <Route index path="/my-grades" element={<MyGrades />} />
            </Route>
          </Route>

          <Route element={<AppLayout />}>
            <Route index path="/example" element={<Home />} />

            {/* Others Page */}
            <Route path="/example/profile" element={<UserProfiles />} />
            <Route path="/example/calendar" element={<Calendar />} />
            <Route path="/example/blank" element={<Blank />} />

            {/* Forms */}
            <Route path="/example/form-elements" element={<FormElements />} />

            {/* Tables */}
            <Route path="/example/basic-tables" element={<BasicTables />} />

            {/* Ui Elements */}
            <Route path="/example/alerts" element={<Alerts />} />
            <Route path="/example/avatars" element={<Avatars />} />
            <Route path="/example/badge" element={<Badges />} />
            <Route path="/example/buttons" element={<Buttons />} />
            <Route path="/example/images" element={<Images />} />
            <Route path="/example/videos" element={<Videos />} />

            {/* Charts */}
            <Route path="/example/line-chart" element={<LineChart />} />
            <Route path="/example/bar-chart" element={<BarChart />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}
