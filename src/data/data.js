const data = {
  tr: {
    hero: {
      greeting: "Merhaba 👋",
      name: "Ben Ali Berk Soysal.",
      title: "Full Stack Developer",
      bio: "Workintech'te Full Stack Development eğitimi alıyorum. Modern web teknolojileriyle yenilikçi çözümler üretmeyi, özellikle React ve yapay zeka entegrasyonlu uygulamalar geliştirmeyi seviyorum.",
      githubText: "GitHub",
      linkedinText: "LinkedIn",
    },
    skills: [
      { name: "JavaScript", icon: "🟨" },
      { name: "React", icon: "⚛️" },
      { name: "React Native", icon: "📱" },
      { name: "Node.js", icon: "🟩" },
      { name: "Electron", icon: "💻" },
      { name: "Firebase", icon: "🔥" },
      { name: "Tailwind CSS", icon: "🎨" },
      { name: "Git / GitHub", icon: "🔧" },
      { name: "REST API", icon: "🔗" },
      { name: "Gemini API", icon: "🤖" },
      { name: "HTML5 / CSS3", icon: "🌐" },
      { name: "Redux", icon: "🔮" },
    ],
    skillsTitle: "Yeteneklerim",
    profile: {
      title: "Profil",
      basicInfoTitle: "Temel Bilgiler",
      aboutTitle: "Hakkımda",
      birthDate: { label: "Doğum Tarihi", value: "03.01.2001" },
      city: { label: "İkamet Şehri", value: "Sinop, Türkiye" },
      education: {
        label: "Eğitim Durumu",
        value: "Workintech, Full Stack Development",
      },
      role: { label: "Tercih Edilen Rol", value: "Frontend, Full Stack" },
      about:
        "Workintech'te Full Stack Development eğitimi alıyorum. Modern web teknolojileriyle yenilikçi çözümler üretmeyi, özellikle React ve yapay zeka entegrasyonlu uygulamalar geliştirmeyi seviyorum. Kod yazarken temiz mimari ve kullanıcı deneyimi her zaman önceliğim.",
    },
    projects: [
      {
        id: 1,
        title: "Desktop AI Assistant",
        description:
          "Gemini API entegrasyonu ile geliştirilmiş, günlük görevleri hızlandıran masaüstü yapay zeka asistanı.",
        technologies: ["Electron", "React", "Gemini API"],
        github: "",
        site: "",
      },
      {
        id: 2,
        title: "İSG Digital Platform",
        description:
          "İş Sağlığı ve Güvenliği firmaları için tasarlanmış; dijital evrak yönetimi, KEP entegrasyonu ve dijital zaman damgası özellikleri barındıran bulut tabanlı platform.",
        technologies: ["React", "Node.js", "Tailwind"],
        github: "",
        site: "",
      },
      {
        id: 3,
        title: "Business Cost Calculator",
        description:
          "Bir doğalgaz firmasının malzeme maliyetlerini hesaplaması ve müşterilere hızlı teklif oluşturabilmesi için geliştirilen masaüstü yazılım.",
        technologies: ["Electron", "JavaScript", "CSS"],
        github: "",
        site: "",
      },
      {
        id: 4,
        title: "AI Daily Couples App",
        description:
          "Çiftler için tasarlanmış, her gün yapay zeka destekli yeni bir soru üreten ve cevapları eşzamanlı senkronize eden mobil uygulama.",
        technologies: ["React Native", "Firebase", "Gemini API"],
        github: "",
        site: "",
      },
    ],
    projectsTitle: "Projelerim",
    footer: {
      message: "Bir sonraki projenizde birlikte çalışalım.",
      email: "aliberksysal19@gmail.com",
      github: "https://github.com/aliberksoysal-glitch",
    },
  },
  en: {
    hero: {
      greeting: "Hello 👋",
      name: "I'm Ali Berk Soysal.",
      title: "Full Stack Developer",
      bio: "I'm currently pursuing Full Stack Development training at Workintech. I enjoy building innovative solutions with modern web technologies — especially React and AI-integrated applications.",
      githubText: "GitHub",
      linkedinText: "LinkedIn",
    },
    skills: [
      { name: "JavaScript", icon: "🟨" },
      { name: "React", icon: "⚛️" },
      { name: "React Native", icon: "📱" },
      { name: "Node.js", icon: "🟩" },
      { name: "Electron", icon: "💻" },
      { name: "Firebase", icon: "🔥" },
      { name: "Tailwind CSS", icon: "🎨" },
      { name: "Git / GitHub", icon: "🔧" },
      { name: "REST API", icon: "🔗" },
      { name: "Gemini API", icon: "🤖" },
      { name: "HTML5 / CSS3", icon: "🌐" },
      { name: "Redux", icon: "🔮" },
    ],
    skillsTitle: "My Skills",
    profile: {
      title: "Profile",
      basicInfoTitle: "Basic Information",
      aboutTitle: "About Me",
      birthDate: { label: "Date of Birth", value: "01/03/2001" },
      city: { label: "City", value: "Sinop, Turkey" },
      education: {
        label: "Education",
        value: "Workintech, Full Stack Development",
      },
      role: { label: "Preferred Role", value: "Frontend, Full Stack" },
      about:
        "I'm currently enrolled in the Full Stack Development program at Workintech. I love crafting innovative solutions using modern web technologies — particularly React and AI-powered applications. Clean architecture and an excellent user experience are always my top priorities when writing code.",
    },
    projects: [
      {
        id: 1,
        title: "Desktop AI Assistant",
        description:
          "A desktop AI assistant powered by Gemini API integration, designed to accelerate everyday tasks and boost productivity.",
        technologies: ["Electron", "React", "Gemini API"],
        github: "",
        site: "",
      },
      {
        id: 2,
        title: "OHS Digital Platform",
        description:
          "A cloud-based platform designed for Occupational Health & Safety firms, featuring digital document management, registered e-mail (KEP) integration, and digital timestamping.",
        technologies: ["React", "Node.js", "Tailwind"],
        github: "",
        site: "",
      },
      {
        id: 3,
        title: "Business Cost Calculator",
        description:
          "A desktop application developed for a natural gas company to calculate material costs and generate quick quotes for customers.",
        technologies: ["Electron", "JavaScript", "CSS"],
        github: "",
        site: "",
      },
      {
        id: 4,
        title: "AI Daily Couples App",
        description:
          "A mobile app designed for couples that generates a new AI-powered question each day and synchronizes answers in real time.",
        technologies: ["React Native", "Firebase", "Gemini API"],
        github: "",
        site: "",
      },
    ],
    projectsTitle: "My Projects",
    footer: {
      message: "Let's work together on your next product.",
      email: "aliberksysal19@gmail.com",
      github: "https://github.com/aliberksoysal-glitch",
    },
  },
};

export default data;
