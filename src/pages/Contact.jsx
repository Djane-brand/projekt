function Contact() {
  return (
    <main className="contacts">
      <div className="contacts_text">
        <h1>K<span className="span_englebert">o</span>nta<span className="span_englebert">k</span>ty</h1>
        <p>Obchodní název: Djané</p>
        <p>Telefonní číslo: 111 222 333</p>
        <p>E-mail: djane@gmail.com</p>
        <p>Fyzická adresa: Shrekova bažina 67 , 280 02 , Czechia</p>
      </div>
      <img className="contacts_mail" src="/images/shapes/envelope.png" alt="" />
      <img className="contacts_phone" src="/images/shapes/phone.png" alt="" />
    </main>
  );
}

export default Contact;