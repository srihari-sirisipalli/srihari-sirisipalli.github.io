export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  date: string;
  doi: string;
  url: string;
  type: "journal" | "conference" | "preprint";
  peerReviewed: boolean;
  openAccess: boolean;
  role: string;
  summary: string;
  keywords: string[];
}

export const publications: Publication[] = [
  {
    id: "admos-2026",
    title:
      "Adaptive dual mode operational swarm control for resilient asset defense under communication jamming",
    authors:
      "Hassan, M. H. S., Varma, D. S. N. V. P. R., Bobbadi, J. K., Dudaboyina, N. S. M., Sirisipalli, N., Sirisipalli, S. H., & Gunnu, G. R.",
    venue: "Discover Vehicles, Volume 2, Article 34. Springer Nature.",
    year: 2026,
    date: "2026-08-31",
    doi: "10.1007/s44465-026-00041-0",
    url: "https://link.springer.com/article/10.1007/s44465-026-00041-0",
    type: "journal",
    peerReviewed: true,
    openAccess: true,
    role: "Co-author (6th of 7)",
    summary:
      "A resilient multi-UAV swarm architecture that keeps protecting a critical asset under communication jamming. Combines Covariance Intersection state fusion, a hysteresis + dwell-time hybrid supervisor, and a 10 Hz higher-order control-barrier-function safety filter. Simulated protection rate holds at 84% under full jamming vs 42% for the consensus baseline.",
    keywords: [
      "UAV swarms",
      "Distributed control",
      "Control-barrier functions",
      "Covariance intersection",
      "Hybrid systems",
      "Communication jamming",
      "Resilience",
    ],
  },
];
