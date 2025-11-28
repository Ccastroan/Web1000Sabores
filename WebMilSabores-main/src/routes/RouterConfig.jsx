import { Routes, Route } from "react-router-dom";
import Header from "../components/organisms/Header";   
import Footer from "../components/organisms/Footer";
import FormUsuario from "../components/molecules/FormUsuario";
import Home from "../components/pages/Home";
import Login from "../components/pages/login";
import Productos from "../components/pages/producto";
import Ofertas from "../components/pages/ofertas";
import Nosotros from "../components/pages/nosotros";
import Blogs from "../components/pages/blogs";
import Contacto from "../components/pages/contacto";
import Carrito from "../components/pages/carrito";
import Mision from "../components/pages/mision";
import Vision from "../components/pages/vision";
import Blog1 from "../components/pages/blog_1";
import Blog2 from "../components/pages/blog_2";
import ProductoDetalle from "../components/pages/ProductoDetalle";
import AdminPerfil from "../components/pages/AdminPerfil";
import ClientePerfil from "../components/pages/ClientePerfil";
import DashboardAdmin from "../components/pages/DashboardAdmin";

const RouterConfig = () => (
    <>  
        <Header />
        <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/registro" element={<FormUsuario />} />
            <Route path="/login" element={<Login />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="/productos/:id" element={<ProductoDetalle />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/mision" element={<Mision />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/blog/1" element={<Blog1 />} />
            <Route path="/blog/2" element={<Blog2 />} />
            <Route path="/admin-perfil" element={<AdminPerfil />} />
            <Route path="/cliente-perfil" element={<ClientePerfil />} />
            <Route path="/dashboard" element={<DashboardAdmin />} />
        </Routes>
        <Footer />
    </>
);
export default RouterConfig;