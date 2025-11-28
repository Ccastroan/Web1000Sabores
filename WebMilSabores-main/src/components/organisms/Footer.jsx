import React from 'react';

const Footer = () => {
	return (
		<footer>
			<div className="container">
				<div className="row">
					<div className="col-md-4">
						<h6>Métodos de pago</h6>
						<img src="/assets/img/visa.png" alt="Visa" width="50" />
						<img src="/assets/img/mastercard.png" alt="MasterCard" width="30" />
					</div>
					<div className="col-md-4">
						<h6>Síguenos</h6>
						<i className="bi bi-facebook fs-6 me-2" />
						<i className="bi bi-instagram fs-6 me-2" />
						<i className="bi bi-twitter fs-6" />
					</div>
					<div className="col-md-4">
						<h6>Suscríbete</h6>
						<form className="d-flex">
							<input type="email" className="form-control me-2" placeholder="Tu correo" />
							<button className="btn btn-primary" type="submit">Suscribirse</button>
						</form>
					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
