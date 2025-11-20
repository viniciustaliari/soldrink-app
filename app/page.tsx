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
            <p>Las uvas se cultivan y se cosechan en su punto justo de madurez, cuando el equilibrio entre azúcar y acidez es óptimo.</p>
          </div>
          <Image className="flecha" src="/img/flecha.png" alt="Nosotros" width={50} height={50} />
        </div>
        <div className="sobre-nosotros-item">
          <div className="sobre-nosotros-contenido">
            <Image  src="/img/barril.png" alt="Nosotros" width={150} height={100} />
            <p>El mosto fermenta y luego el vino reposa en barriles, donde la madera aporta aromas y suaviza su carácter.</p>
          </div>
          <Image className="flecha" src="/img/flecha.png" alt="Nosotros" width={50} height={50} />
        </div>
        <div className="sobre-nosotros-item">
          <div className="sobre-nosotros-contenido">
            <Image  src="/img/vino.png" alt="Nosotros" width={140} height={100} />
            <p>Se filtra, se embotella y se distribuye, llegando finalmente a tiendas y mesas donde se disfruta.</p>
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
            <h2>Mimosa</h2>
            <p>Nuestra mimosa es una mezcla ligera de jugo de naranja y vino espumoso, con un carácter fresco y burbujeante que la hace ideal para brindis y brunch.</p>
          </div>
        </div>

        <div className="producto producto-dos">
          <div className="producto-info">
            <h2>Sangría</h2>
            <p>Nuestra sangría es una combinación de vino con frutas y un toque dulce, ofreciendo un perfil refrescante y festivo perfecto para compartir.</p>
          </div>
          <div className="producto-imagen">
            <Image src="/img/prod-des-2.png" alt="Producto 2" width={300} height={200} />
          </div>
        </div>

        <div className="producto producto-uno">
          <div className="producto-imagen">
            <Image src="/img/prod-des-1.png" alt="Producto 2" width={300} height={200} />
          </div>
          <div className="producto-info">
            <h2>Vermouth</h2>
            <p>Nuestro vermouth es un vino infusionado con hierbas y especias, con aromas complejos y un sabor equilibrado, pensado para disfrutar en la hora del aperitivo.</p>
          </div>
        </div>

        <div className="producto producto-dos">
          <div className="producto-info">
            <h2>Vino dulce</h2>
            <p>Nuestro vino dulce es un vino suave con matices de fruta madura y un dulzor agradable, ideal para acompañar postres o momentos de calma.</p>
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
          <a href="https://maps.app.goo.gl/Mryh6t1b3t826Le4A" 
                      target="_blank" 
                      rel="noopener noreferrer">
            <p className="boton-visitanos">Visítenos</p>
          </a>
        </div>
      </section>
      <Contacto/>
    </main>
  );
}
