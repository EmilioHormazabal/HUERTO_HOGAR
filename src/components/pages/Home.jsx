import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <main>
            {/* --- HEADER / BIENVENIDA --- */}
            <header className="bienvenida text-center py-5">
                <h1>Bienvenido</h1>
                {/* Usamos la ruta a public/assets */}
                <img 
                    src="/assets/image/Logo_Huerto_Hogar.jpg" 
                    alt="Imagen de HuertoHogar"
                    className="mb-3"
                    style={{ maxWidth: '200px' }}
                />
                <p>Productos frescos y naturales del campo chileno directo a tu hogar</p>
            </header>

            {/* --- SECCIÓN INFORMACIÓN Y BOTONES --- */}
            <section className="informacion container mb-5">
                {/* Botones de Login/Registro */}
                <div className="aparte-navegacion text-center mb-4">
                    {/* Usamos Link en vez de a href */}
                    <Link to="/login" className="btn btn-outline-primary me-2">Inicio sesión</Link>
                    <Link to="/registro" className="btn btn-outline-success">Registro</Link>
                </div>

                <div className="aparte row align-items-center">
                    <div className="col-md-8">
                        <div className="container">
                            <p>
                                Somos una tienda online que conecta a las familias chilenas con el campo, ofreciendo productos frescos,
                                naturales, cultivados con prácticas sostenibles y entregados directamente en tu hogar.
                                <br/>
                                Nuestra <strong>misión</strong> es promover una alimentación saludable y sostenible, apoyando a los agricultores
                                locales y ofreciendo la máxima frescura en cada entrega.<br/>
                                Nuestra <strong>visión</strong> es ser el líder en distribución de productos agrícolas naturales en Chile y
                                expandirnos internacionalmente.
                            </p>
                            <div className="container text-center mt-3">
                                <img src="/assets/image/personas.png" alt="personas trabajando en el campo" className="img-fluid rounded"/>
                            </div>
                        </div>
                    </div>

                    {/* Botón de Comprar */}
                    <div className="col-md-4 text-center mt-3 mt-md-0">
                        <Link to="/catalogo" style={{ textDecoration: 'none' }}>
                            <div className="button-c d-inline-block">
                                <div className="button-wrapper btn btn-success btn-lg">
                                    <div className="text d-inline me-2">Comprar</div>
                                    <span className="icon">🛒</span>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* --- SECCIÓN CATEGORÍAS --- */}
            <section className="algunos-productos py-5 bg-light">
                <div className="container">
                    <h2 className="text-center mb-4">Algunas de nuestras categorías</h2>
                    <div className="categorias row g-4">
                        {/* Tarjeta 1 */}
                        <div className="col-md-4">
                            <div className="card h-100 p-3 text-center shadow-sm">
                                <h3>Frutas</h3>
                                <p>Algunas de nuestras frutas más frescas, solo para tí</p>
                                <Link to="/catalogo">
                                    <button className="btn btn-primary">Ver en tienda</button>
                                </Link>
                            </div>
                        </div>
                        {/* Tarjeta 2 */}
                        <div className="col-md-4">
                            <div className="card h-100 p-3 text-center shadow-sm">
                                <h3>Lácteos</h3>
                                <p>La fuerza de lo natural en cada sorbo y comida.</p>
                                <Link to="/catalogo">
                                    <button className="btn btn-primary">Ver en tienda</button>
                                </Link>
                            </div>
                        </div>
                        {/* Tarjeta 3 */}
                        <div className="col-md-4">
                            <div className="card h-100 p-3 text-center shadow-sm">
                                <h3>Verduras</h3>
                                <p>Frescura que se nota, salud que se siente.</p>
                                <Link to="/catalogo">
                                    <button className="btn btn-primary">Ver en tienda</button>
                                </Link>
                            </div>
                        </div>
                        {/* Tarjeta 4 */}
                        <div className="col-md-4">
                            <div className="card h-100 p-3 text-center shadow-sm">
                                <h3>Caseros</h3>
                                <p>El esfuerzo total en tus productos</p>
                                <Link to="/catalogo">
                                    <button className="btn btn-primary">Ver en tienda</button>
                                </Link>
                            </div>
                        </div>
                        {/* Tarjeta 5 */}
                        <div className="col-md-4">
                            <div className="card h-100 p-3 text-center shadow-sm">
                                <h3>Semillas</h3>
                                <p>Toda la temporada</p>
                                <Link to="/catalogo">
                                    <button className="btn btn-primary">Ver en tienda</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- IMAGEN DE FONDO FINAL --- */}
            <div className="text-center mt-4">
                <img src="/assets/image/papel-textura.jpg" alt="textura" className="background-principal img-fluid w-100" style={{ maxHeight: '200px', objectFit: 'cover' }}/>
            </div>
        </main>
    );
};

export default Home;