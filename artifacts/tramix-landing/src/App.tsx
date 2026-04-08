import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import NuevoPermiso from "@/pages/NuevoPermiso";
import Seguimiento from "@/pages/Seguimiento";
import ProjectDocuments from "@/pages/ProjectDocuments";
import Configuracion from "@/pages/Configuracion";
import Login from "@/pages/Login";
import Registro from "@/pages/Registro";
import ServiciosBasicos from "@/pages/ServiciosBasicos";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/nuevo-permiso" component={NuevoPermiso} />
      <Route path="/servicios-basicos" component={ServiciosBasicos} />
      <Route path="/seguimiento" component={Seguimiento} />
      <Route path="/proyecto/:id" component={ProjectDocuments} />
      <Route path="/configuracion" component={Configuracion} />
      <Route path="/login" component={Login} />
      <Route path="/registro" component={Registro} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
