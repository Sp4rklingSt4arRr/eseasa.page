export default function Jobs() {
  return (
    <section className="container">
      <h2>Bolsa de Trabajo</h2>

      <form className="form">
        <input type="text" placeholder="Nombre completo" />
        <input type="email" placeholder="Correo electrónico" />
        <input type="file" />
        <button>Enviar solicitud</button>
      </form>
    </section>
  );
}
