import "./estilo.css"
import { useState } from "react";
import { Link, Routes, Route } from "react-router";

function Cartilla(props) {
    return (
        <div className="cartilla">
            <img src="./public/santa.jpg" alt={props.titulo} />
            <h3>{props.titulo}</h3>
            <p>{props.descripcion}</p>
        </div>
    );
}

function Inicio() {
    return (
        <div>
            <h2>Bienvenidos a la Navidad</h2>
            <p>Navidad es una época para compartir con nuestra familia y amigos, disfrutar de momentos especiales y celebrar juntos.</p>
            <div className="tarjetas">
                <Cartilla titulo="Árbol de Navidad" descripcion="El árbol es uno de los símbolos más importantes de la Navidad."/>

                <Cartilla titulo="Regalos navideños" descripcion="Los regalos representan cariño y generosidad."/>
            </div>
        </div>
    );
}

function Carrusel() {
    return (
        <div>
            <h2>Carrusel navideño</h2>

            <div id="navidad" className="carousel slide" data-bs-ride="carousel">

                <div className="carousel-inner">

                    <div className="carousel-item active">
                        <img src="./public/te-decimos-que-debe-llevar_0_20_958_596.jpg" className="d-block w-100" alt="Navidad" />
                    </div>

                    <div className="carousel-item">
                        <img src="./public/santa.jpg" className="d-block w-100" alt="Navidad" />
                    </div>

                    <div className="carousel-item">
                        <img src="./public/salon-de-la-casa-de-navidad-de-el-mueble-para-el-resumen_41f1c653_241125123511_900x900.webp" className="d-block w-100" alt="Navidad" />
                    </div>

                </div>

                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#navidad"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon"></span>
                </button>

                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#navidad"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon"></span>
                </button>

            </div>
        </div>
    );
}

function Galeria() {
    return (
        <div>
            <h2>Galería </h2>
            <div className="galeria">
                <img src="./public/cena.jpg" alt="Navidad" />
                <img src="./public/regalos.jpg" alt="Navidad" />
                <img src="./public/salon-de-la-casa-de-navidad-de-el-mueble-para-el-resumen_41f1c653_241125123511_900x900.webp" alt="Navidad" />
                <img src="./public/salon-de-la-casa-de-navidad-de-el-mueble-para-el-resumen_41f1c653_241125123511_900x900.webp" alt="Navidad" />
                <img src="./public/santa.jpg" alt="Navidad" />
                <img src="./public/te-decimos-que-debe-llevar_0_20_958_596.jpg" alt="Navidad" />
            </div>
        </div>
    );
}

function Interactivo() {
    const [mensaje, setMensaje] = useState(false);
    return (
        <div>
            <h2>Mensaje navideño</h2>

            <p>Presiona el botón para descubrir un mensaje.</p>

            <button onClick={() => setMensaje(!mensaje)}>
                Mostrar mensaje
            </button>

            {mensaje && (
                <h3>¡Feliz Navidad!  Que tengas unas lindas fiestas y disfrute tu paneton</h3>
            )}

        </div>
    );
}

function Tradicion(props) {
    return (
        <div className="tradicion">
            <h3>{props.titulo}</h3>
            <p>{props.descripcion}</p>
        </div>
    );
}

function Libre() {
    return (
        <div>
            <h2>Tradiciones navideñas</h2>
            <Tradicion titulo="Cena navideña" descripcion="Compartir una deliciosa cena con nuestra familia."/>
            <Tradicion titulo="Decoración" descripcion="Adornar nuestro hogar con luces y colores."/>
            <Tradicion titulo="Regalos" descripcion="Intercambiar regalos con nuestros seres queridos."/>
        </div>
    );
}

export default function Principal() {
    return (
        <div className="sitio">

            {/* TITULO */}
            <header>
                <h1>Navidad en familia</h1>
                <p>Una epoca para compartir y disfrutar</p>
            </header>


            {/* MENU */}
            <nav>
                <ul>
                    <li><Link to="/">Inicio</Link></li>
                    <li><Link to="/carrusel">Carrusel</Link></li>
                    <li><Link to="/galeria">Galeria</Link></li>
                    <li><Link to="/interactivo">Interactivo</Link></li>
                    <li><Link to="/libre">Tradiciones</Link></li>
                </ul>
            </nav>

            <div className="estructura">

                <main>
                    <Routes>
                        <Route path="/" element={<Inicio />} />
                        <Route path="/carrusel" element={<Carrusel />} />
                        <Route path="/galeria" element={<Galeria />} />
                        <Route path="/interactivo" element={<Interactivo />} />
                        <Route path="/libre" element={<Libre />} />
                    </Routes>
                </main>
                <aside>
                    <h3>Redes sociales</h3>
                    <a href="https://www.facebook.com/?locale=es_LA">Facebook</a>
                    <a href="https://www.instagram.com/">Instagram</a>
                    <a href="https://www.tiktok.com/es/">TikTok</a>
                </aside>
            </div>

            <footer>
                <p>Diseñado por: Wily Aaron Quispe Alanoca, web2 2026</p>
            </footer>

        </div>
    );
}
