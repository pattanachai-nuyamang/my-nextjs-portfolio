import { FaReact, FaNodeJs, FaDatabase, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const skills = [
  { icon: <FaReact size={48} className="text-sky-500" />, name: 'React' },
  { icon: <SiNextdotjs size={48} className="text-black" />, name: 'Next.js' },
  { icon: <SiTypescript size={48} className="text-blue-500" />, name: 'TypeScript' },
  { icon: <FaNodeJs size={48} className="text-green-500" />, name: 'Node.js' },
  { icon: <SiTailwindcss size={48} className="text-teal-400" />, name: 'Tailwind CSS' },
  { icon: <FaHtml5 size={48} className="text-orange-500" />, name: 'HTML5' },
  { icon: <FaCss3Alt size={48} className="text-blue-600" />, name: 'CSS3' },
  { icon: <FaDatabase size={48} className="text-gray-700" />, name: 'SQL/NoSQL' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">My Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-2">
              {skill.icon}
              <p className="mt-4 text-lg font-semibold text-gray-700">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;