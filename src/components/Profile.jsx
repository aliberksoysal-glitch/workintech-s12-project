import { useSite } from "../contexts/SiteContext";
import data from "../data/data";

function Profile() {
  const { language } = useSite();
  const profile = data[language].profile;

  const infoItems = [
    profile.birthDate,
    profile.city,
    profile.education,
    profile.role,
  ];

  return (
    <section className="py-16 px-4">
      <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
        {profile.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            {profile.basicInfoTitle}
          </h3>
          <ul className="space-y-4">
            {infoItems.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700 last:border-0"
              >
                <span className="text-gray-500 dark:text-gray-400 font-medium">
                  {item.label}
                </span>
                <span className="text-gray-900 dark:text-white font-semibold">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            {profile.aboutTitle}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {profile.about}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Profile;
