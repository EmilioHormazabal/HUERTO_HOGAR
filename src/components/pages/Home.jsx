import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <main>
            {/* --- HEADER / BIENVENIDA --- */}
            <header className="bienvenida text-center py-5" style={{ position: 'relative' }}>
                {/* Textura de papel como fondo del logo con 50% opacidad */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: 'url(/assets/image/papel-textura.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.5,
                    zIndex: 1
                }}></div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <h1>Bienvenido</h1>
                    {/* 1. LOGO: Usamos height: auto para que nunca se aplaste */}
                    <img
                        src="/assets/image/Logo_Huerto_Hogar.jpg"
                        alt="Imagen de HuertoHogar"
                        className="mb-3 img-fluid"
                        style={{ maxWidth: '200px', height: 'auto' }}
                    />
                    <p>Productos frescos y naturales del campo chileno directo a tu hogar</p>
                </div>
            </header>

            {/* --- SECCIÓN INFORMACIÓN Y BOTONES --- */}
            <section className="informacion container mb-5">
                {/* Botones de Login/Registro */}
                <div className="aparte-navegacion text-center mb-4">
                    <Link to="/login" className="btn btn-outline-primary me-2">Inicio sesión</Link>
                    <Link to="/registro" className="btn btn-outline-success">Registro</Link>
                </div>
            </section>

            {/* --- SECCIÓN DESCRIPCIÓN E IMAGEN --- */}
            <section className="descripcion container mb-5">
                <div className="row justify-content-center">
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

                            {/* 2. PERSONAS: Estilo "Blindado" - objectFit: contain asegura que NO se estire */}
                            <div className="container text-center mt-3">
                                <img
                                    src="/assets/image/personas.png"
                                    alt="personas trabajando en el campo"
                                    className="rounded"
                                    style={{
                                        width: '100%',
                                        maxWidth: '500px',
                                        height: '300px',
                                        objectFit: 'contain'
                                    }}
                                />
                            </div>

                            {/* Botón de Comprar bajo la imagen grande */}
                            <div className="text-center mt-4">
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

            {/* --- 3. TEXTURA FINAL --- */}
            <div className="text-center mt-4">
                <img 
                    src="/assets/image/papel-textura.jpg" 
                    alt="textura" 
                    className="img-fluid w-100" 
                    style={{ height: '200px', objectFit: 'cover' }}
                />
            </div>
        </main>
    );
};

export default Home;