import React from 'react';

// 1. Importamos las imágenes (Asegúrate de que los nombres de archivo coincidan exactamente)
// Si alguna imagen te da error, revisa si es .jpg o .png en tu carpeta
import logoHuerto from '../../image/Logo_Huerto_Hogar.jpg';
import equipo1 from '../../image/equipo1.jpg';
import equipo2 from '../../image/equipo2.jpg';
import equipo3 from '../../image/equipo3.jpg';

// Si tienes un archivo CSS específico, impórtalo aquí, si no, usa los globales
// import '../../css/style.css'; 

const Nosotros = () => {
    return (
        <div className="bg-fondo">
            {/* --- HEADER INTERNO DE LA PÁGINA (No es el menú de navegación) --- */}
            <header className="text-center py-5">
                <img 
                    src={logoHuerto} 
                    alt="Logo de HuertoHogar" 
                    className="mb-3 logo-nosotros"
                    // En React, style es un objeto con CamelCase
                    style={{ maxWidth: '180px', height: 'auto' }} 
                />
                <h1 className="titulo-principal">HUERTO HOGAR</h1>
                <p className="slogan">Del campo a tu hogar</p>
            </header>

            <main className="container mb-5">
                <section className="text-center mb-5">
                    <h2 className="fw-bold mb-3 color-marron">Sobre Nosotros</h2>
                    <p className="lead">Conectando el campo chileno con tu mesa</p>
                </section>

                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">¿Quiénes Somos?</h3>
                    <p>
                        HuertoHogar es una tienda online dedicada a llevar la frescura y calidad de los productos del campo
                        directamente a la puerta de nuestros clientes en Chile. Con más de 6 años de experiencia, operamos en más de
                        9 puntos a lo largo del país, incluyendo ciudades clave como Santiago, Puerto Montt, Villarica, Nacimiento,
                        Viña del Mar, Valparaíso y Concepción. Nuestra misión es conectar a las familias chilenas con el campo,
                        promoviendo un estilo de vida saludable y sostenible.
                    </p>
                </section>

                <section className="mb-5 row g-4">
                    <article className="col-md-6 p-4 border rounded bg-light h-100">
                        <h4 className="fw-bold mb-2 color-marron">Misión</h4>
                        <p>
                            Proporcionar productos frescos y de calidad directamente desde el campo hasta la puerta de nuestros
                            clientes, garantizando la frescura y el sabor en cada entrega. Nos comprometemos a fomentar una conexión
                            más cercana entre los consumidores y los agricultores locales, apoyando prácticas agrícolas sostenibles
                            y promoviendo una alimentación saludable en todos los hogares chilenos.
                        </p>
                    </article>
                    <article className="col-md-6 p-4 border rounded bg-light h-100">
                        <h4 className="fw-bold mb-2 color-marron">Visión</h4>
                        <p>
                            Ser la tienda online líder en la distribución de productos frescos y naturales en Chile, reconocida por
                            nuestra calidad excepcional, servicio al cliente y compromiso con la sostenibilidad. Aspiramos a
                            expandir nuestra presencia a nivel nacional e internacional, estableciendo un nuevo estándar en la
                            distribución de productos agrícolas directos del productor al consumidor.
                        </p>
                    </article>
                </section>

                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">Nuestros Valores</h3>
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item">🌱 Sostenibilidad y respeto por la naturaleza</li>
                        <li className="list-group-item">🤝 Apoyo a productores locales</li>
                        <li className="list-group-item">🍎 Calidad y frescura garantizadas</li>
                        <li className="list-group-item">🚚 Entrega directa y responsable</li>
                    </ul>
                </section>

                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">Impacto Ambiental y Comunidad</h3>
                    <div className="row g-4">
                        <article className="col-md-6">
                            <div className="p-3 bg-light rounded border">
                                <h5 className="mb-2 color-verde">Reducción de Huella de Carbono</h5>
                                <p>Al comprar productos locales, reduces el transporte y apoyas prácticas agrícolas sostenibles.</p>
                            </div>
                        </article>
                        <article className="col-md-6">
                            <div className="p-3 bg-light rounded border">
                                <h5 className="mb-2 color-verde">Apoyo a la Comunidad</h5>
                                <p>Tus compras contribuyen directamente al bienestar de agricultores y sus familias.</p>
                            </div>
                        </article>
                    </div>
                </section>

                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">¿Por qué elegir HuertoHogar?</h3>
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item">🍃 Productos frescos y de temporada</li>
                        <li className="list-group-item">🌱 Prácticas agrícolas responsables</li>
                        <li className="list-group-item">🤲 Apoyo directo a productores locales</li>
                        <li className="list-group-item">🚚 Entrega rápida y segura</li>
                    </ul>
                </section>

                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">Testimonios</h3>
                    <div className="row g-4">
                        <article className="col-md-6">
                            <blockquote className="blockquote bg-light p-3 rounded border">
                                <p>“La calidad y frescura de los productos es insuperable. ¡Recomiendo HuertoHogar a todos mis
                                    amigos!”</p>
                                <footer className="blockquote-footer">María López, cliente</footer>
                            </blockquote>
                        </article>
                        <article className="col-md-6">
                            <blockquote className="blockquote bg-light p-3 rounded border">
                                <p>“Me encanta saber que mi compra apoya a agricultores locales y cuida el medio ambiente.”</p>
                                <footer className="blockquote-footer">Carlos Pérez, cliente</footer>
                            </blockquote>
                        </article>
                    </div>
                </section>

                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">Nuestro Equipo</h3>
                    <div className="row g-4">
                        <figure className="col-md-4 text-center">
                            <img src={equipo1} alt="Fundador" className="rounded-circle mb-2 equipo-img" />
                            <figcaption>
                                <h5 className="mb-0">Camila Ríos</h5>
                                <small className="text-secondary">Fundadora & CEO</small>
                            </figcaption>
                        </figure>
                        <figure className="col-md-4 text-center">
                            <img src={equipo2} alt="Operaciones" className="rounded-circle mb-2 equipo-img" />
                            <figcaption>
                                <h5 className="mb-0">Javier Morales</h5>
                                <small className="text-secondary">Operaciones</small>
                            </figcaption>
                        </figure>
                        <figure className="col-md-4 text-center">
                            <img src={equipo3} alt="Atención al cliente" className="rounded-circle mb-2 equipo-img" />
                            <figcaption>
                                <h5 className="mb-0">Sofía Torres</h5>
                                <small className="text-secondary">Atención al Cliente</small>
                            </figcaption>
                        </figure>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Nosotros;