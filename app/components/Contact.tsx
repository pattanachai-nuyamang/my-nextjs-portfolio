import { FaLinkedin } from 'react-icons/fa'; 

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Get In Touch</h2>
        <p className="text-lg text-gray-600 mb-8">
          I am currently looking for new opportunities. Feel free to connect with me.
        </p>
        <a
          href="https://www.linkedin.com/in/pttnci/" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-8 py-4 bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:bg-blue-800 transition-colors"
        >
          <FaLinkedin className="mr-3 h-6 w-6" /> 
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Contact;