import Style from './hero.module.css';

export default function Hero() {
  return (
    <section className={Style.contenedorVideo}>
        <video src="/videos/video2.mp4" autoPlay loop className={Style.videoHero}></video>
        <h1 className={Style.textoSoldrink}>SOL<span>DRINK</span></h1>
    </section>
  );
}