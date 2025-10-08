import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white bg-opacity-80 backdrop-blur-sm shadow-md z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
          Pattanachai nuyamang
        </Link>
        <div className="hidden md:flex space-x-6">
          <Link href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">About</Link>
          <Link href="#skills" className="text-gray-600 hover:text-blue-600 transition-colors">Skills</Link>
          <Link href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors">Projects</Link>
          <Link href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;