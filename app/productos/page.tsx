import Link from "next/link";
import Hero from "../UI/hero/Hero";
import MenuBar from "../UI/menubar/MenuBar";
import styles from "./productos.module.css";
import Image from "next/image";
import Contacto from "../UI/formularioContacto/Contacto";
import Catalogo from "../UI/catalogo/Catalogo";

export default function Productos() {
  return (
    <main>
      <MenuBar />
      <Hero />
      <section className="flex font-bold flex-wrap">

        <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_rosa +" "+ styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10" + " " +styles.texto_gris}>CATALOGO</h5>
        <div className="flex justify-center py-20">
          <img
            src="/img/mimosa.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado + " " + styles.img_mimosa}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_gris}>MIMOSA</p>
        <div id="btn-details" className={"flex items-center" + " " + styles.cont_arrow}>
          <a className={"text-2xl font-bold ps-10 cursor-pointer" + " " + styles.texto_gris} href="#mimosa_orange">MORE DETAILS</a>
          <img className={"cursor-pointer" + " " + styles.arrow} src="/img/arrow.svg" alt="" width="50" />
        </div>
        </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_amarillo +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10" + " " +styles.texto_gris}>&nbsp;</h5>
        <div className="flex justify-center py-20">
          <img
            src="/img/sangria.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_gris}>SANGRÍA</p>
        <div id="btn-details" className={"flex items-center" + " " + styles.cont_arrow}>
          <a className={"text-2xl font-bold ps-10 cursor-pointer" + " " + styles.texto_gris} href="#mimosa_lemon">MORE DETAILS</a>
          <img className={"cursor-pointer" + " " + styles.arrow} src="/img/arrow.svg" alt="" width="50" />
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_verde +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"}>&nbsp;</h5>
        <div className="flex justify-center py-20">
          <img
            src="/img/vermouth.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_blanco}>VERMOUTH</p>
        <div id="btn-details" className={"flex items-center" + " " + styles.cont_arrow}>
          <a className={"text-2xl font-bold ps-10 cursor-pointer" + " " + styles.texto_blanco} href="#white_wine">MORE DETAILS</a>
          <img className={"cursor-pointer" + " " + styles.arrow} src="/img/arrow.svg" alt="" width="50" />
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_azul +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"}>&nbsp;</h5>
        <div className="flex justify-center py-20">
          <img
            src="/img/dulce.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_blanco}>VINO DULCE</p>
        <div id="btn-details" className={"flex items-center" + " " + styles.cont_arrow}>
          <a className={"text-2xl font-bold ps-10 cursor-pointer" + " " + styles.texto_blanco} href="#red_wine">MORE DETAILS</a>
          <img className={"cursor-pointer" + " " + styles.arrow} src="/img/arrow.svg" alt="" width="50" />
        </div>
      </div>
      </section>
      




      <section className="flex font-bold flex-wrap">

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_rosa +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10" + " " +styles.texto_gris} id="mimosa_orange">DETALLES</h5>
        <div className="py-20 flex flex-col pe-10 justify-center">
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_gris}>MIMOSA</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_gris}>
            LA MIMOSA ES UN CÓCTEL FRESCO Y ELEGANTE 
            QUE MEZCLA JUGO DE NARANJA CON VINO ESPUMOSO, 
            OFRECIENDO UN SABOR CÍTRICO, SUAVE Y BURBUJANTE, 
            IDEAL PARA CELEBRACIONES Y BRUNCH.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>11%</p>

        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4 pe-10" + " " + styles.bg_amarillo +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10" + " " +styles.texto_gris} id="mimosa_lemon">DETALLES</h5>
        <div className="py-20 flex flex-col pe-10 justify-center">
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_gris}>SANGRÍA</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_gris}>
            LA SANGRÍA ES UNA BEBIDA AROMÁTICA Y VIBRANTE ELABORADA CON VINO,
             FRUTAS FRESCAS Y UN TOQUE DE DULZOR, QUE OFRECE UN SABOR 
             REFRESCANTE E INTENSO, PERFECTA PARA COMPARTIR EN MOMENTOS FESTIVOS.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>11%</p>
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_verde +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"} id="white_wine">DETALLES</h5>
        <div className="py-20 flex flex-col pe-10 justify-center">
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_blanco}>VERMOUTH</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_blanco}>
            EL VERMOUTH ES UNA BEBIDA AROMÁTICA Y ELEGANTE 
            A BASE DE VINO MACERADO CON HIERBAS Y ESPECIAS, 
            DE SABOR COMPLEJO Y EQUILIBRADO, IDEAL PARA APERITIVOS Y MOMENTOS SOFISTICADOS.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>11%</p>

        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_azul +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"} id="red_wine">DETALLES</h5>
        <div className="py-20 flex flex-col pe-10 justify-center">
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_blanco}>VINO DULCE</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_blanco}>
            EL VINO DULCE ES UNA BEBIDA SUAVE Y AROMÁTICA CON NOTAS 
            INTENSAS DE FRUTA MADURA, DE SABOR ATERCIOPELADO Y AZUCARADO, 
            PERFECTO PARA POSTRES Y MOMENTOS DE DISFRUTE TRANQUILO.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>11%</p>

        </div>
      </div>
      </section>


      <Catalogo/>
      <Contacto/>
    </main>
  );
}
