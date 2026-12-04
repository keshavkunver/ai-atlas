import type { Inspection, Level, Source } from "../types/atlas";
export interface Entity extends Inspection {
  level: Level;
  kind:
    | "region"
    | "facility"
    | "power"
    | "water"
    | "network"
    | "server"
    | "accelerator"
    | "model"
    | "math"
    | "concept";
  x: number;
  y: number;
  accent: string;
}
export interface Relationship {
  from: string;
  to: string;
  type:
    | "contains"
    | "powered by"
    | "cooled by"
    | "connected to"
    | "computes"
    | "depends on";
}
const educational: Source = {
  name: "AI Atlas educational architecture",
  classification: "Illustrative example",
  methodology:
    "Conceptual components and topology authored for this exhibit; not an operator facility plan.",
  limitations:
    "No actual facility coordinates, capacity, routing or utilization is represented.",
  license: "MIT (project-authored content)",
};
const doe: Source = {
  name: "U.S. Department of Energy — data center efficiency",
  url: "https://www.energy.gov/cmei/femp/energy-efficiency-data-centers",
  verifiedDate: "2026-12-03",
  classification: "Verified public data",
  methodology:
    "Background reference for data-center engineering and efficiency; diagram is illustrative.",
  limitations: "No site-specific measurement is derived from this reference.",
};
const nvidia: Source = {
  name: "NVIDIA DGX H100/H200 user guide",
  url: "https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html",
  verifiedDate: "2026-12-03",
  classification: "Verified public data",
  methodology:
    "Reference for accelerator-server component categories, not this conceptual layout.",
  limitations:
    "Illustration does not reproduce NVIDIA hardware topology or physical layout.",
};
function node(
  id: string,
  title: string,
  level: Level,
  kind: Entity["kind"],
  x: number,
  y: number,
  accent: string,
  description: string,
  technical: string,
  why: string,
  nextLevel?: Level,
): Entity {
  return {
    id,
    title,
    level,
    kind,
    x,
    y,
    accent,
    subtitle:
      level === 2
        ? "Representative regional dependency"
        : level === 3
          ? "Representative facility component"
          : level === 4
            ? "Conceptual computing cluster"
            : level === 5
              ? "Conceptual accelerator component"
              : "Connected ecosystem",
    description,
    technical,
    why,
    nextLevel,
    classification: "Illustrative example",
    sources: [
      educational,
      ...(level <= 3 ? [doe] : level <= 5 ? [nvidia] : []),
    ],
    related: nextLevel
      ? [{ label: `Explore level ${nextLevel}`, level: nextLevel }]
      : [],
  };
}
export const ecosystem: Entity[] = [
  node(
    "planet",
    "Planetary AI ecosystem",
    1,
    "region",
    0,
    0,
    "#72b4ff",
    "A global web of computing, energy, networks and manufacturing.",
    "Region selection considers service availability, user proximity and legal requirements.",
    "AI software depends on a physical supply chain.",
    2,
  ),
  node(
    "region",
    "Regional infrastructure",
    2,
    "region",
    420,
    280,
    "#72b4ff",
    "A data center needs more than a building. Explore its regional dependencies.",
    "This synthetic regional diagram models dependencies, not an actual local grid or network.",
    "Reliable power, cooling and connectivity must meet in one place.",
    3,
  ),
  node(
    "grid",
    "Electrical grid",
    2,
    "power",
    160,
    160,
    "#edb96b",
    "Power lines bring electricity from the regional grid.",
    "Electrical distribution must be sized for present and future loads; backup power addresses interruptions.",
    "Computing and cooling require a dependable power supply.",
    3,
  ),
  node(
    "renewables",
    "Renewable generation",
    2,
    "power",
    170,
    380,
    "#73c9a1",
    "Wind and solar can contribute to the electricity mix.",
    "Annual renewable matching does not guarantee carbon-free electricity in every operating hour.",
    "Location and timing matter when considering energy emissions.",
  ),
  node(
    "water",
    "Water system",
    2,
    "water",
    670,
    380,
    "#64d2e0",
    "Cooling systems may use water to move or reject heat.",
    "Water demand depends on cooling design, climate, season and accounting boundaries.",
    "Water availability and local stress are important regional constraints.",
    3,
  ),
  node(
    "fiber",
    "Fiber exchange",
    2,
    "network",
    680,
    150,
    "#72b4ff",
    "Fiber links connect the region to people and other regions.",
    "Redundant networking supports resilience; communication links and switches add latency.",
    "The best computer is not useful if requests cannot reach it.",
    3,
  ),
  node(
    "population",
    "Population center",
    2,
    "concept",
    420,
    75,
    "#a6b8cb",
    "People and applications create demand for AI services.",
    "Serving locations balance latency targets, capacity, regulation and reliability.",
    "Demand and proximity influence where infrastructure is built.",
  ),
  node(
    "substation",
    "Substation & transformers",
    3,
    "power",
    130,
    130,
    "#edb96b",
    "Electrical equipment steps down voltage before power reaches computing equipment.",
    "Protection, switching and voltage transformation connect a facility to the grid.",
    "Servers cannot use transmission-grid voltage directly.",
  ),
  node(
    "backup",
    "Generators & UPS",
    3,
    "power",
    130,
    320,
    "#edb96b",
    "In this example, a battery-backed UPS bridges interruptions while backup generation starts.",
    "UPS systems can use batteries or other energy-storage technologies and incur electrical losses; generators provide additional backup power.",
    "Power continuity protects service availability.",
  ),
  node(
    "pdu",
    "Power distribution",
    3,
    "power",
    350,
    100,
    "#edb96b",
    "Distribution equipment delivers power to server racks.",
    "PDUs and branch circuits allocate electrical capacity to equipment.",
    "Capacity planning includes electrical limits, not only server count.",
  ),
  node(
    "racks",
    "GPU server hall",
    3,
    "server",
    435,
    270,
    "#a898ff",
    "Rows of servers run AI workloads in parallel. Select to enter a cluster.",
    "Rack density, power delivery, heat removal and network topology must be planned together.",
    "The compute hall turns electricity into useful computation and heat.",
    4,
  ),
  node(
    "switch",
    "Network switches",
    3,
    "network",
    430,
    450,
    "#72b4ff",
    "Switches move information between servers and the outside world.",
    "High-speed east–west communication matters for distributed workloads.",
    "Slow communication can leave expensive accelerators waiting.",
    4,
  ),
  node(
    "cooling",
    "Cooling loop & chillers",
    3,
    "water",
    710,
    150,
    "#64d2e0",
    "Coolant carries heat away from processors to a heat exchanger.",
    "Direct-to-chip liquid cooling and facility loops may be separate systems.",
    "Nearly all IT electricity ultimately becomes heat.",
  ),
  node(
    "heat",
    "Heat rejection & water",
    3,
    "water",
    710,
    370,
    "#ed9479",
    "Heat can be rejected to outdoor air through dry coolers or evaporative cooling towers, or recovered for reuse.",
    "Chillers move heat between temperature levels; final heat rejection and water use depend on the complete cooling design and climate.",
    "Cooling technology changes a facility’s resource trade-offs.",
  ),
  node(
    "cpu",
    "CPU & system RAM",
    4,
    "server",
    170,
    150,
    "#72b4ff",
    "The host processor prepares work and coordinates the accelerator.",
    "CPU memory is distinct from accelerator HBM; transfers can introduce overhead.",
    "A GPU operates as part of a complete computer.",
  ),
  node(
    "storage",
    "NVMe storage",
    4,
    "server",
    160,
    380,
    "#a6b8cb",
    "Persistent storage holds weights, data and checkpoints.",
    "Storage performance and separate storage networks help keep data movement from interfering with compute traffic.",
    "Data must reach the processors before work can begin.",
  ),
  node(
    "gpus",
    "Accelerator group",
    4,
    "accelerator",
    450,
    270,
    "#a898ff",
    "Multiple GPUs cooperate when a model or workload needs more resources.",
    "Tensor parallelism partitions operations; pipeline parallelism partitions layers; data parallelism replicates a model across different input batches.",
    "Parallel work can increase capacity, but communication has a cost.",
    5,
  ),
  node(
    "interconnect",
    "High-speed interconnect",
    4,
    "network",
    700,
    150,
    "#72b4ff",
    "Fast links let accelerators exchange intermediate results.",
    "Collectives such as all-reduce can become bottlenecks as distributed jobs scale.",
    "More processors do not guarantee proportional speedup.",
  ),
  node(
    "scheduler",
    "Inference scheduler",
    4,
    "concept",
    700,
    380,
    "#edb96b",
    "A scheduler groups and assigns requests to available resources.",
    "Continuous batching balances throughput, latency and KV-cache memory.",
    "Scheduling changes how efficiently hardware is used.",
  ),
  node(
    "compute",
    "Matrix compute units",
    5,
    "accelerator",
    420,
    260,
    "#a898ff",
    "Many small arithmetic operations run at the same time.",
    "Specialized matrix units accelerate multiply-accumulate operations at supported precisions.",
    "Neural networks repeatedly multiply matrices.",
    6,
  ),
  node(
    "hbm",
    "High-bandwidth memory",
    5,
    "accelerator",
    160,
    250,
    "#64d2e0",
    "Nearby memory supplies weights and activations to the processor.",
    "Decode workloads can be limited by memory traffic rather than arithmetic throughput.",
    "Fast computation still needs a fast supply of numbers.",
  ),
  node(
    "cache",
    "Cache & memory controllers",
    5,
    "accelerator",
    440,
    90,
    "#72b4ff",
    "On-chip storage and controllers coordinate data movement.",
    "Locality and reuse can reduce expensive off-chip memory access.",
    "Reusing data near computation can reduce slower memory accesses.",
  ),
  node(
    "precision",
    "Numerical precision",
    5,
    "math",
    710,
    250,
    "#edb96b",
    "Numbers can be stored with different amounts of detail.",
    "FP32, FP16, BF16 and FP8 differ in range and precision; supported formats and performance depend on hardware. Quantization introduces rounding or clipping error.",
    "Lower precision can reduce memory but can affect model quality.",
    7,
  ),
  node(
    "links",
    "Accelerator links",
    5,
    "network",
    440,
    440,
    "#72b4ff",
    "Communication links connect the chip to its host and peers.",
    "Transfers, synchronization and topology limit distributed performance.",
    "The accelerator is only one piece of the system.",
    4,
  ),
  node(
    "transformer",
    "Decoder-only transformer",
    6,
    "model",
    0,
    0,
    "#a898ff",
    "A simplified model processes context to predict a next token.",
    "This exhibit uses toy calculations rather than trained model weights.",
    "The same mathematical building blocks operate at much larger scales.",
    7,
  ),
  node(
    "mathematics",
    "Mathematical operations",
    7,
    "math",
    0,
    0,
    "#a898ff",
    "Vectors, dot products and normalized scores make computation concrete.",
    "Change small values to inspect exact calculated outputs.",
    "Interactive arithmetic makes the abstractions testable.",
  ),
];
export const relationships: Relationship[] = [
  { from: "planet", to: "region", type: "contains" },
  { from: "region", to: "racks", type: "contains" },
  ...["grid", "fiber"].map((id) => ({
    from: "region",
    to: id,
    type: "depends on" as const,
  })),
  // These optional conceptual connections do not assert mandatory site dependencies.
  { from: "region", to: "water", type: "connected to" },
  { from: "region", to: "population", type: "connected to" },
  { from: "grid", to: "renewables", type: "connected to" },
  { from: "pdu", to: "substation", type: "powered by" },
  { from: "backup", to: "pdu", type: "connected to" },
  { from: "racks", to: "pdu", type: "powered by" },
  { from: "racks", to: "cooling", type: "cooled by" },
  { from: "cooling", to: "heat", type: "connected to" },
  { from: "switch", to: "racks", type: "connected to" },
  { from: "racks", to: "gpus", type: "contains" },
  ...["cpu", "storage", "interconnect", "scheduler"].map((id) => ({
    from: "gpus",
    to: id,
    type: "depends on" as const,
  })),
  { from: "gpus", to: "compute", type: "contains" },
  ...["hbm", "cache", "precision", "links"].map((id) => ({
    from: "compute",
    to: id,
    type: "depends on" as const,
  })),
  { from: "compute", to: "transformer", type: "computes" },
  { from: "transformer", to: "mathematics", type: "computes" },
];
export function validateGraph(
  nodes: Entity[],
  edges: Relationship[],
): string[] {
  const ids = new Set<string>();
  const errors: string[] = [];
  for (const node of nodes) {
    if (ids.has(node.id)) errors.push(`Duplicate ${node.id}`);
    ids.add(node.id);
  }
  for (const edge of edges)
    if (!ids.has(edge.from) || !ids.has(edge.to))
      errors.push(`Dangling ${edge.from}/${edge.to}`);
  return errors;
}
