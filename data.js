const goRoyalData = {
  sourceNote: "Workbook goroyal_categories_v1.xlsx was not found in this environment; dataset is scaffolded placeholder and can be replaced in one file.",
  personas: [
    {
      id: "kids",
      name: "Kids (5-12)",
      summary: "Playful, educational, and safety-first picks.",
      categories: [
        { id: "learning", name: "Learning & STEM" },
        { id: "active", name: "Active Lifestyle" },
        { id: "bedroom", name: "Bedroom Essentials" }
      ]
    },
    {
      id: "teens",
      name: "Teens (13-19)",
      summary: "Tech-forward and trend-aware product mix.",
      categories: [
        { id: "study", name: "Study & Productivity" },
        { id: "style", name: "Style & Wellness" },
        { id: "gaming", name: "Gaming & Entertainment" }
      ]
    },
    {
      id: "adults",
      name: "Adults (20-54)",
      summary: "Performance, quality, and long-term value.",
      categories: [
        { id: "home-office", name: "Home Office" },
        { id: "fitness", name: "Fitness & Recovery" },
        { id: "travel", name: "Travel & Mobility" }
      ]
    },
    {
      id: "seniors",
      name: "Seniors (55+)",
      summary: "Comfort, accessibility, and confidence.",
      categories: [
        { id: "comfort", name: "Comfort Living" },
        { id: "health", name: "Health Support" },
        { id: "hobby", name: "Hobby & Leisure" }
      ]
    }
  ],
  socialFeed: [
    { network: "Instagram", user: "@goroyalcurates", text: "Top 5 premium desk setups this month.", likes: 1420 },
    { network: "Facebook", user: "GoRoyal Community", text: "What makes a truly premium product? Join the discussion.", likes: 630 },
    { network: "LinkedIn", user: "GoRoyal Insights", text: "Quarterly trend report: affluent shopper priorities.", likes: 890 },
    { network: "Instagram", user: "@luxelivingdaily", text: "Minimal design + maximum function picks.", likes: 780 }
  ],
  archive: {
    "2026 January": ["Best-in-class Work Essentials", "Holiday Value Recap"],
    "2025 December": ["Year-End Premium Product Awards", "Gifting Guide"],
    "2025 November": ["Longevity Products Spotlight", "Travel Edit"]
  }
};

function buildProducts(personaName, categoryName) {
  const seed = `${personaName} ${categoryName}`;
  const image = (label) => `https://via.placeholder.com/640x360.png?text=${encodeURIComponent(label)}`;
  return {
    topRated: [1, 2, 3, 4].map((n) => ({
      title: `${seed} • Top Rated ${n}`,
      image: image(`Top Rated ${n}`),
      link: "#"
    })),
    sponsored: [1, 2, 3].map((n) => ({
      title: `${seed} • Sponsored ${n}`,
      image: image(`Sponsored ${n}`),
      link: "#"
    }))
  };
}
