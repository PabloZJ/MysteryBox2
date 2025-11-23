import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense } from "react";
import { allRoutes } from "./routes/config";
import Navbar from "./components/organisms/Navbar";
import AdminNavbar from "./components/organisms/AdminNavbar";
import Footer from "./components/organisms/Footer";
import { useAuth } from "./context/AuthContext";

function App() {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <>
      {isAuthenticated ? isAdmin ? <AdminNavbar /> : <Navbar /> : <Navbar />}
      <Suspense fallback={<div>Cargando...</div>}>
        <Routes>
          {allRoutes.map(({ path, element, isPrivate, adminOnly }, i) => {
            if (isPrivate && !isAuthenticated) {
              return (
                <Route
                  key={i}
                  path={path}
                  element={<Navigate to="/login" replace />}
                />
              );
            }
            if (adminOnly && (!isAuthenticated || !isAdmin)) {
              return (
                <Route
                  key={i}
                  path={path}
                  element={<Navigate to="/" replace />}
                />
              );
            }
            if (!adminOnly && isAuthenticated && isAdmin) {
              return (
                <Route
                  key={i}
                  path={path}
                  element={<Navigate to="/admin" replace />}
                />
              );
            }
            if (
              (path === "/login" || path === "/registrar") &&
              isAuthenticated
            ) {
              return (
                <Route
                  key={i}
                  path={path}
                  element={<Navigate to={isAdmin ? "/admin" : "/"} replace />}
                />
              );
            }
            return <Route key={i} path={path} element={element} />;
          })}
        </Routes>
      </Suspense>
      {(!isAuthenticated || (isAuthenticated && !isAdmin)) && <Footer />}
    </>
  );
}

export default App;
