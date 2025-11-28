import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import MenuUsuario from '../atoms/MenuUsuario';

const Header = () => {
  const { getCartItemCount } = useCart();
  
	return (
		<header>
			<nav className="navbar navbar-expand-lg">
				<div className="container">
					<Link className="navbar-brand d-flex align-items-center" to="/">
						<img src={process.env.PUBLIC_URL + "/assets/img/icon.png"} alt="Mil Sabores" width="60" className="me-3" />
						<span className="logo-text"><h3>Mil Sabores</h3></span>
					</Link>

					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"
							aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
							<span className="navbar-toggler-icon"></span>
					</button>

					<div className="collapse navbar-collapse" id="mainNav">
						<ul className="navbar-nav ms-auto align-items-lg-center">
							<li className="nav-item">
								<Link className="nav-link active" aria-current="page" to="/">Home</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link" to="/productos">Productos</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link" to="/ofertas">Ofertas</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link" to="/nosotros">Nosotros</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link" to="/blogs">Blogs</Link>
							</li>
							<li className="nav-item">
								<Link className="nav-link" to="/contacto">Contacto</Link>
							</li>
						</ul>

						<div className="d-flex align-items-center">
							<MenuUsuario />
							<Link to="/carrito" className="btn btn-sm btn-outline-dark position-relative ms-3 ms-md-4" id="btn-cart">
								<i className="bi bi-cart-fill"></i>
								<span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="cart-count">
                  {getCartItemCount()}
                </span>
							</Link>
						</div>
					</div>
				</div>
			</nav>
		</header>
	);
}

export default Header;
