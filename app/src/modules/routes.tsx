import { Route, Routes } from "react-router-dom";
import { AuthProvider } from '@front-end/common';
import { ChangePasswordPage } from "@front-end/common/src/pages/ChangePasswordPage";
import TenantLayout from "./layouts/TenantLayout";
import TenantHome from "./pages/Home";

import NotFoundPage from "../auth/NotFoundPage";

import PerfilUsuarioList from "./pages/perfilUsuario/PerfilUsuarioList";
import UsuarioList from "./pages/usuario/UsuarioList";
import LogList from "./pages/log/LogList";
import CidadeList from "./pages/cidade/CidadeList";
import ClienteList from "./pages/cliente/ClienteList";
import LogSessionList from "./pages/logSession/LogSessionList";
import ApiKeyList from "./pages/apiKeys/ApiKeyList";

export default function TenantRoutes() {
  return (
    <AuthProvider>
    <Routes>
      <Route element={<TenantLayout />}>
        <Route path="/" element={<TenantHome />} />
        <Route path="/usuario" element={<UsuarioList />} />
        <Route path="/perfilUsuario" element={<PerfilUsuarioList />} />
        <Route path="/log" element={<LogList />} />
        <Route path="/logSession" element={<LogSessionList />} />
        <Route path="/cidade" element={<CidadeList />} /> 
        <Route path="/cliente" element={<ClienteList/>} />
        <Route path="/apiKeys" element={<ApiKeyList/>} />  
        <Route path="/changePassword" element={<ChangePasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    </AuthProvider>
  );
}
