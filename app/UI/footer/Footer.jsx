import Style from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={Style.footer}>
      <div className={Style.content}>
        <p>
          <a 
            href="https://maps.app.goo.gl/Mryh6t1b3t826Le4A" 
            target="_blank" 
            rel="noopener noreferrer"
            className={Style.link}
          >
            Bodega Conde De Alba S.A – Madrid, España
          </a>
        </p>
        <p>soldrink.exports@gmail.com</p>
        <p>+34 600 123 456</p>
      </div>
    </footer>
  );
}
