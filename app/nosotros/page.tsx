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
      <div className={styles.Container}>
        {/* Intro */}
        <section className={styles.Block}>
          <div className={styles.Row}>
            <div className={styles.ColText}>
              <h4 className={styles.Lead}>
                Soldrink es la marca elegida por nuestra familia como el buque
                insignia de una nueva generación de productos que responde a las
                tendencias del mercado actual: bebidas de baja graduación,
                frescas, alegres, modernas y ligeras.
              </h4>
            </div>

            <div className={styles.ColMedia}>
              <div className={styles.Media}>
                <Image
                  src="/img/nosotros.png"
                  alt="Soldrink - Nosotros"
                  fill
                  sizes="(max-width: 900px) 70vw, 360px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Historia */}
        <section className={styles.Block}>
          <header className={styles.Header}>
            <h3 className={styles.Title}>Nuestra Historia</h3>
          </header>

          <div className={styles.MediaWide}>
            <Image
              src="/img/historia.png"
              alt="Nuestra Historia"
              fill
              sizes="(max-width: 900px) 92vw, 1100px"
            />
          </div>

          <p className={styles.Body}>
            Nuestra historia familiar se remonta al año 1852, cuando nuestros
            antepasados comenzaron a destilar aguardientes. En 1886 culminó
            aquella primera etapa, dando paso, hacia 1918, a la construcción de
            una por entonces modernísima bodega, dedicada a la elaboración de{" "}
            <strong>vinos blancos, tintos y rosados</strong>.
          </p>
        </section>

        {/* Especialización 1 */}
        <section className={styles.Block}>
          <div className={`${styles.Row} ${styles.RowReverse}`}>
            <div className={styles.ColText}>
              <h4 className={styles.LeadSmall}>
                Desde entonces, hemos evolucionado constantemente, incorporando
                tecnología de última generación y técnicas innovadoras que nos
                han permitido especializarnos en la fabricación de sangrías y
                bebidas a base de vino.
              </h4>
            </div>

            <div className={styles.ColMedia}>
              <div className={styles.Media}>
                <Image
                  src="/img/bodega_2.png"
                  alt="Bodega - Producción"
                  fill
                  sizes="(max-width: 900px) 70vw, 360px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Especialización 2 */}
        <section className={styles.Block}>
          <div className={styles.Row}>
            <div className={styles.ColText}>
              <h4 className={styles.LeadSmall}>
                Desde entonces, hemos evolucionado constantemente, incorporando
                tecnología de última generación y técnicas innovadoras que nos
                han permitido especializarnos en la fabricación de sangrías y
                bebidas a base de vino.
              </h4>
            </div>

            <div className={styles.ColMedia}>
              <div className={styles.Media}>
                <Image
                  src="/img/bodega_3.png"
                  alt="Bodega - Innovación"
                  fill
                  sizes="(max-width: 900px) 70vw, 360px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Dónde estamos 1 */}
        <section className={styles.Block}>
          <header className={styles.Header}>
            <h3 className={styles.Title}>Dónde estamos</h3>
          </header>

          <div className={styles.MediaWide}>
            <Image
              src="/img/donde.png"
              alt="Dónde estamos - La Mancha"
              fill
              sizes="(max-width: 900px) 92vw, 1100px"
            />
          </div>

          <p className={styles.Body}>
            Nuestra sede productiva, ubicada en el corazón de La Mancha, la
            mayor zona de producción vinícola del mundo, nos brinda acceso a más
            de{" "}
            <strong>
              2.000 millones de litros de vino de producción media anual
            </strong>
            . De ellos, seleccionamos lo mejor de lo mejor para incorporar a
            cada uno de nuestros productos.
          </p>
        </section>

        {/* Dónde estamos 2 */}
        <section className={styles.Block}>
          <div className={styles.MediaWide}>
            <Image
              src="/img/donde2.jpeg"
              alt="Sede exportadora en Madrid"
              fill
              sizes="(max-width: 900px) 92vw, 1100px"
            />
          </div>

          <p className={styles.Body}>
            Contamos además con una sede exportadora en Madrid, que nos permite
            mantener una comunicación fluida y permanente con los diferentes
            países importadores de nuestros elaborados.
          </p>
        </section>

        {/* Cierre */}
        <section className={styles.Footer}>
          <h4 className={styles.Lead}>
            En Soldrink, tradición y modernidad se combinan para ofrecer bebidas
            pensadas para disfrutar, compartir y celebrar cada momento.
          </h4>
        </section>
      </div>
    </section>
            <Contacto/>
        </main>
    )
}