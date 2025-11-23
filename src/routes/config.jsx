import { lazy } from "react";

// -------------------- Páginas Invitado --------------------
const Home = lazy(() => import("../pages/user/Home"));
const Products = lazy(() => import("../pages/user/Products"));
const ProductDetail = lazy(() => import("../pages/user/ProductDetail"));
const Contacto = lazy(() => import("../pages/user/Contacto"));
const Blog = lazy(() => import("../pages/user/Blog"));
const Nosotros = lazy(() => import("../pages/user/Nosotros"));
const Carrito = lazy(() => import("../pages/user/Carrito"));
const Pedido = lazy(() => import("../pages/user/Pedido"));
const PedidoDetalle = lazy(() => import("../pages/user/PedidoDetalle"));

// -------------------- Páginas Logeado --------------------
const Login = lazy(() => import("../pages/auth/Login"));
const Registrar = lazy(() => import("../pages/auth/Registrar"));

// -------------------- Páginas admin --------------------
const AdminHome = lazy(() => import("../pages/admin/AdminHome"));
const GestionProductos = lazy(() => import("../pages/admin/Gestor"));
const ReporteUsuarios = lazy(() => import("../pages/admin/Reporte"));

//--------------------------------------------------------------------------------------------------------------------------

// -------------------- Rutas públicas --------------------
export const publicRoutes = [
  {
    path: "/",
    element: <Home />,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
  {
    path: "/products",
    element: <Products />,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
  {
    path: "/products/:id",
    element: <ProductDetail />,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
  {
    path: "/contacto",
    element: <Contacto />,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
  {
    path: "/blog",
    element: <Blog />,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
  {
    path: "/nosotros",
    element: <Nosotros />,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
  {
    path: "/carrito",
    element: <Carrito />,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },

  {
    path: "/login",
    element: <Login />,
    showNavbarUser: false,
    showNavbarAdmin: false,
    showFooter: false,
  },
  {
    path: "/registrar",
    element: <Registrar />,
    showNavbarUser: false,
    showNavbarAdmin: false,
    showFooter: false,
  },
];

// -------------------- Rutas privadas logeado  --------------------
export const privateUserRoutes = [
  {
    path: "/pedido",
    element: <Pedido />,
    isPrivate: true,
    adminOnly: false,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
  {
    path: "/pedido/:id",
    element: <PedidoDetalle />,
    isPrivate: true,
    adminOnly: false,
    showNavbarUser: true,
    showNavbarAdmin: false,
    showFooter: true,
  },
];

// -------------------- Rutas admin --------------------
export const adminRoutes = [
  {
    path: "/admin",
    element: <AdminHome />,
    isPrivate: true,
    adminOnly: true,
    showNavbarAdmin: true,
    showNavbarUser: false,
    showFooter: false,
  },
  {
    path: "/admin/gestion-productos",
    element: <GestionProductos />,
    isPrivate: true,
    adminOnly: true,
    showNavbarAdmin: true,
    showNavbarUser: false,
    showFooter: false,
  },
  {
    path: "/admin/reporte-usuarios",
    element: <ReporteUsuarios />,
    isPrivate: true,
    adminOnly: true,
    showNavbarAdmin: true,
    showNavbarUser: false,
    showFooter: false,
  },
];

// -------------------- Rutas 404 --------------------
export const notFoundRoute = {
  path: "*",
  element: (
    <div className="text-center py-10 text-2xl">
      404 - Página no encontrada :P
    </div>
  ),
  showNavbarUser: true,
  showNavbarAdmin: false,
  showFooter: true,
};

export const allRoutes = [
  ...publicRoutes,
  ...privateUserRoutes,
  ...adminRoutes,
  notFoundRoute,
];
