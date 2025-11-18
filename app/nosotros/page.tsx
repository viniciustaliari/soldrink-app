import Link from "next/link"
import Hero from "../UI/hero/Hero";
import MenuBar from ".././UI/menubar/MenuBar";
import styles from "./nosotros.module.css"
import Image from "next/image";
import Contacto from "../UI/formularioContacto/Contacto";

export default function Nosotros() {
    return (
        <main>
            <MenuBar />
            <Hero />
            <section className={styles.MainNosotros}>
                <section className={styles.TextNosotros}>
                    <h4>
                        Soldrink es la marca elegida por nuestra familia como el buque insignia de una nueva 
                        generación de productos que responde a las tendencias del mercado actual: bebidas de 
                        baja graduación, frescas, alegres, modernas y ligeras.
                    </h4>
                    <img 
                        src="/img/nosotros.png" 
                        alt="Nosotros Image 1"
                        width={400}
                        height={400}
                    />
                </section>
                <section className={styles.TextHistoria}>
                    <h3>Nuestra Historia</h3>
                    <p>
                        Nuestra historia familiar se remonta al año 1852, cuando nuestros antepasados c
                        omenzaron a destilar aguardientes. En 1886 culminó aquella primera etapa, dando 
                        paso, hacia 1918, a la construcción de una por entonces modernísima bodega, 
                        dedicada a la elaboración de <strong>vinos blancos, tintos y rosados</strong>.
                    </p>
                    <img
                        src="/img/historia.png" 
                        alt="Nosotros Image 1"
                        className={styles.img_dest}
                    />
                </section>
                <section className={styles.TextNosotros + " " + styles.TextEspecializacion}>
                    <Image
                        src="/img/bodega_2.png" 
                        alt="Nosotros Image 1"
                        width={400}
                        height={400}
                    />
                    <h4>
                        Desde entonces, hemos evolucionado constantemente, incorporando tecnología de última 
                        generación y técnicas innovadoras que nos han permitido especializarnos en la fabricación 
                        de sangrías y bebidas a base de vino.
                    </h4>
                    
                </section>
                <section className={styles.TextNosotros + " " + styles.TextEspecializacion2}>
                    <h4>
                        Desde entonces, hemos evolucionado constantemente, incorporando tecnología de última 
                        generación y técnicas innovadoras que nos han permitido especializarnos en la fabricación 
                        de sangrías y bebidas a base de vino.
                    </h4>
                    <Image 
                        src="/img/bodega_3.png" 
                        alt="Nosotros Image 1"
                        width={400}
                        height={400}
                    />
                </section>
                <section className={styles.TextHistoria}>
                    <h3>Donde estamos</h3>
                    <Image 
                        src="/img/donde.png" 
                        alt="Nosotros Image 1"
                        width={400}
                        height={400}
                    />
                    <p>
                       Nuestra sede productiva, ubicada en el corazón de La Mancha, la mayor zona de producción vinícola 
                       del mundo, nos brinda acceso a más de <strong>2.000 millones de litros de vino de producción media anual</strong>. 
                       De ellos, seleccionamos lo mejor de lo mejor para incorporar a cada uno de nuestros productos.
                    </p>
                </section>
                <section className={styles.TextHistoria}>
                    <Image 
                        src="/img/donde2.png" 
                        alt="Nosotros Image 1"
                        width={400}
                        height={400}
                    />
                    <p>
                       Contamos además con una sede exportadora en Madrid, que nos permite mantener una comunicación fluida 
                       y permanente con los diferentes países importadores de nuestros elaborados.
                    </p>
                </section>
                <section className={styles.TextNosotros + " " + styles.centrado}>
                    <h4>
                        En Soldrink, tradición y modernidad se combinan para ofrecer bebidas
                         pensadas para disfrutar, compartir y celebrar cada momento.
                    </h4>
                </section>
            </section>
            <Contacto/>
        </main>
    )
}