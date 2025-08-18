import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Suspects from "./pages/Suspects";
import SalesProspects from "./pages/SalesProspects";
import Customers from "./pages/Customers";
import NasData from "./pages/NasData";
import UserData from "./pages/UserData";
import Plans from "./pages/Plans";
import Invoices from "./pages/Invoices";
import CustomerSupport from "./pages/CustomerSupport";
import routes from "tempo-routes";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/suspects" element={<Suspects />} />
          <Route path="/sales-prospects" element={<SalesProspects />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/nas-data" element={<NasData />} />
          <Route path="/user-data" element={<UserData />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/customer-support" element={<CustomerSupport />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
