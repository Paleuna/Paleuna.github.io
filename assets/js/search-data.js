// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-talks",
          title: "Talks",
          description: "Talks, lectures, and presentations.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-ai-generated-papers-need-their-own-track",
        
          title: "AI-Generated Papers Need Their Own Track",
        
        description: "AI can produce papers faster than researchers can review them. Conferences need a fair way to handle that gap.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ai-generated-papers-need-their-own-track/";
          
        },
      },{id: "post-a-clean-neuron-is-not-yet-an-explanation",
        
          title: "A Clean Neuron is Not Yet an Explanation",
        
        description: "Why progress in reading individual neurons leaves the central questions of mechanistic interpretability open.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/a-clean-neuron-is-not-yet-an-explanation/";
          
        },
      },{id: "post-using-mechanistic-interpretability-for-cognitive-science",
        
          title: "Using Mechanistic Interpretability for Cognitive Science",
        
        description: "What can looking inside artificial neural networks teach us about computation, intelligence, and human cognition?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/using-mechanistic-interpretability-for-cognitive-science/";
          
        },
      },{id: "news-two-papers-are-accepted-to-cogsci-2026",
          title: 'Two papers are accepted to CogSci 2026.',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-to-icml-mech-interp-2026-as-a-spotlight-23-801",
          title: 'One paper is accepted to ICML Mech Interp 2026 as a 🏆Spotlight (23/801)....',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-to-neurips-interp4discovery-2026-as-oral-3-250",
          title: 'One paper is accepted to NeurIPS Interp4Discovery 2026 as 🏆Oral (3/250~).',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%7A%68%75%34%31@%67%61%74%65%63%68.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/zhimin-hu-a29a13246", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Paleuna", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=SwXfsRgAAAAJ&hl", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://x.com/paleunahu", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
