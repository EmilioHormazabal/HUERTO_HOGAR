import React from 'react';

const Nosotros = () => {
    return (
        <div className="bg-fondo" style={{ backgroundImage: 'url(/assets/image/papel-textura.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh', position: 'relative', height: '1400px', opacity: 1 }}>
            <div style={{ position: 'relative', zIndex: 2 }}>
                <header className="text-center py-5">
                    {/* RUTA CORREGIDA: Apunta a public/assets/image */}
                    <img
                        src="/assets/image/Logo_Huerto_Hogar.jpg"
                        alt="Logo de HuertoHogar"
                        className="mb-3 logo-nosotros"
                        style={{ maxWidth: '180px', height: 'auto', borderRadius: '100px' }}
                    />
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', border: '0.5px solid #ccc', borderRadius: '5px', padding: '4px', display: 'block' }}>
                        <h1 className="titulo-principal" >HUERTO HOGAR</h1>
                        <p className="slogan" >Del campo a tu hogar</p>
                    </div>
                </header>

                <main className="container mb-5">
                    <section className="mb-5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', border: '0.5px solid #ccc', borderRadius: '10px', padding: '4px', display: 'block', width: '80%', margin: '0 auto' }}>
                        <h3 className="fw-bold mb-3 color-marron text-center">Sobre Nosotros</h3>
                        <p className="lead text-center" >Huerto Hogar, tu conexión directa con la frescura. Somos un emprendimiento dedicado a rescatar el verdadero sabor de los alimentos, seleccionando frutas, verduras y consumibles que destacan por su calidad y origen natural.</p>
                    </section>

                    <section className="mb-5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', border: '0.5px solid #ccc', borderRadius: '10px', padding: '4px', display: 'block', width: '80%', margin: '0 auto' }}>
                        <h3 className="fw-bold mb-3 color-marron" >Visión</h3>
                        <p className="lead text-center" >En Huerto Hogar, visualizamos un futuro donde cada hogar tenga acceso a alimentos frescos, saludables y sostenibles. Queremos ser el puente que conecta a las personas con la naturaleza, promoviendo hábitos de consumo conscientes y apoyando a los agricultores locales.</p>
                    </section>

                    <section className="mb-5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', border: '0.5px solid #ccc', borderRadius: '10px', padding: '4px', display: 'block', width: '80%', margin: '0 auto' }}>
                        <h3 className="fw-bold mb-3 color-marron" >Misión</h3>
                        <p className="lead text-center" >Nacimos con una misión simple pero poderosa: acortar la distancia entre la tierra y tu mesa. Sabemos que la vida en la ciudad es rápida, pero eso no significa que debas sacrificar la calidad de lo que comes. Por eso, seleccionamos lo mejor de nuestros agricultores locales para llevártelo directo a la puerta de tu hogar.</p>
                    </section>
                    

                    <section className="mb-5">
                        <h3 className="fw-bold mb-3 color-marron" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', border: '0.5px solid #ccc', borderRadius: '5px', padding: '4px', display: 'inline-block' }}>Nuestro Equipo</h3>
                        <div className="row g-4">
                            <figure className="col-md-4 text-center">
                                <img src="/assets/image/equipo1.jpg" alt="Fundador" className="rounded-circle mb-2 equipo-img" style={{ width: '230px', height: '230px', objectFit: 'cover' }} />
                                <figcaption style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)', border: '0.5px solid #ccc', borderRadius: '5px', padding: '10px' }}>
                                    <h5 className="mb-0">Camila Ríos</h5>
                                    <small className="text-secondary">Fundadora & CEO</small>
                                </figcaption>
                            </figure>
                            <figure className="col-md-4 text-center">
                                <img src="/assets/image/equipo2.jpg" alt="Operaciones" className="rounded-circle mb-2 equipo-img" style={{ width: '230px', height: '230px', objectFit: 'cover' }} />
                                <figcaption style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)', border: '0.5px solid #ccc', borderRadius: '5px', padding: '10px' }}>
                                    <h5 className="mb-0">Javier Morales</h5>
                                    <small className="text-secondary">Operaciones</small>
                                </figcaption>
                            </figure>
                            <figure className="col-md-4 text-center">
                                <img src="/assets/image/equipo3.jpg" alt="Atención al cliente" className="rounded-circle mb-2 equipo-img" style={{ width: '230px', height: '230px', objectFit: 'cover' }} />
                                <figcaption style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)', border: '0.5px solid #ccc', borderRadius: '5px', padding: '10px' }}>
                                    <h5 className="mb-0">Sofía Torres</h5>
                                    <small className="text-secondary">Atención al Cliente</small>
                                </figcaption>
                            </figure>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default Nosotros;