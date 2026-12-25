import { createBrowserRouter } from "react-router-dom";
import Main from "../layouts/Main";
import ErrorPage from "../page/ErrorPage/ErrorPage";
import Login from "../page/Login/Login";
import SignUp from "../page/SignUp/SignUp";
import Home from "../page/Home/Home/Home";
import SurveyDetails from "../page/Shared/SurveyDetails/SurveyDetails";
import AllSurvey from "../page/AllSurvey/AllSurvey";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../layouts/Dashboard";
import Common from "../page/Dashboard/Common/Common";
import CreateSurvey from "../page/Dashboard/Surveyor/CreateSurvey";
import MyListings from "../page/Dashboard/Surveyor/MyListings";
import UpdateSurvey from "../page/Dashboard/Surveyor/UpdateSurvey";
import Profile from "../page/Dashboard/Common/Profile";
import ManageUsers from "../page/Dashboard/Admin/ManageUsers";
import AdminRoute from "./AdminRoute";
import SurveyorRoute from "./SurveyorRoute";
import SurveyResponses from "../page/Dashboard/Surveyor/SurveyResponses";
import SurveyFeedbacks from "../page/Dashboard/Surveyor/SurveyFeedbacks";
import SurveyHistory from "../page/Dashboard/Common/SurveyHistory";
import Payment from "../page/Dashboard/Payment/Payment";
import SurveysStatus from "../page/Dashboard/Admin/SurveysStatus";
import AllPayments from "../page/Dashboard/Admin/AllPayments";
import AllSurveyHistory from "../page/Dashboard/Admin/AllSurveyHistory";
import Pricing from "../page/Pricing/Pricing";
import MyReports from "../page/Dashboard/User/MyReports";
import MyComments from "../page/Dashboard/User/MyComments";
import ProRoute from "./ProRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main></Main>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/allSurveys",
        element: <AllSurvey></AllSurvey>,
      },
      {
        path: "/survey/:id",
        element: <SurveyDetails />,
      },
      {
        path: "/pricing",
        element: <Pricing />,
      },
      {
        path: "payment",
        element: (
          <PrivateRoute>
            <Payment></Payment>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/login",
    element: <Login></Login>,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },

  // Dashboard Routes
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <Dashboard></Dashboard>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <PrivateRoute>
            <Common></Common>
          </PrivateRoute>
        ),
      },

      // Admin Routes
      {
        path: "manage-users",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <ManageUsers></ManageUsers>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "surveys-status",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <SurveysStatus></SurveysStatus>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "all-payments",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <AllPayments></AllPayments>
            </AdminRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "all-survey-history",
        element: (
          <PrivateRoute>
            <AdminRoute>
              <AllSurveyHistory></AllSurveyHistory>
            </AdminRoute>
          </PrivateRoute>
        ),
      },

      // Surveyor Routes
      {
        path: "create-survey",
        element: (
          <PrivateRoute>
            <SurveyorRoute>
              <CreateSurvey></CreateSurvey>
            </SurveyorRoute>
          </PrivateRoute>
        ),
      },

      {
        path: "my-listings",
        element: (
          <PrivateRoute>
            <SurveyorRoute>
              <MyListings></MyListings>
            </SurveyorRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "surveyor/surveys/:id",
        element: (
          <PrivateRoute>
            <SurveyorRoute>
              <SurveyResponses />
            </SurveyorRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "feedbacks",
        element: (
          <PrivateRoute>
            <SurveyorRoute>
              <SurveyFeedbacks />
            </SurveyorRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "update-survey/:id",
        element: (
          <PrivateRoute>
            <SurveyorRoute>
              <UpdateSurvey></UpdateSurvey>
            </SurveyorRoute>
          </PrivateRoute>
        ),
      },

      // common routes
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
      {
        path: "survey-history",
        element: (
          <PrivateRoute>
            <SurveyHistory></SurveyHistory>
          </PrivateRoute>
        ),
      },
      {
        path: "my-reports",
        element: (
          <PrivateRoute>
            <MyReports />
          </PrivateRoute>
        ),
      },
      {
        path: "comments",
        element: (
          <PrivateRoute>
            <ProRoute>
              <MyComments />
            </ProRoute>
          </PrivateRoute>
        ),
      },
      // {
      //   path: "payment",
      //   element: (
      //     <PrivateRoute>
      //       <Payment></Payment>
      //     </PrivateRoute>
      //   ),
      // },
    ],
  },
]);
