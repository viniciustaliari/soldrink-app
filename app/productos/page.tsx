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
            src="/img/vino_tinto.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_gris}>ORANGE MIMOSA</p>
        <div id="btn-details" className={"flex items-center" + " " + styles.cont_arrow}>
          <a className={"text-2xl font-bold ps-10 cursor-pointer" + " " + styles.texto_gris} href="#mimosa_orange">MORE DETAILS</a>
          <img className={"cursor-pointer" + " " + styles.arrow} src="/img/arrow.svg" alt="" width="50" />
        </div>
        </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_amarillo +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10" + " " +styles.texto_gris}>CATALOGO</h5>
        <div className="flex justify-center py-20">
          <img
            src="/img/vino_tinto.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_gris}>ORANGE MIMOSA</p>
        <div id="btn-details" className={"flex items-center" + " " + styles.cont_arrow}>
          <a className={"text-2xl font-bold ps-10 cursor-pointer" + " " + styles.texto_gris} href="#mimosa_lemon">MORE DETAILS</a>
          <img className={"cursor-pointer" + " " + styles.arrow} src="/img/arrow.svg" alt="" width="50" />
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_verde +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"}>CATALOGO</h5>
        <div className="flex justify-center py-20">
          <img
            src="/img/vino_tinto.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_blanco}>ORANGE MIMOSA</p>
        <div id="btn-details" className={"flex items-center" + " " + styles.cont_arrow}>
          <a className={"text-2xl font-bold ps-10 cursor-pointer" + " " + styles.texto_blanco} href="#white_wine">MORE DETAILS</a>
          <img className={"cursor-pointer" + " " + styles.arrow} src="/img/arrow.svg" alt="" width="50" />
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_azul +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"}>CATALOGO</h5>
        <div className="flex justify-center py-20">
          <img
            src="/img/vino_tinto.png"
            alt="Nosotros Image 1"
            className={styles.image_prod_destacado}
          />
        </div>
        <p className={"text-2xl font-bold ps-10 pt-10" + " " + styles.texto_blanco}>ORANGE MIMOSA</p>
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
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_gris}>ORANGE MIMOSA</p>
          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>MIMOSA DE NARANJA</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_gris}>LOS CALDOS PRESENTAN LAS CUALIDADES
            ORGÁNICAS PROPIAS DE LOS VINOS
            TRADICIONALES DE LA ZONA, EN CUANTO A COLOR,
            AROMA Y SABOR, CON ASPECTO
            LIMPIO Y ADECUADO EQUILIBRIO.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>11%</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>ACIDEZ TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>4 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>ACIDEZ VOLÁTIL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>0,8 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>VOL. ANHÍDRIDO SULFUROSO TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>120 mg./l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>AZÚCARES REDUCTORES</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>5gr/l</p>
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4 pe-10" + " " + styles.bg_amarillo +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10" + " " +styles.texto_gris} id="mimosa_lemon">DETALLES</h5>
        <div className="py-20 flex flex-col pe-10 justify-center">
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_gris}>ORANGE MIMOSA</p>
          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>MIMOSA DE NARANJA</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_gris}>LOS CALDOS PRESENTAN LAS CUALIDADES
            ORGÁNICAS PROPIAS DE LOS VINOS
            TRADICIONALES DE LA ZONA, EN CUANTO A COLOR,
            AROMA Y SABOR, CON ASPECTO
            LIMPIO Y ADECUADO EQUILIBRIO.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>11%</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>ACIDEZ TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>4 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>ACIDEZ VOLÁTIL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>0,8 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>VOL. ANHÍDRIDO SULFUROSO TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>120 mg./l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_gris}>AZÚCARES REDUCTORES</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_gris}>5gr/l</p>
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_verde +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"} id="white_wine">DETALLES</h5>
        <div className="py-20 flex flex-col pe-10 justify-center">
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_blanco}>ORANGE MIMOSA</p>
          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>MIMOSA DE NARANJA</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_blanco}>LOS CALDOS PRESENTAN LAS CUALIDADES
            ORGÁNICAS PROPIAS DE LOS VINOS
            TRADICIONALES DE LA ZONA, EN CUANTO A COLOR,
            AROMA Y SABOR, CON ASPECTO
            LIMPIO Y ADECUADO EQUILIBRIO.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>11%</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>ACIDEZ TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>4 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>ACIDEZ VOLÁTIL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>0,8 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>VOL. ANHÍDRIDO SULFUROSO TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>120 mg./l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>AZÚCARES REDUCTORES</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>5gr/l</p>
        </div>
      </div>

      <div className={"w-full md:w-1/2 xl:w-1/4" + " " + styles.bg_azul +" " + styles.cont_prods}>
        <h5 className={"text-2xl py-10 ps-10"} id="red_wine">DETALLES</h5>
        <div className="py-20 flex flex-col pe-10 justify-center">
          <p className={"text-3xl font-bold ps-10" + " " + styles.texto_blanco}>ORANGE MIMOSA</p>
          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>MIMOSA DE NARANJA</p>
          <p className={"text-1xl ps-10 py-10 font-light" + " " + styles.texto_blanco}>LOS CALDOS PRESENTAN LAS CUALIDADES
            ORGÁNICAS PROPIAS DE LOS VINOS
            TRADICIONALES DE LA ZONA, EN CUANTO A COLOR,
            AROMA Y SABOR, CON ASPECTO
            LIMPIO Y ADECUADO EQUILIBRIO.
          </p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>GRADUACIÓN ALCOHÓLICA</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>11%</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>ACIDEZ TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>4 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>ACIDEZ VOLÁTIL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>0,8 gr/l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>VOL. ANHÍDRIDO SULFUROSO TOTAL</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>120 mg./l</p>

          <p className={"text-xl ps-10 font-light" + " " + styles.texto_blanco}>AZÚCARES REDUCTORES</p>
          <p className={"text-xl font-bold ps-10 pb-10" + " " + styles.texto_blanco}>5gr/l</p>
        </div>
      </div>
      </section>


      <Catalogo/>
      <Contacto/>
    </main>
  );
}
