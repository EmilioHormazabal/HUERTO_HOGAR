import React from "react";
import UserForm from "../molecules/UserForm";

const Registro = () => (
    <main>
        {/* Header similar al Home */}
        <header className="bienvenida text-center py-5">
            <h1>Registro de Usuario</h1>
            <img
                src="/assets/image/Logo_Huerto_Hogar.jpg"
                alt="Imagen de HuertoHogar"
                className="mb-3 img-fluid"
                style={{ maxWidth: '200px', height: 'auto' }}
            />
            <p>Únete a nuestra comunidad de productos frescos y naturales</p>
        </header>

        {/* Formulario con estilo similar al Home */}
        <section className="informacion container mb-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">
                            <UserForm />
                            <div className="text-center mt-4">
                                <p className="mb-2">¿Ya tienes cuenta?</p>
                                <a href="/login" className="btn btn-outline-success">Inicia sesión aquí</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Textura final como en Home */}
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

export default Registro;

