import ContactForm from "../../components/ContactForm";

const ContactPage = () => {
  return (
    <main className="contact-page">

      <p className="contact-intro text-sm text-gray-500 mt-1">
          Feel free to contact us
          </p>
          
      {/* 📩 Formulario */}
      <div className="contact-form-panel p-4 rounded-xl shadow">
        <ContactForm />
      </div>
    </main>
  );
};

export default ContactPage;
