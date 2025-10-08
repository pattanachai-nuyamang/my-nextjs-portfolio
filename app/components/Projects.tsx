import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "“Joyfulwait”",
    description:
      "JoyfulWait provides a queue management for restaurants, allowing customers to reserve their place in line, receive notifications about their queue status, and plan their dining experience ahead of time. Restaurant owners can view, manage, and update reservations with ease.",
    image: "/Joyfulwait.jpg", // รูปภาพผลงาน
    liveUrl:
      "https://www.canva.com/design/DAGBFTvrhU4/lIjj5_0Miz0JQpIcM35Wgw/edit?utm_content=DAGBFTvrhU4&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
  },
  {
    title: 'Trainee on "TAC(Toyota)"',
    description:
      "Support 3 project working on Figma , Power App and iot project (Arduino board)",
    image: "/Tac.jpg",
    liveUrl:
      "https://www.canva.com/design/DAGYloZtBKk/IB49nzk-HKf2-JVWi_d_yw/edit?utm_content=DAGYloZtBKk&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
  },
  {
    title: 'Trainee on "Depthfirst"',
    description: "Support the real customer project of the government",
    image: "/Depthfirst.jpg",
    liveUrl: "https://www.depthfirst.co.th/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Work Experience
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
            >
              <div className="relative w-full h-56">
                {" "}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill 
                  className="object-cover" 
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gray-800">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex justify-between">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    View Live
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
