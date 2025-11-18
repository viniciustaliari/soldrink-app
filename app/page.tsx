import Image from "next/image";
import Link from "next/link";
import Hero from "./UI/hero/Hero";
import MenuBar from "./UI/menubar/MenuBar";
import Contacto from "./UI/formularioContacto/Contacto";

export default function Home() {
  return (
    <main>
      <MenuBar />
      <Hero />
      <section className="sobre-nosotros">
        <div className="sobre-nosotros-item">
          <div className="sobre-nosotros-contenido">
            <Image  src="/img/esp.png" alt="Nosotros" width={200} height={100} />
            <p>Otra descripción breve, esta vez acompañada por una imagen que ha decidido ponerse al lado derecho.</p>
          </div>
          <Image className="flecha" src="/img/flecha.png" alt="Nosotros" width={50} height={50} />
        </div>
        <div className="sobre-nosotros-item">
          <div className="sobre-nosotros-contenido">
            <Image  src="/img/barril.png" alt="Nosotros" width={150} height={100} />
            <p>Otra descripción breve, esta vez acompañada por una imagen que ha decidido ponerse al lado derecho.</p>
          </div>
          <Image className="flecha" src="/img/flecha.png" alt="Nosotros" width={50} height={50} />
        </div>
        <div className="sobre-nosotros-item">
          <div className="sobre-nosotros-contenido">
            <Image  src="/img/vino.png" alt="Nosotros" width={140} height={100} />
            <p>Otra descripción breve, esta vez acompañada por una imagen que ha decidido ponerse al lado derecho.</p>
          </div>
        </div>
      </section>

      <section className="sobre-nosotros">
        <div className="linea-blanca"></div>
      </section>

      <section className="sobre-nosotros">
        <div className="sobre-nosotros-item sobre-nosotros-centrado">
          <div className="sobre-nosotros-texto">
          <h2>El sol en una botella</h2>
          <p>
            En SolDrink, nos apasiona ofrecer bebidas de la más alta calidad que
            deleiten a nuestros clientes. Nuestra misión es crear experiencias
            inolvidables a través de sabores excepcionales y un compromiso
            inquebrantable con la excelencia.
          </p>
        </div>
        <Image className="img-copas" src="/img/copas.png" alt="Sobre Nosotros" width={500} height={300} />
        </div>
      </section>

      <section className="productos-destacados">
        <h3 className="prod-des-title">Productos destacados</h3>
        <div className="producto producto-uno">
          <div className="producto-imagen">
            <Image src="/img/prod-des-1.png" alt="Producto 2" width={300} height={200} />
          </div>
          <div className="producto-info">
            <h2>Mimosa de Limón</h2>
            <p>Una breve descripción que explica por qué este producto merece existir entre los destacados.</p>
          </div>
        </div>

        <div className="producto producto-dos">
          <div className="producto-info">
            <h2>Mimosa de Naranja</h2>
            <p>Otra descripción breve, esta vez acompañada por una imagen que ha decidido ponerse al lado derecho.</p>
          </div>
          <div className="producto-imagen">
            <Image src="/img/prod-des-2.png" alt="Producto 2" width={300} height={200} />
          </div>
        </div>
      </section>

      <section className="sec-bodega">
        <div>
          <h2>Nuestra Bodega</h2>
          <p>
            En SolDrink, nuestra bodega es el corazón de nuestra operación. Aquí,
            almacenamos y cuidamos cada una de nuestras bebidas con la máxima
            atención al detalle. Nuestra bodega está diseñada para mantener las
            condiciones óptimas de temperatura y humedad, asegurando que cada
            producto conserve su frescura y sabor excepcionales.
          </p>
          <Link href="/">
            <p className="boton-visitanos">Visítenos</p>
          </Link>
        </div>
      </section>
      <Contacto/>
    </main>
  );
}
