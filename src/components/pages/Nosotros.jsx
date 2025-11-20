import React from 'react';

const Nosotros = () => {
    return (
        <div className="bg-fondo">
            <header className="text-center py-5">
                {/* RUTA CORREGIDA: Apunta a public/assets/image */}
                <img 
                    src="/assets/image/Logo_Huerto_Hogar.jpg" 
                    alt="Logo de HuertoHogar" 
                    className="mb-3 logo-nosotros"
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

                {/* ... SECCIONES DE TEXTO (Misión, Visión, etc.) IGUAL QUE ANTES ... */}
                {/* (He resumido el texto para no ocupar tanto espacio, pero tú deja el tuyo completo) */}
                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">¿Quiénes Somos?</h3>
                    <p>HuertoHogar es una tienda online dedicada a llevar la frescura...</p>
                </section>

                {/* ... SECCIÓN EQUIPO (Aquí están las otras imágenes) ... */}
                <section className="mb-5">
                    <h3 className="fw-bold mb-3 color-marron">Nuestro Equipo</h3>
                    <div className="row g-4">
                        <figure className="col-md-4 text-center">
                            {/* RUTA CORREGIDA */}
                            <img src="/assets/image/equipo1.jpg" alt="Fundador" className="rounded-circle mb-2 equipo-img" />
                            <figcaption>
                                <h5 className="mb-0">Camila Ríos</h5>
                                <small className="text-secondary">Fundadora & CEO</small>
                            </figcaption>
                        </figure>
                        <figure className="col-md-4 text-center">
                            {/* RUTA CORREGIDA */}
                            <img src="/assets/image/equipo2.jpg" alt="Operaciones" className="rounded-circle mb-2 equipo-img" />
                            <figcaption>
                                <h5 className="mb-0">Javier Morales</h5>
                                <small className="text-secondary">Operaciones</small>
                            </figcaption>
                        </figure>
                        <figure className="col-md-4 text-center">
                            {/* RUTA CORREGIDA */}
                            <img src="/assets/image/equipo3.jpg" alt="Atención al cliente" className="rounded-circle mb-2 equipo-img" />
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