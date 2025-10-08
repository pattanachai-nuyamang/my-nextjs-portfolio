const Hero = () => {
  return (
    <section id="home" className="h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center animate-fade-in-down">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900">
          Hi, I am <span className="text-blue-600">Pattanachai nuyamang</span>
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-gray-600">
          A Passionate Front-end Developer / Ux Designer
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-transform transform hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="/resume.pdf" // ใส่ไฟล์ Resume ของคุณในโฟลเดอร์ public
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition-transform transform hover:scale-105"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;