import { Route, Routes } from "react-router";
import { SidebarTrigger } from "./components/ui/sidebar";
import { AppSidebar } from "./components/app-sidebar";
import HomePage from "./pages/HomePage";
import paisRoutes from "./router/paisRoutes";

function App() {
  return (
    <>
      <AppSidebar />
      <main className="w-full h-screen flex flex-col">
        <div className="flex items-center justify-between p-4">
          <SidebarTrigger />
        </div>
        <Routes>
          <Route index element={<HomePage />} />
          {paisRoutes.map((pais) => (
            <Route path={pais.path} element={pais.element} key={pais.path}>
              {pais.routes && pais.routes.map((route, index) => (
                <Route
                  key={index}
                  index={route.index}
                  path={route.path}
                  element={route.element}
                />
              ))}
            </Route>
          ))}
        </Routes>
      </main>
    </>
  );
}

export default App;
