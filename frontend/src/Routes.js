import React from "react";
import Login from "./Components/Login/Login";
import PermissionDeniedPage from "./Components/Login/PermissionDeniedPage";
import ClientePage from "./Components/GerentePage/ClientePage.jsx";
import ClientPage from "./Components/ClientPage/ClientPage.jsx";
import GerentePage from "./Components/GerentePage/GerentePage.jsx";
import RegisterPage from "./Components/GerentePage/RegisterPage";
import CRUDSistemasPage from "./Components/GerentePage/CRUDSistemasPage";
import CRUDAulaPage from './Components/GerentePage/CRUDAulasPage';
import AulaToClientePage from "./Components/GerentePage/AulaToClientePage ";
import EditClientePage from "./Components/GerentePage/EditClientePage";
import ComprovantePage from "./Components/GerentePage/ComprovantePage";
import ComprovantePage2 from "./Components/GerentePage/ComprovantePage2";
import AgendaPage from "./Components/GerentePage/AgendaPage.jsx";
import AgendaPageSee from "./Components/GerentePage/AgendaPageSee.jsx";
import ComprovanteToClientePage from "./Components/GerentePage/ComprovanteToClientePage";
import { BrowserRouter as Router , Routes , Route} from "react-router-dom";

const AppRoutes = () => {
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Login />}> </Route>
                <Route path="/clientpage" element={<ClientPage/>}> </Route>
                <Route path="/gerentepage" element={<GerentePage/>}></Route>
                <Route path="/crudsistemas" element={<CRUDSistemasPage/>}></Route>
                <Route path="/permissiondenied" element={<PermissionDeniedPage/>}></Route>
                <Route path="/registerpage" element={<RegisterPage/>}></Route>
                <Route path="/crudaulapage/:softwareId" element={<CRUDAulaPage />} />
                <Route path="/clientepage" element={<ClientePage/>}></Route>
                <Route path="/aulatocliente" element={<AulaToClientePage/>}></Route>
                <Route path="/editcliente/:clienteId" element={<EditClientePage/>}></Route>
                <Route path="/comprovantepage/:clienteId/:aulaId" element={<ComprovantePage/>}></Route>
                <Route path="/comprovantepage2/:comprovanteId" element={<ComprovantePage2/>}></Route>
                <Route path="/comprovanteclient" element={<ComprovanteToClientePage/>}></Route>
                <Route path="/agenda" element={<AgendaPage/>}></Route>
                <Route path="/agendasee" element={<AgendaPageSee/>}></Route>
            </Routes>
        </Router>
    )
}

export default AppRoutes;