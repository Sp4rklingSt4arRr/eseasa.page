import emailjs from "emailjs-com";
import Mapa from "./Mapa";
export default function Contact() {
  function sendEmail(e) {
    e.preventDefault();

    emailjs.sendForm(
      "service_wr636hm",
      "template_86jlihor",
      e.target,
      "t0h-MRrKONAUSXuWU"
    )
    .then(
      (result) => {
        console.log("Mensaje enviado:", result.text);
      },
      (error) => {
        console.log("Error:", error.text);
      }
    );
  }

  return (
    <section className="container">
      <h2>Contacto</h2>
      
      <div className="contact-info">
        <div className="contact-box">
          <h3>✉️ Email</h3>
          <p>contacto@eseasa.com.mxr.</p>
        </div>

        <div className="contact-box">
          <h3>📞 Teléfono</h3>
          <p>+52 (938) 123-4567</p>
        </div>

        <div className="contact-box">
          <h3>📍Direccion</h3>
          <p>Congregación Anáhuac Km 18.7, 92035 Ver</p>
        </div>
      </div>

     
      <Mapa />

     
      <form className="form" onSubmit={sendEmail}>
        <input type="text" name="name" placeholder="Correo electronico" required />
        <input type="email" name="email" placeholder="Nombre" required />
        <input type="tel" name="phone" placeholder="Teléfono" />
        <textarea name="message" rows="5" placeholder="Mensaje" required></textarea>
        <button type="submit">Enviar Mensaje</button>
      </form>
    </section>
  );
}
