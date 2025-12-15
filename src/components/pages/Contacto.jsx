import React, { useState } from 'react';
import Header from '../organisms/Header';

const Contacto = () => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [contenido, setContenido] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Aquí puedes agregar lógica para enviar el formulario, por ejemplo, a un servidor
        console.log('Formulario enviado:', { nombre, correo, contenido });
        setNombre('');
        setCorreo('');
        setContenido('');
    };

    return (
        <div>
            <header className="bienvenida py-5" style={{ position: 'relative' }}>
                <div style={{ position: 'relative', zIndex: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <img src="/assets/image/Logo_Huerto_Hogar.jpg" alt="Imagen de HuertoHogar" className="img-fluid" style={{ maxWidth: '200px', height: 'auto' }} />
                        <h1 style={{ margin: 0 }}>Contacto</h1>
                    </div>
                </div>
                <div style={{ marginTop: '10px', padding: '0 20px', zIndex: 3, position: 'relative' }}>
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <div style={{ padding: '20px', borderRadius: '8px', border: '1px solid #ccc', backgroundColor: 'rgba(255, 255, 255, 0.8)' }}>
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label htmlFor="nombre" className="form-label">Nombre</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="nombre"
                                            value={nombre}
                                            onChange={(e) => setNombre(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="correo" className="form-label">Correo</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="correo"
                                            value={correo}
                                            onChange={(e) => setCorreo(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="contenido" className="form-label">Contenido</label>
                                        <textarea
                                            className="form-control"
                                            id="contenido"
                                            rows="4"
                                            value={contenido}
                                            onChange={(e) => setContenido(e.target.value)}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary">Enviar</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url(/assets/image/papel-textura.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.5, zIndex: 1 }}></div>
            </header>
            <main className="container">
            </main>
        </div>
    );
};

export default Contacto;
