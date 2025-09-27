import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import Loader from './common/Loader';
import PageTitle from './components/PageTitle';
import SignIn from './pages/Authentication/SignIn';
import SignUp from './pages/Authentication/SignUp';
import ForgotPage from './pages/Authentication/ForgotPage'
import Calendar from './pages/Calendar';
import Chart from './pages/Chart';
import ECommerce from './pages/Dashboard/ECommerce';
import FormElements from './pages/Form/FormElements';
import FormLayout from './pages/Form/FormLayout';
import Setting from './pages/Setting';
import User from './pages/User';
import MyProfile from './pages/MyProfile';
import Tables from './pages/Tables';
import Alerts from './pages/UiElements/Alerts';
import Buttons from './pages/UiElements/Buttons';
import DefaultLayout from './layout/DefaultLayout';

import CartList from './pages/CartList';
import UserListForm from './pages/UserListForm';
import Manage from './pages/Inventory/Manage';
import Inventory2 from './pages/Inventory/Inventory2';
import Wallet from './pages/Wallet';
import SetRoute from './pages/SetRoute';
import Archive from './pages/Archive';
import Purchase from './pages/Inventory/Purchase';

import Payment from './pages/Payment';
import MyOrder from './pages/MyOrder';
import EmailVerify from './pages/Authentication/EmailVerify';
import EmailRegistration from './pages/Authentication/EmailRegistration';
import ActivityLog from './pages/ActivityLog';
import Transaction from './pages/Transaction';
import ApiCredential from './pages/ApiCrendetial';
import CdirReport from './pages/CdrReport';
import SetNewPassword from './pages/Authentication/SetNewPassword';
import KycVerification from './pages/KycVerification';

function App() {
  const [loading, setLoading] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return loading ? (
    <Loader />
  ) : (



    <Routes>
      <Route
        index
        element={
          <>
            <PageTitle title="Sign in | UConnect Admin Dashboard" />
            <SignIn />
          </>
        }
      />
      <Route
        path="/calendar"
        element={
          <>
            <PageTitle title="Calendar | UConnect Admin Dashboard" />
            <DefaultLayout><Calendar /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/setting"
        element={
          <>
            <PageTitle title="Setting | UConnect Admin Dashboard" />
            <DefaultLayout><Setting /></DefaultLayout>            </>
        }
      />
      <Route
        path="/user"
        element={
          <>
            <PageTitle title="Users | UConnect Admin Dashboard" />
            <DefaultLayout> <User /></DefaultLayout>            </>
        }
      />
      <Route
        path="/userListForm/:action/:user_id?"
        element={
          <>
            <PageTitle title="UserListForm | UConnect Admin Dashboard" />
            <DefaultLayout> <UserListForm /></DefaultLayout>            </>
        }
      />
      <Route
        path="/apiCrendential"
        element={
          <>
            <PageTitle title="apiCrendential | UConnect Admin Dashboard" />
            <DefaultLayout> <ApiCredential /></DefaultLayout>            </>
        }
      />
       <Route
        path="/cdrReport"
        element={
          <>
            <PageTitle title="CDR | UConnect Admin Dashboard" />
            <DefaultLayout> <CdirReport /></DefaultLayout>            </>
        }
      />
      <Route
        path="/ActivityLog"
        element={
          <>
            <PageTitle title="ActivityLog | UConnect Admin Dashboard" />
            <DefaultLayout><ActivityLog /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/forms/form-elements"
        element={
          <>
            <PageTitle title="Form Elements | UConnect Admin Dashboard" />
            <DefaultLayout><FormElements /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/forms/form-layout"
        element={
          <>
            <PageTitle title="Form Layout | UConnect Admin Dashboard" />
            <DefaultLayout><FormLayout /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/tables"
        element={
          <>
            <PageTitle title="Tables | UConnect Admin Dashboard" />
            <DefaultLayout><Tables /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/MyProfile"
        element={
          <>
            <PageTitle title="MyProfile | UConnect Admin Dashboard" />
            <DefaultLayout><MyProfile /></DefaultLayout>

          </>
        }
      />
            <Route
        path="/kycVerification"
        element={
          <>
            <PageTitle title="KycVerification | UConnect Admin Dashboard" />
            <DefaultLayout><KycVerification/></DefaultLayout>

          </>
        }
      />
      <Route
        path="/chart"
        element={
          <>
            <PageTitle title="Basic Chart | UConnect Admin Dashboard" />
            <DefaultLayout><Chart /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/ui/alerts"
        element={
          <>
            <PageTitle title="Alerts | UConnect Admin Dashboard" />
            <DefaultLayout><Alerts /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/ui/buttons"
        element={
          <>
            <PageTitle title="Buttons | UConnect Admin Dashboard" />
            <DefaultLayout><Buttons /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/auth/signup"
        element={
          <>
            <PageTitle title="SignUp | UConnect Admin Dashboard" />
            <SignUp />

          </>
        }
      />
        <Route
        path="forgot"
        element={
          <>
            <PageTitle title="ForgotPage | UConnect Admin Dashboard" />
            <ForgotPage />

          </>
        }
      />
         <Route
        path="setNewPassword"
        element={
          <>
            <PageTitle title="SetNewPassword | UConnect Admin Dashboard" />
            <SetNewPassword />

          </>
        }
      />
      <Route
        path="/auth/EmailVerify/:token?"
        element={
          <>
            <PageTitle title="EmailVerify| UConnect Admin Dashboard" />
            <EmailVerify />

          </>
        }
      />
      <Route
        path="/auth/EmailRegistration"
        element={
          <>
            <PageTitle title="EmailRegistration| UConnect Admin Dashboard" />
            <EmailRegistration />

          </>
        }
      />
      <Route
        path="/auth/dashboard"
        element={
          <>
            <PageTitle title="ecommers | UConnect Admin Dashboard" />
            <DefaultLayout> <ECommerce /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/auth/manage"
        element={
          <>
            <PageTitle title="Manage | UConnect Admin Dashboard" />
            <DefaultLayout><Manage /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/auth/cartlist"
        element={
          <>
            <PageTitle title="Cart | UConnect Admin Dashboard" />
            <DefaultLayout><CartList /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/payment"
        element={
          <>
            <PageTitle title="payment | UConnect Admin Dashboard" />
            <DefaultLayout><Payment /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/myOrder/:order_id?"
        element={
          <>
            <PageTitle title="My Order | UConnect Admin Dashboard" />
            <DefaultLayout><MyOrder /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/inventory2"
        element={
          <>
            <PageTitle title="inventory2 | UConnect Admin Dashboard" />
            <DefaultLayout><Inventory2 /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/wallet"
        element={
          <>
            <PageTitle title="Wallet | UConnect Admin Dashboard" />
            <DefaultLayout><Wallet /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/transaction"
        element={
          <>
            <PageTitle title="Transaction | UConnect Admin Dashboard" />
            <DefaultLayout><Transaction /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/purchase"
        element={
          <>
            <PageTitle title="Newtable | UConnect Admin Dashboard" />
            <DefaultLayout><Purchase /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/setroutes"
        element={
          <>
            <PageTitle title="set routes | UConnect Admin Dashboard" />
            <DefaultLayout><SetRoute /></DefaultLayout>

          </>
        }
      />
      <Route
        path="/archive"
        element={
          <>
            <PageTitle title="Archive | UConnect Admin Dashboard" />
            <DefaultLayout><Archive /></DefaultLayout>

          </>
        }
      />

    </Routes>

  );
}

export default App;
