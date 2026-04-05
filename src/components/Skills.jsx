import { useSite } from "../contexts/SiteContext";
import data from "../data/data";

function Skills() {
  const { language } = useSite();
  const skills = data[language].skills;
  const title = data[language].skillsTitle;

  return (
    <section className="py-16 px-4">
      <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            <span className="text-2xl">{skill.icon}</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
