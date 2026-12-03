import type { Inspection } from "@/types/atlas";
export type Layer = "cloud" | "fabrication" | "research";
export interface MapLocation {
  id: string;
  name: string;
  operator: string;
  city: string;
  coordinates: [number, number];
  layer: Layer;
  source: string;
}
const aws =
  "https://aws.amazon.com/about-aws/global-infrastructure/regions_az/";
const google = "https://cloud.google.com/about/locations";
const tsmc = "https://www.tsmc.com/english/aboutTSMC/TSMC_Fabs";
const rows: [string, string, string, string, number, number, Layer, string][] =
  [
    [
      "aws-virginia",
      "US East · N. Virginia",
      "AWS",
      "Northern Virginia, USA",
      -77,
      39,
      "cloud",
      aws,
    ],
    [
      "aws-oregon",
      "US West · Oregon",
      "AWS",
      "Oregon, USA",
      -120,
      45,
      "cloud",
      aws,
    ],
    [
      "aws-frankfurt",
      "Europe · Frankfurt",
      "AWS",
      "Frankfurt, Germany",
      9,
      50,
      "cloud",
      aws,
    ],
    [
      "aws-singapore",
      "Asia Pacific · Singapore",
      "AWS",
      "Singapore",
      104,
      1,
      "cloud",
      aws,
    ],
    [
      "aws-tokyo",
      "Asia Pacific · Tokyo",
      "AWS",
      "Tokyo, Japan",
      140,
      36,
      "cloud",
      aws,
    ],
    [
      "aws-sydney",
      "Asia Pacific · Sydney",
      "AWS",
      "Sydney, Australia",
      151,
      -34,
      "cloud",
      aws,
    ],
    [
      "aws-saopaulo",
      "South America · São Paulo",
      "AWS",
      "São Paulo, Brazil",
      -47,
      -24,
      "cloud",
      aws,
    ],
    [
      "aws-cape",
      "Africa · Cape Town",
      "AWS",
      "Cape Town, South Africa",
      18,
      -34,
      "cloud",
      aws,
    ],
    [
      "google-iowa",
      "Google Cloud · Iowa",
      "Google",
      "Council Bluffs, Iowa, USA",
      -96,
      41,
      "cloud",
      google,
    ],
    [
      "google-belgium",
      "Google Cloud · Belgium",
      "Google",
      "Saint-Ghislain, Belgium",
      4,
      50,
      "cloud",
      google,
    ],
    [
      "google-mumbai",
      "Google Cloud · Mumbai",
      "Google",
      "Mumbai, India",
      73,
      19,
      "cloud",
      google,
    ],
    [
      "tsmc-hsinchu",
      "TSMC · Hsinchu",
      "TSMC",
      "Hsinchu, Taiwan",
      121,
      25,
      "fabrication",
      tsmc,
    ],
    [
      "tsmc-tainan",
      "TSMC · Tainan",
      "TSMC",
      "Tainan, Taiwan",
      120,
      23,
      "fabrication",
      tsmc,
    ],
    [
      "asml-veldhoven",
      "ASML · Veldhoven",
      "ASML",
      "Veldhoven, Netherlands",
      5,
      51,
      "research",
      "https://www.asml.com/en/company/about-asml/locations",
    ],
  ];
export const locations: MapLocation[] = rows.map(
  ([id, name, operator, city, x, y, layer, source]) => ({
    id,
    name,
    operator,
    city,
    coordinates: [x, y],
    layer,
    source,
  }),
);
export const layerLabels: Record<Layer, string> = {
  cloud: "Cloud regions",
  fabrication: "Semiconductor fabs",
  research: "Equipment & R&D",
};
export function filterLocations(
  query: string,
  company: string,
  layers: Record<Layer, boolean>,
) {
  const q = query.trim().toLowerCase();
  return locations.filter(
    (p) =>
      layers[p.layer] &&
      (company === "all" || p.operator === company) &&
      `${p.name} ${p.city} ${p.operator}`.toLowerCase().includes(q),
  );
}
export function inspectLocation(p: MapLocation): Inspection {
  return {
    id: p.id,
    title: p.name,
    subtitle: `${p.operator} / ${layerLabels[p.layer]}`,
    description:
      p.layer === "cloud"
        ? "A publicly listed cloud region: a service geography containing multiple zones, not a single facility. The marker is an approximate regional reference."
        : p.layer === "fabrication"
          ? "A city with publicly listed TSMC fabrication operations. This marker does not identify a fab footprint or a specific AI chip production line."
          : "ASML develops and manufactures lithography equipment in Veldhoven. An equipment and research hub is distinct from a foundry or a cloud region.",
    technical:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    why:
      p.layer === "cloud"
        ? "Distributed compute balances latency, resilience, service availability, and data residency."
        : "Specialized equipment and manufacturing make AI accelerators possible long before a model reaches a data center.",
    classification: "Verified public data",
    metrics: [
      { label: "Location", value: p.city },
      { label: "Coordinates", value: "Approximate city / region" },
      { label: "Capacity / power / water", value: "Unknown" },
      { label: "Cooling / connectivity / status", value: "Not assessed" },
    ],
    sources: [
      {
        name: `${p.operator} official location documentation`,
        url: p.source,
        verifiedDate: "2026-12-03",
        scope: p.city,
        classification: "Verified public data",
        methodology:
          "Curated selection of public location listings. Coordinates rounded to city/region references.",
        limitations:
          "Not exhaustive. No exact facility locations, operational capacity, AI deployment, or real-time status inferred.",
      },
    ],
    ...(p.layer === "cloud" ? { nextLevel: 2 as const } : {}),
    related: [{ label: "Representative region", level: 2 }],
  };
}
export interface MapCluster {
  x: number;
  y: number;
  members: MapLocation[];
}
export function clusterLocations(
  points: MapLocation[],
  project: (p: [number, number]) => [number, number] | null,
  zoom: number,
): MapCluster[] {
  const groups: MapCluster[] = [];
  for (const point of points) {
    const xy = project(point.coordinates);
    if (!xy) continue;
    const near = groups.find(
      (g) => Math.hypot(g.x - xy[0], g.y - xy[1]) * zoom < 27,
    );
    if (near) {
      const n = near.members.length;
      near.x = (near.x * n + xy[0]) / (n + 1);
      near.y = (near.y * n + xy[1]) / (n + 1);
      near.members.push(point);
    } else groups.push({ x: xy[0], y: xy[1], members: [point] });
  }
  return groups;
}
