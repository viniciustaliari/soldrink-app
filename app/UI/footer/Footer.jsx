import Style from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={Style.footer}>
      <div className={Style.content}>
        <p>
        </p>
        <p><a href="mailto:soldrink.exports@gmail.com">soldrink.exports@gmail.com</a></p>
        <p><a href="tel:+34685744273">+34 685744273</a></p>
      </div>
    </footer>
  );
}
