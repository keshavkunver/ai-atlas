import type { FactReview } from "@/types/knowledge";
import type { Source } from "@/types/atlas";

// Literal editorial snapshots captured after source inspection on 2026-12-03.
// Do not regenerate these when content changes: review changed assertions again.
export const infrastructureReviewSources: Record<string, Source> = {
  "review-infra-aws": {
    name: "AWS Regions",
    url: "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Available AWS Regions rows for eight mapped region codes and introductory workload-location guidance.",
    limitations:
      "Public region listing only; no exact facility location or accelerator availability.",
  },
  "review-infra-google": {
    name: "Google Compute Engine regions and zones",
    url: "https://docs.cloud.google.com/compute/docs/regions-zones",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Available regions and zones rows for us-central1-a, europe-west1-b and asia-south1-a; region/zone terminology.",
    limitations:
      "Public regional association only; listed product support is not a live capacity measurement.",
  },
  "review-infra-tsmc": {
    name: "TSMC Fabs",
    url: "https://www.tsmc.com/english/aboutTSMC/TSMC_Fabs",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read 12-inch FABs entries: Fab12A/12B Hsinchu and Fab14A/14B/18A/18B Tainan.",
    limitations:
      "City association only; no particular AI production line, capacity or exact map footprint.",
  },
  "review-infra-asml-location": {
    name: "ASML Locations",
    url: "https://www.asml.com/en/company/about-asml/locations",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Global headquarters entry for ASML Veldhoven, Netherlands.",
    limitations:
      "Listing supports headquarters association, not the scope of all activity at the site.",
  },
  "review-infra-asml-site": {
    name: "ASML Veldhoven",
    url: "https://www.asml.com/en/company/about-asml/locations/veldhoven",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology: "Read Veldhoven at a glance and Manufacturing specialty.",
    limitations:
      "Company description; does not establish a chip foundry, cloud region, or capacity.",
  },
  "review-infra-doe-design": {
    name: "DOE/FEMP Best Practices Guide for Energy-Efficient Data Center Design (July 2024)",
    url: "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read sections 2 (IT), 4 (air management), 5.1–5.6 (cooling), 6.1–6.2 (electrical distribution/UPS), 7 (heat reuse).",
    limitations:
      "Background reference only; no site capacity, routing, utilization or resource measurements are adopted.",
  },
  "review-infra-doe-water": {
    name: "DOE/FEMP Cooling Water Efficiency Opportunities for Federal Data Centers",
    url: "https://www.energy.gov/cmei/femp/cooling-water-efficiency-opportunities-federal-data-centers",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Typical Data Center Cooling System, Figure1 explanation and Water-Saving Technologies.",
    limitations:
      "Example evaporative system, not a universal cooling layout or consumption estimate.",
  },
  "review-infra-dgx": {
    name: "NVIDIA DGX H100/H200 User Guide",
    url: "https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Hardware Overview, Table1 component descriptions and network-module topology.",
    limitations:
      "One product family illustrates components; does not describe every accelerator server or Atlas topology.",
  },
  "review-infra-matrix": {
    name: "NVIDIA Matrix Multiplication Background User Guide",
    url: "https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read sections1,2 (math versus memory limits),2.1 (tiled GPU implementation),2.2 (Tensor Core requirements).",
    limitations:
      "Background reference only; no site capacity, routing, utilization or resource measurements are adopted.",
  },
  "review-infra-inference": {
    name: "NVIDIA Mastering LLM Techniques: Inference Optimization",
    url: "https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read authored Decode phase, Batching, Model serving techniques/In-flight batching and Quantization sections; not the AI-generated summary.",
    limitations:
      "Performance depends on workload, batch size, implementation and hardware; no universal speedup.",
  },
  "review-infra-scheduler": {
    name: "NVIDIA TensorRT-LLM Useful Runtime Options",
    url: "https://nvidia.github.io/TensorRT-LLM/performance/performance-tuning-guide/useful-runtime-flags.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology: "Read Capacity Scheduler Policy and Context Chunking Policy.",
    limitations:
      "An implementation example; no claim every serving system uses these policies.",
  },
  "review-infra-parallel": {
    name: "NVIDIA Megatron Bridge Parallelisms Guide",
    url: "https://docs.nvidia.com/nemo/megatron-bridge/latest/parallelisms.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Data Parallelism, Tensor Parallelism and Pipeline Parallelism sections.",
    limitations:
      "Training implementation examples; not a measured scaling claim or Atlas scheduling algorithm.",
  },
  "review-infra-nccl": {
    name: "NVIDIA NCCL Collective Operations",
    url: "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read AllReduce definition and collective participation requirements.",
    limitations:
      "Background reference only; no site capacity, routing, utilization or resource measurements are adopted.",
  },
  "review-infra-cowos": {
    name: "TSMC CoWoS",
    url: "https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/cowos.htm",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read CoWoS-S and CoWoS-R descriptions of logic dies, HBM and interposers.",
    limitations:
      "Packaging examples; does not imply every accelerator uses HBM or CoWoS.",
  },
  "review-infra-hbm": {
    name: "Micron high-bandwidth memory",
    url: "https://www.micron.com/products/memory/hbm",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read HBM FAQs: What is HBM? and How does HBM differ from traditional DDR5 memory?",
    limitations:
      "Architecture description only; vendor performance, comparative efficiency and capacity figures not adopted.",
  },
  "review-infra-chipmaking": {
    name: "ASML How microchips are made",
    url: "https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read introductory wafer-pattern explanation, Tiny skyscrapers and Types of chipmakers.",
    limitations:
      "General manufacturing roles; no particular company-to-facility supply route established.",
  },
  "review-infra-hourly": {
    name: "Google The Internet is 24x7—carbon-free energy should be too",
    url: "https://sustainability.google/stories/24x7/",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read annual renewable matching introduction and hourly matching method (regional generation versus demand).",
    limitations:
      "Historical explanation of matching, not a current emissions or clean-energy percentage.",
  },
  "review-infra-cuda": {
    name: "NVIDIA CUDA Compute Capabilities",
    url: "https://docs.nvidia.com/cuda/cuda-programming-guide/05-appendices/compute-capabilities.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read supported arithmetic/data-type and compute-capability tables.",
    limitations:
      "Hardware-dependent capabilities; no common support for all listed numerical formats implied.",
  },
  "review-infra-cuda-model": {
    name: "NVIDIA CUDA Programming Model",
    url: "https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read1.2.1 Heterogeneous Systems,1.2.2 GPU Hardware Model,1.2.3 GPU Memory and Caches.",
    limitations:
      "Background reference only; no site capacity, routing, utilization or resource measurements are adopted.",
  },
  "review-infra-aws-infrastructure": {
    name: "AWS Data Center Infrastructure Layer",
    url: "https://aws.amazon.com/trust-center/data-center/infrastructure-layer/",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Emergency-ready backup equipment and High availability through multiple availability zones.",
    limitations:
      "Provider engineering example, not a blueprint for every cloud region or Atlas diagram.",
  },
  "review-infra-superpod": {
    name: "NVIDIA DGX SuperPOD Overview",
    url: "https://docs.nvidia.com/dgx-superpod/user-guide-dgx-superpod/latest/overview.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Table1: Compute Nodes, High-Speed Storage, Compute Fabric and Storage Fabric.",
    limitations:
      "Example architecture only; no numerical capacity or Atlas layout inferred.",
  },
  "review-infra-superpod-faq": {
    name: "NVIDIA DGX SuperPOD FAQ",
    url: "https://docs.nvidia.com/dgx-superpod/faq/latest/dgx-superpod.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    methodology:
      "Read Datacenter Architecture, Hardware network/cabling and power/cooling questions.",
    limitations:
      "One product architecture with frequently updated details; numerical requirements and vendor performance guarantees not adopted.",
  },
};

export const infrastructureReviews: FactReview[] = [
  {
    id: "review-infra-planet-description",
    subjectId: "planet",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "A global web of computing, energy, networks and manufacturing.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Types of chipmakers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-planet-technical",
    subjectId: "planet",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Region selection considers service availability, user proximity and legal requirements.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Introduction: service availability, proximity and legal requirements",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-planet-why",
    subjectId: "planet",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "AI software depends on a physical supply chain.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Types of chipmakers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-region-description",
    subjectId: "region",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "A data center needs more than a building. Explore its regional dependencies.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-region-technical",
    subjectId: "region",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "This synthetic regional diagram models dependencies, not an actual local grid or network.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-region-why",
    subjectId: "region",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Reliable power, cooling and connectivity must meet in one place.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-grid-description",
    subjectId: "grid",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Power lines bring electricity from the regional grid.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Section6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-grid-technical",
    subjectId: "grid",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Electrical distribution must be sized for present and future loads; backup power addresses interruptions.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Section6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-grid-why",
    subjectId: "grid",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Computing and cooling require a dependable power supply.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Section6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-renewables-description",
    subjectId: "renewables",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Wind and solar can contribute to the electricity mix.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-hourly",
        locator: "Annual matching introduction and hourly matching methodology",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-renewables-technical",
    subjectId: "renewables",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Annual renewable matching does not guarantee carbon-free electricity in every operating hour.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-hourly",
        locator: "Annual matching introduction and hourly matching methodology",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-renewables-why",
    subjectId: "renewables",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Location and timing matter when considering energy emissions.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-hourly",
        locator: "Annual matching introduction and hourly matching methodology",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-water-description",
    subjectId: "water",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Cooling systems may use water to move or reject heat.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-water",
        locator:
          "Typical Data Center Cooling System and Water-Saving Technologies",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-water-technical",
    subjectId: "water",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Water demand depends on cooling design, climate, season and accounting boundaries.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-water",
        locator:
          "Typical Data Center Cooling System and Water-Saving Technologies",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-water-why",
    subjectId: "water",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Water availability and local stress are important regional constraints.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-water",
        locator:
          "Typical Data Center Cooling System and Water-Saving Technologies",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-fiber-description",
    subjectId: "fiber",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Fiber links connect the region to people and other regions.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: redundant networking and fiber links",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-fiber-technical",
    subjectId: "fiber",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Redundant networking supports resilience; communication links and switches add latency.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: redundant networking and fiber links",
      },
      {
        sourceId: "review-infra-superpod-faq",
        locator: "Hardware cabling question: intermediary switches add latency",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-fiber-why",
    subjectId: "fiber",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "The best computer is not useful if requests cannot reach it.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: redundant networking and fiber links",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-population-description",
    subjectId: "population",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "People and applications create demand for AI services.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Introduction: service needs, user proximity and legal requirements",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-population-technical",
    subjectId: "population",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Serving locations balance latency targets, capacity, regulation and reliability.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Introduction: service needs, user proximity and legal requirements",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-population-why",
    subjectId: "population",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Demand and proximity influence where infrastructure is built.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Introduction: service needs, user proximity and legal requirements",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-substation-description",
    subjectId: "substation",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Electrical equipment steps down voltage before power reaches computing equipment.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Section6.1 Power Distribution",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-substation-technical",
    subjectId: "substation",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Protection, switching and voltage transformation connect a facility to the grid.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Section6.1 Power Distribution",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-substation-why",
    subjectId: "substation",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Servers cannot use transmission-grid voltage directly.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Section6.1 Power Distribution",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-backup-description",
    subjectId: "backup",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "In this example, a battery-backed UPS bridges interruptions while backup generation starts.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Section6.1.1 UPS: battery banks, rotary machines, fuel cells or other technologies",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator: "Emergency-ready backup equipment",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-backup-technical",
    subjectId: "backup",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "UPS systems can use batteries or other energy-storage technologies and incur electrical losses; generators provide additional backup power.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Section6.1.1 UPS: battery banks, rotary machines, fuel cells or other technologies",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator: "Emergency-ready backup equipment",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-backup-why",
    subjectId: "backup",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Power continuity protects service availability.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Section6.1.1 UPS: battery banks, rotary machines, fuel cells or other technologies",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator: "Emergency-ready backup equipment",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-pdu-description",
    subjectId: "pdu",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Distribution equipment delivers power to server racks.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Sections6.1 Power Distribution and6.1.2 Power Distribution Units",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-pdu-technical",
    subjectId: "pdu",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "PDUs and branch circuits allocate electrical capacity to equipment.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Sections6.1 Power Distribution and6.1.2 Power Distribution Units",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-pdu-why",
    subjectId: "pdu",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Capacity planning includes electrical limits, not only server count.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Sections6.1 Power Distribution and6.1.2 Power Distribution Units",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-racks-description",
    subjectId: "racks",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Rows of servers run AI workloads in parallel. Select to enter a cluster.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Sections2 IT Systems,4 Air Management,5 Cooling and6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-racks-technical",
    subjectId: "racks",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Rack density, power delivery, heat removal and network topology must be planned together.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Sections2 IT Systems,4 Air Management,5 Cooling and6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-racks-why",
    subjectId: "racks",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "The compute hall turns electricity into useful computation and heat.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Sections2 IT Systems,4 Air Management,5 Cooling and6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-switch-description",
    subjectId: "switch",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Switches move information between servers and the outside world.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Hardware Overview, Table1 network cards and Network Modules",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 Compute Fabric and Storage Fabric",
      },
      {
        sourceId: "review-infra-superpod-faq",
        locator:
          "Datacenter Architecture: switches and compute/storage/in-band/out-of-band fabrics",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-switch-technical",
    subjectId: "switch",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "High-speed east–west communication matters for distributed workloads.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Hardware Overview, Table1 network cards and Network Modules",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 Compute Fabric and Storage Fabric",
      },
      {
        sourceId: "review-infra-superpod-faq",
        locator:
          "Datacenter Architecture: switches and compute/storage/in-band/out-of-band fabrics",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-switch-why",
    subjectId: "switch",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Slow communication can leave expensive accelerators waiting.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Hardware Overview, Table1 network cards and Network Modules",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 Compute Fabric and Storage Fabric",
      },
      {
        sourceId: "review-infra-superpod-faq",
        locator:
          "Datacenter Architecture: switches and compute/storage/in-band/out-of-band fabrics",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cooling-description",
    subjectId: "cooling",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Coolant carries heat away from processors to a heat exchanger.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Section5.6 Direct Liquid Cooling and Figure5-3 CDU/facility loop",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cooling-technical",
    subjectId: "cooling",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Direct-to-chip liquid cooling and facility loops may be separate systems.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Section5.6 Direct Liquid Cooling and Figure5-3 CDU/facility loop",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cooling-why",
    subjectId: "cooling",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Nearly all IT electricity ultimately becomes heat.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Section5.6 Direct Liquid Cooling and Figure5-3 CDU/facility loop",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-heat-description",
    subjectId: "heat",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Heat can be rejected to outdoor air through dry coolers or evaporative cooling towers, or recovered for reuse.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator:
          "Sections5.1,5.6 and7: dry coolers, cooling towers and heat recovery",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-heat-technical",
    subjectId: "heat",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Chillers move heat between temperature levels; final heat rejection and water use depend on the complete cooling design and climate.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-doe-water",
        locator:
          "Typical Data Center Cooling System: chiller transfers heat to condenser loop; cooling tower dissipates it",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-heat-why",
    subjectId: "heat",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Cooling technology changes a facility’s resource trade-offs.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-doe-water",
        locator:
          "Typical Data Center Cooling System: chiller transfers heat to condenser loop; cooling tower dissipates it",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cpu-description",
    subjectId: "cpu",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "The host processor prepares work and coordinates the accelerator.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 CPU, system memory, GPU and NVSwitch",
      },
      {
        sourceId: "review-infra-cuda-model",
        locator:
          "1.2.1 Heterogeneous Systems;1.2.2 GPU Hardware Model;1.2.3 GPU Memory/Caches",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cpu-technical",
    subjectId: "cpu",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "CPU memory is distinct from accelerator HBM; transfers can introduce overhead.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 CPU, system memory, GPU and NVSwitch",
      },
      {
        sourceId: "review-infra-cuda-model",
        locator:
          "1.2.1 Heterogeneous Systems;1.2.2 GPU Hardware Model;1.2.3 GPU Memory/Caches",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cpu-why",
    subjectId: "cpu",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "A GPU operates as part of a complete computer.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 CPU, system memory, GPU and NVSwitch",
      },
      {
        sourceId: "review-infra-cuda-model",
        locator:
          "1.2.1 Heterogeneous Systems;1.2.2 GPU Hardware Model;1.2.3 GPU Memory/Caches",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-storage-description",
    subjectId: "storage",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Persistent storage holds weights, data and checkpoints.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 Storage (OS) and Storage (Data Cache)",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 High-Speed Storage and Storage Fabric",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-storage-technical",
    subjectId: "storage",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Storage performance and separate storage networks help keep data movement from interfering with compute traffic.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 Storage (OS) and Storage (Data Cache)",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 High-Speed Storage and Storage Fabric",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-storage-why",
    subjectId: "storage",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Data must reach the processors before work can begin.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 Storage (OS) and Storage (Data Cache)",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 High-Speed Storage and Storage Fabric",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-gpus-description",
    subjectId: "gpus",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Multiple GPUs cooperate when a model or workload needs more resources.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-parallel",
        locator: "Data Parallelism, Tensor Parallelism, Pipeline Parallelism",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-gpus-technical",
    subjectId: "gpus",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Tensor parallelism partitions operations; pipeline parallelism partitions layers; data parallelism replicates a model across different input batches.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-parallel",
        locator: "Data Parallelism, Tensor Parallelism, Pipeline Parallelism",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-gpus-why",
    subjectId: "gpus",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Parallel work can increase capacity, but communication has a cost.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-parallel",
        locator: "Data Parallelism, Tensor Parallelism, Pipeline Parallelism",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-interconnect-description",
    subjectId: "interconnect",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Fast links let accelerators exchange intermediate results.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-nccl",
        locator: "Collective Operations: AllReduce",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 Compute Fabric and Storage Fabric",
      },
      {
        sourceId: "review-infra-superpod-faq",
        locator:
          "Datacenter Architecture: switches and compute/storage/in-band/out-of-band fabrics",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-interconnect-technical",
    subjectId: "interconnect",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Collectives such as all-reduce can become bottlenecks as distributed jobs scale.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-nccl",
        locator: "Collective Operations: AllReduce",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 Compute Fabric and Storage Fabric",
      },
      {
        sourceId: "review-infra-superpod-faq",
        locator:
          "Datacenter Architecture: switches and compute/storage/in-band/out-of-band fabrics",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-interconnect-why",
    subjectId: "interconnect",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "More processors do not guarantee proportional speedup.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-nccl",
        locator: "Collective Operations: AllReduce",
      },
      {
        sourceId: "review-infra-superpod",
        locator: "Table1 Compute Fabric and Storage Fabric",
      },
      {
        sourceId: "review-infra-superpod-faq",
        locator:
          "Datacenter Architecture: switches and compute/storage/in-band/out-of-band fabrics",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-scheduler-description",
    subjectId: "scheduler",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "A scheduler groups and assigns requests to available resources.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-scheduler",
        locator: "Capacity Scheduler Policy and Context Chunking Policy",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-scheduler-technical",
    subjectId: "scheduler",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Continuous batching balances throughput, latency and KV-cache memory.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-scheduler",
        locator: "Capacity Scheduler Policy and Context Chunking Policy",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-scheduler-why",
    subjectId: "scheduler",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Scheduling changes how efficiently hardware is used.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-scheduler",
        locator: "Capacity Scheduler Policy and Context Chunking Policy",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-compute-description",
    subjectId: "compute",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Many small arithmetic operations run at the same time.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-matrix",
        locator:
          "Sections1,2.1 GPU Implementation and2.2 Tensor Core Requirements",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-compute-technical",
    subjectId: "compute",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Specialized matrix units accelerate multiply-accumulate operations at supported precisions.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-matrix",
        locator:
          "Sections1,2.1 GPU Implementation and2.2 Tensor Core Requirements",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-compute-why",
    subjectId: "compute",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Neural networks repeatedly multiply matrices.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-matrix",
        locator:
          "Sections1,2.1 GPU Implementation and2.2 Tensor Core Requirements",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-hbm-description",
    subjectId: "hbm",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Nearby memory supplies weights and activations to the processor.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-hbm",
        locator:
          "HBM FAQs: stacked DRAM, wide interface and proximity to processor",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-hbm-technical",
    subjectId: "hbm",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Decode workloads can be limited by memory traffic rather than arithmetic throughput.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-inference",
        locator:
          "Decode phase: memory transfers dominate latency for the discussed workload",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-hbm-why",
    subjectId: "hbm",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Fast computation still needs a fast supply of numbers.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-inference",
        locator:
          "Decode phase: memory transfers dominate latency for the discussed workload",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cache-description",
    subjectId: "cache",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "On-chip storage and controllers coordinate data movement.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-matrix",
        locator:
          "Section2.1 tiled loading and reuse; Section2 caveat about on-chip memory hierarchy",
      },
      {
        sourceId: "review-infra-cuda-model",
        locator:
          "1.2.1 Heterogeneous Systems;1.2.2 GPU Hardware Model;1.2.3 GPU Memory/Caches",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cache-technical",
    subjectId: "cache",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Locality and reuse can reduce expensive off-chip memory access.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-matrix",
        locator:
          "Section2.1 tiled loading and reuse; Section2 caveat about on-chip memory hierarchy",
      },
      {
        sourceId: "review-infra-cuda-model",
        locator:
          "1.2.1 Heterogeneous Systems;1.2.2 GPU Hardware Model;1.2.3 GPU Memory/Caches",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-cache-why",
    subjectId: "cache",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Reusing data near computation can reduce slower memory accesses.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-matrix",
        locator:
          "Section2.1 tiled loading and reuse; Section2 caveat about on-chip memory hierarchy",
      },
      {
        sourceId: "review-infra-cuda-model",
        locator:
          "1.2.1 Heterogeneous Systems;1.2.2 GPU Hardware Model;1.2.3 GPU Memory/Caches",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-precision-description",
    subjectId: "precision",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Numbers can be stored with different amounts of detail.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-cuda",
        locator: "Compute-capability arithmetic and supported data-type tables",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-precision-technical",
    subjectId: "precision",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "FP32, FP16, BF16 and FP8 differ in range and precision; supported formats and performance depend on hardware. Quantization introduces rounding or clipping error.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-cuda",
        locator: "Compute-capability arithmetic and supported data-type tables",
      },
      {
        sourceId: "review-infra-inference",
        locator:
          "Quantization section: reduced precision, accuracy loss and quantization-aware training",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-precision-why",
    subjectId: "precision",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "Lower precision can reduce memory but can affect model quality.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-cuda",
        locator: "Compute-capability arithmetic and supported data-type tables",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-links-description",
    subjectId: "links",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText: "Communication links connect the chip to its host and peers.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 CPU, GPU, NVSwitch, networking; Network Modules",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-links-technical",
    subjectId: "links",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "Transfers, synchronization and topology limit distributed performance.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 CPU, GPU, NVSwitch, networking; Network Modules",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-links-why",
    subjectId: "links",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "The accelerator is only one piece of the system.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Table1 CPU, GPU, NVSwitch, networking; Network Modules",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-transformer-description",
    subjectId: "transformer",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "A simplified model processes context to predict a next token.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-transformer-technical",
    subjectId: "transformer",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText:
      "This exhibit uses toy calculations rather than trained model weights.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-transformer-why",
    subjectId: "transformer",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText:
      "The same mathematical building blocks operate at much larger scales.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-mathematics-description",
    subjectId: "mathematics",
    contentPath: "src/data/ecosystem.ts",
    field: "description",
    reviewedText:
      "Vectors, dot products and normalized scores make computation concrete.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-mathematics-technical",
    subjectId: "mathematics",
    contentPath: "src/data/ecosystem.ts",
    field: "technical",
    reviewedText: "Change small values to inspect exact calculated outputs.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-mathematics-why",
    subjectId: "mathematics",
    contentPath: "src/data/ecosystem.ts",
    field: "why",
    reviewedText: "Interactive arithmetic makes the abstractions testable.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "General engineering explanation applied to a synthetic example; evidence does not validate the authored topology or any mapped facility.",
  },
  {
    id: "review-infra-relationship-planet-region-relationship",
    subjectId: "relationship-planet-region",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "planet --contains--> region",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-region-racks-relationship",
    subjectId: "relationship-region-racks",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "region --contains--> racks",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-region-grid-relationship",
    subjectId: "relationship-region-grid",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "region --depends on--> grid",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-region-fiber-relationship",
    subjectId: "relationship-region-fiber",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "region --depends on--> fiber",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-region-water-relationship",
    subjectId: "relationship-region-water",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "region --connected to--> water",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-region-population-relationship",
    subjectId: "relationship-region-population",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "region --connected to--> population",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-grid-renewables-relationship",
    subjectId: "relationship-grid-renewables",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "grid --connected to--> renewables",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-pdu-substation-relationship",
    subjectId: "relationship-pdu-substation",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "pdu --powered by--> substation",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-backup-pdu-relationship",
    subjectId: "relationship-backup-pdu",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "backup --connected to--> pdu",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-racks-pdu-relationship",
    subjectId: "relationship-racks-pdu",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "racks --powered by--> pdu",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-racks-cooling-relationship",
    subjectId: "relationship-racks-cooling",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "racks --cooled by--> cooling",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-cooling-heat-relationship",
    subjectId: "relationship-cooling-heat",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "cooling --connected to--> heat",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-switch-racks-relationship",
    subjectId: "relationship-switch-racks",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "switch --connected to--> racks",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-racks-gpus-relationship",
    subjectId: "relationship-racks-gpus",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "racks --contains--> gpus",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-gpus-cpu-relationship",
    subjectId: "relationship-gpus-cpu",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "gpus --depends on--> cpu",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-gpus-storage-relationship",
    subjectId: "relationship-gpus-storage",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "gpus --depends on--> storage",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-gpus-interconnect-relationship",
    subjectId: "relationship-gpus-interconnect",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "gpus --depends on--> interconnect",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-gpus-scheduler-relationship",
    subjectId: "relationship-gpus-scheduler",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "gpus --depends on--> scheduler",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-gpus-compute-relationship",
    subjectId: "relationship-gpus-compute",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "gpus --contains--> compute",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-compute-hbm-relationship",
    subjectId: "relationship-compute-hbm",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "compute --depends on--> hbm",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-compute-cache-relationship",
    subjectId: "relationship-compute-cache",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "compute --depends on--> cache",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-compute-precision-relationship",
    subjectId: "relationship-compute-precision",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "compute --depends on--> precision",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-compute-links-relationship",
    subjectId: "relationship-compute-links",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "compute --depends on--> links",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-compute-transformer-relationship",
    subjectId: "relationship-compute-transformer",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "compute --computes--> transformer",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-relationship-transformer-mathematics-relationship",
    subjectId: "relationship-transformer-mathematics",
    contentPath: "src/data/ecosystem.ts",
    field: "relationship",
    reviewedText: "transformer --computes--> mathematics",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Directed edge reviewed for internal semantics in the authored diagram only. Contains points from whole to part; powered/cooled/depends on points from consumer to dependency. Connected to is not a measured or directional physical route.",
  },
  {
    id: "review-infra-location-aws-virginia-name",
    subjectId: "location-aws-virginia",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "US East · N. Virginia",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — US East (N. Virginia), us-east-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-virginia-city",
    subjectId: "location-aws-virginia",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Northern Virginia, USA",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — US East (N. Virginia), us-east-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-virginia-description",
    subjectId: "location-aws-virginia",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — US East (N. Virginia), us-east-1",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-virginia-technical",
    subjectId: "location-aws-virginia",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-virginia-why",
    subjectId: "location-aws-virginia",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-virginia-presence-statement",
    subjectId: "aws-virginia-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — US East (N. Virginia), us-east-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-virginia-coordinates-statement",
    subjectId: "aws-virginia-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-virginia-operations-statement",
    subjectId: "aws-virginia-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-aws-oregon-name",
    subjectId: "location-aws-oregon",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "US West · Oregon",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — US West (Oregon), us-west-2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-oregon-city",
    subjectId: "location-aws-oregon",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Oregon, USA",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — US West (Oregon), us-west-2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-oregon-description",
    subjectId: "location-aws-oregon",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — US West (Oregon), us-west-2",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-oregon-technical",
    subjectId: "location-aws-oregon",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-oregon-why",
    subjectId: "location-aws-oregon",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-oregon-presence-statement",
    subjectId: "aws-oregon-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — US West (Oregon), us-west-2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-oregon-coordinates-statement",
    subjectId: "aws-oregon-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-oregon-operations-statement",
    subjectId: "aws-oregon-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-aws-frankfurt-name",
    subjectId: "location-aws-frankfurt",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Europe · Frankfurt",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Europe (Frankfurt), eu-central-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-frankfurt-city",
    subjectId: "location-aws-frankfurt",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Frankfurt, Germany",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Europe (Frankfurt), eu-central-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-frankfurt-description",
    subjectId: "location-aws-frankfurt",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Europe (Frankfurt), eu-central-1",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-frankfurt-technical",
    subjectId: "location-aws-frankfurt",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-frankfurt-why",
    subjectId: "location-aws-frankfurt",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-frankfurt-presence-statement",
    subjectId: "aws-frankfurt-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Europe (Frankfurt), eu-central-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-frankfurt-coordinates-statement",
    subjectId: "aws-frankfurt-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-frankfurt-operations-statement",
    subjectId: "aws-frankfurt-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-aws-singapore-name",
    subjectId: "location-aws-singapore",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Asia Pacific · Singapore",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Singapore), ap-southeast-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-singapore-city",
    subjectId: "location-aws-singapore",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Singapore",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Singapore), ap-southeast-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-singapore-description",
    subjectId: "location-aws-singapore",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Singapore), ap-southeast-1",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-singapore-technical",
    subjectId: "location-aws-singapore",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-singapore-why",
    subjectId: "location-aws-singapore",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-singapore-presence-statement",
    subjectId: "aws-singapore-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Singapore), ap-southeast-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-singapore-coordinates-statement",
    subjectId: "aws-singapore-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-singapore-operations-statement",
    subjectId: "aws-singapore-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-aws-tokyo-name",
    subjectId: "location-aws-tokyo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Asia Pacific · Tokyo",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Tokyo), ap-northeast-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-tokyo-city",
    subjectId: "location-aws-tokyo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Tokyo, Japan",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Tokyo), ap-northeast-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-tokyo-description",
    subjectId: "location-aws-tokyo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Tokyo), ap-northeast-1",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-tokyo-technical",
    subjectId: "location-aws-tokyo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-tokyo-why",
    subjectId: "location-aws-tokyo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-tokyo-presence-statement",
    subjectId: "aws-tokyo-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Tokyo), ap-northeast-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-tokyo-coordinates-statement",
    subjectId: "aws-tokyo-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-tokyo-operations-statement",
    subjectId: "aws-tokyo-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-aws-sydney-name",
    subjectId: "location-aws-sydney",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Asia Pacific · Sydney",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Sydney), ap-southeast-2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-sydney-city",
    subjectId: "location-aws-sydney",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Sydney, Australia",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Sydney), ap-southeast-2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-sydney-description",
    subjectId: "location-aws-sydney",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Sydney), ap-southeast-2",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-sydney-technical",
    subjectId: "location-aws-sydney",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-sydney-why",
    subjectId: "location-aws-sydney",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-sydney-presence-statement",
    subjectId: "aws-sydney-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — Asia Pacific (Sydney), ap-southeast-2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-sydney-coordinates-statement",
    subjectId: "aws-sydney-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-sydney-operations-statement",
    subjectId: "aws-sydney-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-aws-saopaulo-name",
    subjectId: "location-aws-saopaulo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "South America · São Paulo",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — South America (São Paulo), sa-east-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-saopaulo-city",
    subjectId: "location-aws-saopaulo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "São Paulo, Brazil",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — South America (São Paulo), sa-east-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-saopaulo-description",
    subjectId: "location-aws-saopaulo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — South America (São Paulo), sa-east-1",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-saopaulo-technical",
    subjectId: "location-aws-saopaulo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-saopaulo-why",
    subjectId: "location-aws-saopaulo",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-saopaulo-presence-statement",
    subjectId: "aws-saopaulo-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator:
          "Available AWS Regions table — South America (São Paulo), sa-east-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-saopaulo-coordinates-statement",
    subjectId: "aws-saopaulo-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-saopaulo-operations-statement",
    subjectId: "aws-saopaulo-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-aws-cape-name",
    subjectId: "location-aws-cape",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Africa · Cape Town",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — Africa (Cape Town), af-south-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-cape-city",
    subjectId: "location-aws-cape",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Cape Town, South Africa",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — Africa (Cape Town), af-south-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-aws-cape-description",
    subjectId: "location-aws-cape",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — Africa (Cape Town), af-south-1",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-cape-technical",
    subjectId: "location-aws-cape",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-aws-cape-why",
    subjectId: "location-aws-cape",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-aws-cape-presence-statement",
    subjectId: "aws-cape-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-aws",
        locator: "Available AWS Regions table — Africa (Cape Town), af-south-1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-aws-cape-coordinates-statement",
    subjectId: "aws-cape-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-aws-cape-operations-statement",
    subjectId: "aws-cape-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-google-iowa-name",
    subjectId: "location-google-iowa",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Google Cloud · Iowa",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — us-central1, Council Bluffs, Iowa",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-google-iowa-city",
    subjectId: "location-google-iowa",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Council Bluffs, Iowa, USA",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — us-central1, Council Bluffs, Iowa",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-google-iowa-description",
    subjectId: "location-google-iowa",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — us-central1, Council Bluffs, Iowa",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-google-iowa-technical",
    subjectId: "location-google-iowa",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-google-iowa-why",
    subjectId: "location-google-iowa",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-google-iowa-presence-statement",
    subjectId: "google-iowa-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — us-central1, Council Bluffs, Iowa",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-google-iowa-coordinates-statement",
    subjectId: "google-iowa-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-google-iowa-operations-statement",
    subjectId: "google-iowa-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-google-belgium-name",
    subjectId: "location-google-belgium",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Google Cloud · Belgium",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — europe-west1, St. Ghislain, Belgium",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-google-belgium-city",
    subjectId: "location-google-belgium",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Saint-Ghislain, Belgium",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — europe-west1, St. Ghislain, Belgium",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-google-belgium-description",
    subjectId: "location-google-belgium",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — europe-west1, St. Ghislain, Belgium",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-google-belgium-technical",
    subjectId: "location-google-belgium",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-google-belgium-why",
    subjectId: "location-google-belgium",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-google-belgium-presence-statement",
    subjectId: "google-belgium-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — europe-west1, St. Ghislain, Belgium",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-google-belgium-coordinates-statement",
    subjectId: "google-belgium-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-google-belgium-operations-statement",
    subjectId: "google-belgium-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-google-mumbai-name",
    subjectId: "location-google-mumbai",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "Google Cloud · Mumbai",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — asia-south1, Mumbai, India",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-google-mumbai-city",
    subjectId: "location-google-mumbai",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Mumbai, India",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — asia-south1, Mumbai, India",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-google-mumbai-description",
    subjectId: "location-google-mumbai",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A publicly listed cloud region: a service geography with provider-defined service zones, not a single facility. The marker is an approximate regional reference.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — asia-south1, Mumbai, India",
      },
      {
        sourceId: "review-infra-aws-infrastructure",
        locator:
          "High availability through multiple availability zones: each region contains zones, each zone contains one or more data centers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-google-mumbai-technical",
    subjectId: "location-google-mumbai",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-google-mumbai-why",
    subjectId: "location-google-mumbai",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Distributed compute balances latency, resilience, service availability, and data residency.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-google-mumbai-presence-statement",
    subjectId: "google-mumbai-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-google",
        locator:
          "Available regions and zones table — asia-south1, Mumbai, India",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-google-mumbai-coordinates-statement",
    subjectId: "google-mumbai-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-google-mumbai-operations-statement",
    subjectId: "google-mumbai-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-tsmc-hsinchu-name",
    subjectId: "location-tsmc-hsinchu",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "TSMC · Hsinchu",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Corporate Headquarters & Fab 12A and Fab 12B, Hsinchu Science Park",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-tsmc-hsinchu-city",
    subjectId: "location-tsmc-hsinchu",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Hsinchu, Taiwan",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Corporate Headquarters & Fab 12A and Fab 12B, Hsinchu Science Park",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-tsmc-hsinchu-description",
    subjectId: "location-tsmc-hsinchu",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A city with publicly listed TSMC fabrication operations. This marker does not identify a fab footprint or a specific AI chip production line.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Corporate Headquarters & Fab 12A and Fab 12B, Hsinchu Science Park",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-tsmc-hsinchu-technical",
    subjectId: "location-tsmc-hsinchu",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-tsmc-hsinchu-why",
    subjectId: "location-tsmc-hsinchu",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Specialized equipment and manufacturing make AI accelerators possible long before a model reaches a data center.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-tsmc-hsinchu-presence-statement",
    subjectId: "tsmc-hsinchu-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Corporate Headquarters & Fab 12A and Fab 12B, Hsinchu Science Park",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-tsmc-hsinchu-coordinates-statement",
    subjectId: "tsmc-hsinchu-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-tsmc-hsinchu-operations-statement",
    subjectId: "tsmc-hsinchu-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-tsmc-tainan-name",
    subjectId: "location-tsmc-tainan",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "TSMC · Tainan",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Fab 14A/14B and Fab 18A/18B, Southern Taiwan Science Park, Tainan",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-tsmc-tainan-city",
    subjectId: "location-tsmc-tainan",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Tainan, Taiwan",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Fab 14A/14B and Fab 18A/18B, Southern Taiwan Science Park, Tainan",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-tsmc-tainan-description",
    subjectId: "location-tsmc-tainan",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "A city with publicly listed TSMC fabrication operations. This marker does not identify a fab footprint or a specific AI chip production line.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Fab 14A/14B and Fab 18A/18B, Southern Taiwan Science Park, Tainan",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-tsmc-tainan-technical",
    subjectId: "location-tsmc-tainan",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-tsmc-tainan-why",
    subjectId: "location-tsmc-tainan",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Specialized equipment and manufacturing make AI accelerators possible long before a model reaches a data center.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-tsmc-tainan-presence-statement",
    subjectId: "tsmc-tainan-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-tsmc",
        locator:
          "TSMC Fabs — Fab 14A/14B and Fab 18A/18B, Southern Taiwan Science Park, Tainan",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-tsmc-tainan-coordinates-statement",
    subjectId: "tsmc-tainan-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-tsmc-tainan-operations-statement",
    subjectId: "tsmc-tainan-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-location-asml-veldhoven-name",
    subjectId: "location-asml-veldhoven",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "name",
    reviewedText: "ASML · Veldhoven",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-asml-site",
        locator:
          "Veldhoven at a glance — global headquarters, R&D and manufacturing site",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-asml-veldhoven-city",
    subjectId: "location-asml-veldhoven",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "city",
    reviewedText: "Veldhoven, Netherlands",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-asml-site",
        locator:
          "Veldhoven at a glance — global headquarters, R&D and manufacturing site",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Public region/city association only. Display names are concise editorial labels; positions remain rounded illustrative references.",
  },
  {
    id: "review-infra-location-asml-veldhoven-description",
    subjectId: "location-asml-veldhoven",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "description",
    reviewedText:
      "ASML develops and manufactures lithography equipment in Veldhoven. An equipment and research hub is distinct from a foundry or a cloud region.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-asml-site",
        locator: "Veldhoven at a glance; Manufacturing specialty",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-asml-veldhoven-technical",
    subjectId: "location-asml-veldhoven",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "technical",
    reviewedText:
      "Geographic proximity does not establish network topology, supplier relationships, accelerator availability, or a particular workload location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-location-asml-veldhoven-why",
    subjectId: "location-asml-veldhoven",
    contentPath: "src/data/geography/infrastructure.ts",
    field: "why",
    reviewedText:
      "Specialized equipment and manufacturing make AI accelerators possible long before a model reaches a data center.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Listing and engineering context do not establish exact facilities, actual workload routes, supplier contracts, capacity or consumption.",
  },
  {
    id: "review-infra-asml-veldhoven-presence-statement",
    subjectId: "asml-veldhoven-presence",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "The operator’s public documentation lists this region or city association.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-infra-asml-site",
        locator:
          "Veldhoven at a glance — global headquarters, R&D and manufacturing site",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Public geographic listing only",
  },
  {
    id: "review-infra-asml-veldhoven-coordinates-statement",
    subjectId: "asml-veldhoven-coordinates",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Rounded city / region reference; not an exact facility location.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope: "Authored schematic placement",
  },
  {
    id: "review-infra-asml-veldhoven-operations-statement",
    subjectId: "asml-veldhoven-operations",
    contentPath: "src/data/knowledge/claims.ts",
    field: "statement",
    reviewedText:
      "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
    verdict: "Unresolved",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "No operational measurements adopted from the public presence listing.",
  },
  {
    id: "review-infra-supply-0-detail",
    subjectId: "supply-0",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Devices and applications turn model capability into a usable service.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-0-depends",
    subjectId: "supply-0",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText: "Model services and connectivity",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-1-detail",
    subjectId: "supply-1",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Developers train or adapt models; infrastructure providers host computation. These roles may overlap.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-inference",
        locator: "Model serving techniques",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-1-depends",
    subjectId: "supply-1",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText:
      "Compute hardware, networking and facilities; accelerators are common, not required",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-inference",
        locator: "Model serving techniques",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-2-detail",
    subjectId: "supply-2",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Facilities integrate electricity, cooling, servers and network connectivity.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Sections2,4,5 and6",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-2-depends",
    subjectId: "supply-2",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText: "Servers, power systems and cooling",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Sections2,4,5 and6",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-3-detail",
    subjectId: "supply-3",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Server manufacturers integrate chips, memory, circuit boards and interconnects.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Hardware Overview Table1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-3-depends",
    subjectId: "supply-3",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText:
      "Packaged accelerators, host processors, memory and interconnects; HBM depends on accelerator design",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-infra-dgx",
        locator: "Hardware Overview Table1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-4-detail",
    subjectId: "supply-4",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Packaging connects compute dies and memory; memory manufacturers supply stacked high-bandwidth memory.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-cowos",
        locator: "CoWoS-S and CoWoS-R",
      },
      {
        sourceId: "review-infra-hbm",
        locator: "HBM FAQs: stacked DRAM",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-4-depends",
    subjectId: "supply-4",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText: "Fabricated dies, substrates and assembly equipment",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-cowos",
        locator: "CoWoS-S and CoWoS-R",
      },
      {
        sourceId: "review-infra-hbm",
        locator: "HBM FAQs: stacked DRAM",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-5-detail",
    subjectId: "supply-5",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Foundries manufacture chips from designers’ specifications using highly specialized processes.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Types of chipmakers; Tiny skyscrapers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-5-depends",
    subjectId: "supply-5",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText: "Chip designs, lithography, materials and equipment",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Types of chipmakers; Tiny skyscrapers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-6-detail",
    subjectId: "supply-6",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Chip designers create architectures. Equipment makers build lithography and other fabrication tools. They are different roles.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Types of chipmakers; lithography systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-6-depends",
    subjectId: "supply-6",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText: "Research, engineering, software and precision manufacturing",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Types of chipmakers; lithography systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-7-detail",
    subjectId: "supply-7",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Electricity operates compute and facility equipment. Cooling carries away heat.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Sections5 Cooling and6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-7-depends",
    subjectId: "supply-7",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText: "Grids, generation, heat rejection and local resources",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-infra-doe-design",
        locator: "Sections5 Cooling and6 Electrical Systems",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Role-based educational supply-chain summary, not a specific supplier contract or chronological manufacturing recipe.",
  },
  {
    id: "review-infra-supply-8-detail",
    subjectId: "supply-8",
    contentPath: "src/features/reference/content.ts",
    field: "detail",
    reviewedText:
      "Silicon, metals, chemicals, transport and skilled labor support many stages of the chain.",
    verdict: "Unresolved",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Introductory wafer patterning and cleanroom discussion",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Chipmaking source supports silicon wafers and processes, but no inspected primary source establishes the entire mining/refining/transport/labor list.",
  },
  {
    id: "review-infra-supply-8-depends",
    subjectId: "supply-8",
    contentPath: "src/features/reference/content.ts",
    field: "depends",
    reviewedText: "Mining, refining, manufacturing and global transport",
    verdict: "Unresolved",
    evidence: [
      {
        sourceId: "review-infra-chipmaking",
        locator: "Introductory wafer patterning and cleanroom discussion",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_infrastructure",
    scope:
      "Chipmaking source supports silicon wafers and processes, but no inspected primary source establishes the entire mining/refining/transport/labor list.",
  },
];
