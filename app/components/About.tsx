import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">About Me</h2>
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/3 flex justify-center">
            <Image
              src="/profile.jpg" // นำรูปโปรไฟล์ของคุณไปไว้ที่โฟลเดอร์ public
              alt="Your Name"
              width={300}
              height={300}
              className="rounded-full shadow-2xl object-cover"
            />
          </div>
          <div className="md:w-2/3 text-lg text-gray-600 leading-relaxed">
            <p className="mb-4">
              Hello! I am a passionate developer with a love for creating beautiful and functional web applications. My journey into web development started back in 2021, and I have been hooked ever since.
            </p>
            <p className="mb-4">
              I specialize in front-end development using React and Next.js, but I am also comfortable working with back-end technologies like Node.js and databases. I am a quick learner and always eager to take on new challenges.
            </p>
            <p>
              When I am not coding, you can find me on Valorant, Playing some music, or exploring the latest tech trends.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;