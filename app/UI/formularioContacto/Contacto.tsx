import Style from './Contacto.module.css';
import Image from "next/image";

export default function Contacto() {
  return (
    <section className={Style.contactoSection}>
        <div className={Style.logoContainer}>
            <p className={Style.logo}>SOL<span>DRINK</span></p>
        </div>
        <div className={Style.formularioContacto}>
            <form action="" id='formulario'>
                <label>Contáctanos</label>
                <input type="text" id="nombre" name="nombre" placeholder='Nombre'/>
                <input type="email" id="email" name="email" placeholder='Email'/>
                <input type="text" id="asunto" name="asunto" placeholder='Asunto'/>
                <textarea id="mensaje" name="mensaje" placeholder='Mensaje'></textarea>
                <button type="submit" className={Style.boton}>Contactar</button>
            </form>
            <Image src="/img/loco_contacto.png" alt="Contacto" width={400} height={300} />
        </div>
    </section>
  );
}