import Style from './hero.module.css';
import ScrollButton from '../hero/ScrollButton';

export default function Hero() {
  const videos = [
    "/videos/video3.mp4",
    "/videos/video1.mp4",
    "/videos/video2.mp4",
    
  ];

  const randomVideo = videos[Math.floor(Math.random() * videos.length)];

  return (
    <section className={Style.contenedorVideo}>
        <video src={randomVideo} autoPlay loop className={Style.videoHero}></video>
        <h1 className={Style.textoSoldrink}>SOL<span>DRINK</span></h1>
        <ScrollButton />
    </section>
  );
}
