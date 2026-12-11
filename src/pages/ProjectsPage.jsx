import { useEffect, useState } from "react";

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Loading state
  const [currentPage, setCurrentPage] = useState(1);
  const [projectsPerPage, setProjectsPerPage] = useState(6);

  const fallbackImages = Array.from({ length: 10 }, (_, i) => `${import.meta.env.BASE_URL}/images/fallback_${i + 1}.jpg`);

  const hashStringToIndex = (str, max) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash) % max;
  };

  useEffect(() => {
    setLoading(true);

    const projectData = [
      {
        id: "ibm_clearbid_ai_agent",
        name: "ClearBid: AI asisted procurement",
        description:
          "Implemented an AI assisted procurement system for IBM SkillsBuild AI Experiential Learning Hackathon. Building AI service using IBM Bob and IBM watsonx Orchestrate",
        image: `${import.meta.env.BASE_URL}/images/clearbid.png`,
        tags: ["IBM", "AI", "agentic AI", "ReactJS", "NodeJS"],
        href: "https://github.com/buumu8/clearbid",
      },
      {
        id: "crypto_design_project",
        name: "Quantum-Safe Mobile Banking Architecture with AI- Driven Intrusion Detection",
        description:
          "Design a security centric system on the AI-Driven Intrusion Detection for PQC Networks scenario",
        image: `${import.meta.env.BASE_URL}/images/crypto.png`,
        tags: ["Cryptanalysis", "Security Design", "Applied Cryptography"],
        href: "https://drive.google.com/file/d/17Y3EwymFuMjjz8Rg6UmlYf8GNXSBjKUA/view?usp=sharing",
      },
      {
        id: "pentest_reports",
        name: "Penetration Test Report",
        description:
          "Hands-on penetration test labs proposal and full test reports for a fictional security company.",
        image: `${import.meta.env.BASE_URL}/images/pentest.png`,
        tags: ["PenTest", "Cybersecurity"],
        href: "https://drive.google.com/drive/folders/1r-wr-Ic1SdnFZ3gohXdLfLjY89IfukOH?usp=drive_link",
      },
      {
        id: "game_ai_fuzzy_race_track",
        name: "Game AI Fuzzy Race Track",
        description:
          "Implemented a fuzzy logic-based AI to navigate a race track in a game, demonstrating advanced AI techniques and real-time decision-making.",
        image: `${import.meta.env.BASE_URL}/images/racetrack.png`,
        tags: ["Game AI", "AI", "Fuzzy Logic"],
        href: "https://youtu.be/GJXkzKv-CUk",
      },
      {
        id: "tailwind_css_flyo_website",
        name: "Tailwind CSS Flyo Website",
        description:
          "Built a responsive website for a fictional travel company using Tailwind CSS, showcasing modern web design principles and utility-first styling.",
        image: `${import.meta.env.BASE_URL}/images/flyo-website.png`,
        tags: ["Web Development", "Tailwind CSS", "Responsive Design"],
        href: "https://buumu8.github.io/tailwind-flyo/",
      },
      {
        id: "tailwind_css_loopstudio_website",
        name: "Tailwind CSS LoopStudio Website",
        description:
          "Built a responsive website for a fictional music production company using Tailwind CSS, showcasing modern web design principles and utility-first styling.",
        image: `${import.meta.env.BASE_URL}/images/loopstudio-website.png`,
        tags: ["Web Development", "Tailwind CSS", "Responsive Design"],
        href: "https://buumu8.github.io/tailwind-loopstudio/",
      },
      {
        id: "tailwind_css_bookmark_website",
        name: "Tailwind CSS Bookmark Website",
        description:
          "Built a responsive website for a fictional bookmarking app using Tailwind CSS, showcasing modern web design principles and utility-first styling.",
        image: `${import.meta.env.BASE_URL}/images/bookmark-website.png`,
        tags: ["Web Development", "Tailwind CSS", "Responsive Design"],
        href: "https://buumu8.github.io/tailwind-bookmark/",
      },
      {
        id: "tailwind_css_clipboard_website",
        name: "Tailwind CSS Clipboard Website",
        description:
          "Built a responsive website for a fictional clipboard app using Tailwind CSS, showcasing modern web design principles and utility-first styling.",
        image: `${import.meta.env.BASE_URL}/images/clipboard-website.png`,
        tags: ["Web Development", "Tailwind CSS", "Responsive Design"],
        href: "https://buumu8.github.io/tailwind-clipboard-landing-page/",
      },
      {
        id: "tailwind_css_shortly_website",
        name: "Tailwind CSS Shortly Website",
        description:
          "Built a responsive website for a fictional URL shortening app using Tailwind CSS, showcasing modern web design principles and utility-first styling.",
        image: `${import.meta.env.BASE_URL}/images/shortly-website.png`,
        tags: ["Web Development", "Tailwind CSS", "Responsive Design"],
        href: "https://buumu8.github.io/tailwind-shortly/",
      },
      // {
      //   id: "nextjs_amazona_website",
      //   name: "Next.js Amazona Website",
      //   description:
      //     "Built a responsive e-commerce website for a fictional online store using Next.js and Tailwind CSS, showcasing modern web development practices and seamless user experience.",
      //   image: `${import.meta.env.BASE_URL}/images/amazona-website.png`,
      //   tags: ["Web Development", "Next.js", "Tailwind CSS", "E-commerce"],
      //   href: "https://next-tailwind-amazona-8siwsoj3n-buumu8.vercel.app",
      // },
      // {
      //     id: "ble-threat-detector",
      //     name: "Real-Time BLE Threat Detection App",
      //     description:
      //         "Developed a mobile app to detect and simulate BLE security threats, enhancing understanding of wireless vulnerabilities and mobile security risks.",
      //     image: "",
      //     tags: ["Mobile", "Security", "IoT"],
      //     href: "https://drive.google.com/file/d/1fRjHXfK1QvAmVBC-qhk_wdLP9rvGDHef/view?usp=sharing"
      // },
      // {
      //     id: "parkinsons-classifier",
      //     name: "Parkinson’s Disease Classification Web App",
      //     description:
      //         "Built a Python-based ML model using the PPMI dataset to predict Parkinson’s disease from voice data, with a user-friendly web interface.",
      //     image: "",
      //     tags: ["Machine Learning", "Flask", "Python"],
      //     href: "https://drive.google.com/file/d/1_CwCTa7_CaaviSeZvlRTZKlw2hsUdg--/view?usp=sharing"
      // },
      // {
      //     id: "Network-security-labs",
      //     name: "Network Security Labs",
      //     description:
      //         "Completed labs on packet sniffing, ARP poisoning, and network traffic analysis using Scapy and C, exploring both attack and defense mechanisms.",
      //     image: `${import.meta.env.BASE_URL}/images/first-post.jpg`,
      //     tags: ["Network", "Python", "C"],
      //     href: "https://drive.google.com/drive/u/2/folders/13bR2erYy-2TRHHgzXLy8F0mhnm5-C44s"
      // },
      // {
      //     id: "meta-fullstack-app",
      //     name: "Full-Stack Web Application (Meta Coursera Certification)",
      //     description:
      //         "Developed full-stack web apps using React, Node.js, and Express, integrating secure backend APIs and authentication as part of Meta’s Developer Professional Course.",
      //     image: "",
      //     tags: ["React", "Node.js", "Express"],
      //     href: "https://drive.google.com/drive/u/2/folders/13bR2erYy-2TRHHgzXLy8F0mhnm5-C44s"
      // },
      // {
      //     id: "pentest_purpose",
      //     name: "Penetration Testing Proposal",
      //     description:
      //         "A penetration testing proposal",
      //     image: "",
      //     tags: ["PenTest"],
      //     href: "https://drive.google.com/file/d/1h10yZZBqx5pIS_VFLIaBjhqKR1h0BJa0/view?usp=sharing"
      // }, {
      //     id: "pentest_report",
      //     name: "Penetration Testing Report",
      //     description:
      //         "A full penetration testing report",
      //     image: "",
      //     tags: ["PenTest"],
      //     href: "https://drive.google.com/file/d/1AFEwUDzlkA8MPi00P-ZHx4Ct6mIMt9SZ/view?usp=sharing"
      // },
    ];

    // Assign fallback images if none provided
    const withImages = projectData.map((proj) => ({
      ...proj,
      image: proj.image || fallbackImages[hashStringToIndex(proj.id, fallbackImages.length)],
    }));

    // Simulate async loading
    setTimeout(() => {
      setProjects(withImages);
      setLoading(false);
    }, 800); // you can remove timeout if fetching real data
  }, []);

  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  return (
    <section className="max-w-5xl mx-auto px-4 py-16 mt-5">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>

      {/* Projects Grid or Loader */}
      {loading ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-opacity-60"></div>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentProjects.map((project) => (
              <a href={project.href} target="_blank" className="flex-auto">
                <div key={project.id} className="border rounded-md shadow-sm hover:shadow-md transition bg-gray-50 overflow-hidden flex flex-col">
                  {/* Project Image */}
                  {project.image && (
                    <div className="aspect-square w-full overflow-hidden">
                      <img src={project.image} alt={project.name} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-grow">
                    <h2 className="font-semibold text-lg mb-2">{project.name}</h2>
                    <p className="text-sm text-gray-700 flex-grow">{project.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-300 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6">
            <label className="flex items-center gap-2">
              Projects per page:{" "}
              <select
                value={projectsPerPage}
                onChange={(e) => {
                  setProjectsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border rounded px-2 py-1 bg-white  text-black"
              >
                <option value={3}>3</option>
                <option value={6}>6</option>
                <option value={9}>9</option>
              </select>
            </label>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
                aria-label="Previous page"
              >
                &#8592;
              </button>

              <span>
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50"
                aria-label="Next page"
              >
                &#8594;
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default ProjectsPage;
