import type { Term } from "@/types/knowledge";
import { termReviewSources as sources } from "../reviews/terms";
const legacy: {
  term: string;
  definition: string;
  technical: string;
  level: number;
}[] = [
  {
    term: "AI",
    definition: "Systems built to perform tasks associated with intelligence.",
    technical:
      "An umbrella category including learning, planning, perception and language systems.",
    level: 1,
  },
  {
    term: "Machine learning",
    definition:
      "Methods that learn patterns from examples instead of only explicit rules.",
    technical:
      "Learning a model from data; methods include neural networks, decision trees and other approaches.",
    level: 6,
  },
  {
    term: "Deep learning",
    definition:
      "Machine learning using neural networks with many processing layers.",
    technical:
      "Multiple learned processing layers, typically trained using gradient-based optimization.",
    level: 6,
  },
  {
    term: "LLM",
    definition:
      "A large language model predicts and generates sequences of tokens.",
    technical:
      "A language model parameterized by a large neural network, often a decoder transformer.",
    level: 6,
  },
  {
    term: "Transformer",
    definition:
      "A neural architecture that uses attention to combine contextual information.",
    technical:
      "Blocks combine attention, feed-forward transformations, normalization and residual paths.",
    level: 6,
  },
  {
    term: "Token",
    definition:
      "A discrete unit represented by a model vocabulary entry, often a text piece or special control symbol.",
    technical:
      "Tokenizer-specific discrete IDs, often byte/subword units rather than whole words.",
    level: 6,
  },
  {
    term: "Embedding",
    definition:
      "A learned list of numbers representing a token or another object.",
    technical:
      "A vector representation; token embeddings map vocabulary entries to learned vectors.",
    level: 6,
  },
  {
    term: "Attention",
    definition:
      "A mechanism for combining information from relevant positions.",
    technical: "Scaled dot-product attention computes softmax(QKᵀ/√dₖ)V.",
    level: 7,
  },
  {
    term: "Inference",
    definition: "Using a trained model to compute an output.",
    technical:
      "Forward computation generally uses fixed model parameters; it is distinct from optimization.",
    level: 6,
  },
  {
    term: "Training",
    definition:
      "Changing a model’s parameters using examples and an objective.",
    technical:
      "In typical neural-network training, an optimizer updates trainable parameters using gradients of a loss.",
    level: 6,
  },
  {
    term: "GPU",
    definition: "A processor designed to perform many operations in parallel.",
    technical:
      "Throughput-oriented architecture; AI performance also depends on bandwidth, precision and utilization.",
    level: 5,
  },
  {
    term: "Tensor core",
    definition:
      "NVIDIA’s specialized hardware for accelerating matrix operations.",
    technical:
      "Matrix multiply-accumulate units support selected numerical formats and tile shapes.",
    level: 5,
  },
  {
    term: "HBM",
    definition: "High-bandwidth memory placed close to an accelerator.",
    technical:
      "Stacked DRAM with wide interfaces; capacity and bandwidth constrain model serving.",
    level: 5,
  },
  {
    term: "Quantization",
    definition: "Representing numbers using fewer bits.",
    technical:
      "Lower precision can reduce memory and transfer requirements with accuracy and kernel trade-offs.",
    level: 5,
  },
  {
    term: "KV cache",
    definition: "Stored attention information reused while generating text.",
    technical:
      "Per-layer key/value tensors avoid recomputing previous positions during autoregressive decoding.",
    level: 6,
  },
  {
    term: "Context window",
    definition: "The maximum token sequence a model is configured to consider.",
    technical:
      "Usable context depends on architecture, positional scheme and serving memory budget.",
    level: 6,
  },
  {
    term: "RAG",
    definition:
      "Retrieving outside information to include in a model’s context.",
    technical:
      "Retrieval-augmented generation conditions generation on retrieved information. Retrieval during inference does not update weights; RAG systems can also be trained or fine-tuned.",
    level: 6,
  },
  {
    term: "AI agent",
    definition:
      "A system that uses a model to choose steps or tools toward a goal.",
    technical:
      "An orchestration loop can combine inference, state, tools and termination criteria.",
    level: 6,
  },
  {
    term: "Data center",
    definition:
      "A facility housing computing equipment and its supporting systems.",
    technical:
      "Power distribution, cooling, networking and physical systems support IT loads.",
    level: 3,
  },
  {
    term: "PUE",
    definition: "Facility energy divided by the energy used by IT equipment.",
    technical:
      "Power Usage Effectiveness = total facility energy / IT energy over the same boundary and interval.",
    level: 3,
  },
  {
    term: "WUE",
    definition:
      "Water use relative to IT energy for a stated site/source boundary and reporting period.",
    technical:
      "Site WUE commonly divides annual cooling and humidification water use in liters by annual IT electricity in kWh. Document site/source and consumption/withdrawal boundaries before comparison.",
    level: 3,
  },
  {
    term: "Fiber optics",
    definition:
      "Communication using light signals through optical fibers, commonly made of glass.",
    technical:
      "Optical fibers carry information encoded in light and connect communications equipment.",
    level: 2,
  },
  {
    term: "Load balancing",
    definition: "Distributing requests across available service resources.",
    technical:
      "Traffic distribution uses health, capacity and routing policy; model scheduling is a further layer.",
    level: 4,
  },
  {
    term: "Distributed computing",
    definition: "Multiple connected computers working on a workload.",
    technical:
      "Communication and synchronization overhead influence scaling and fault tolerance.",
    level: 4,
  },
  {
    term: "Parallelism",
    definition: "Doing multiple pieces of work at the same time.",
    technical:
      "Data, tensor and pipeline parallelism partition batches, tensors and model layers differently.",
    level: 4,
  },
  {
    term: "Semiconductor fabrication",
    definition: "Manufacturing integrated circuits on semiconductor wafers.",
    technical:
      "Many successive processing and patterning steps build interconnected structures on semiconductor wafers.",
    level: 1,
  },
];

const ids = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const aliases: Record<string, string[]> = {
  ai: ["artificial intelligence"],
  llm: ["large language model"],
  gpu: ["graphics processing unit", "GPUs"],
  hbm: ["high-bandwidth memory"],
  pue: ["Power Usage Effectiveness"],
  wue: ["Water Usage Effectiveness"],
  rag: ["retrieval-augmented generation"],
  "kv-cache": ["key-value cache"],
  "data-center": ["data centers", "datacenter"],
};
const references: Record<string, string[]> = {
  "fiber-optics": ["review-terms-corning-fiber"],
  parallelism: ["review-terms-nvidia-parallelism"],
  "distributed-computing": ["review-terms-aws-distributed"],
  ai: ["review-terms-google-ml-glossary"],
  "machine-learning": ["review-terms-google-ml-glossary"],
  "deep-learning": ["review-terms-google-fundamentals"],
  quantization: ["review-terms-hf-quantization"],
  "ai-agent": ["review-terms-anthropic-agents"],
  "load-balancing": ["review-terms-aws-balancing"],
  transformer: ["review-terms-transformer-paper"],
  attention: ["review-terms-transformer-paper"],
  embedding: ["review-terms-transformer-paper"],
  training: [
    "review-terms-google-fundamentals",
    "review-terms-transformer-paper",
  ],
  llm: ["review-terms-hf-generation"],
  token: ["review-terms-hf-tokenizers"],
  inference: ["review-terms-hf-generation"],
  "kv-cache": ["review-terms-hf-cache"],
  "context-window": [
    "review-terms-google-ml-glossary",
    "review-terms-hf-cache",
  ],
  gpu: ["review-terms-cuda-introduction", "review-terms-cuda-performance"],
  "tensor-core": ["review-terms-nvidia-tensor", "review-terms-volta"],
  hbm: ["review-terms-micron-hbm"],
  rag: ["review-terms-rag-paper"],
  "data-center": ["review-terms-aws-datacenter", "review-terms-aws-regions"],
  pue: ["review-terms-microsoft-efficiency"],
  wue: ["review-terms-microsoft-efficiency"],
  "semiconductor-fabrication": ["review-terms-asml-manufacturing"],
};
const contextNotes: Record<string, { why: string; misconception: string }> = {
  "data-center": {
    why: "Computing depends on physical power, cooling and connectivity, not only software.",
    misconception:
      "Not every data center runs AI, and a cloud region can span several facilities.",
  },
  gpu: {
    why: "Neural networks use repeated arithmetic operations that can often be carried out in parallel.",
    misconception:
      "GPU is a processor category, not a company; NVIDIA is one supplier.",
  },
  token: {
    why: "Models consume and generate token sequences; tokenization affects context capacity and processing work.",
    misconception:
      "A token is not always a whole word, and tokenizers differ between models.",
  },
  inference: {
    why: "Inference is the work performed when a trained model produces an output for an application.",
    misconception:
      "Ordinary inference does not automatically update model weights.",
  },
  pue: {
    why: "PUE distinguishes total facility electricity from the electricity used by IT equipment.",
    misconception:
      "PUE describes overhead, not total energy demand, carbon intensity or model quality.",
  },
  wue: {
    why: "A water factor is only meaningful with its energy denominator and water-accounting boundary.",
    misconception:
      "WUE figures can use different water boundaries; compare consumption and withdrawal definitions carefully.",
  },
};
export const terms: Term[] = legacy.map((entry) => {
  const id = ids(entry.term);
  return {
    ...entry,
    id,
    level: entry.level as Term["level"],
    aliases: aliases[id] ?? [],
    kind: ["gpu", "hbm", "tensor-core"].includes(id)
      ? "Hardware"
      : ["pue", "wue"].includes(id)
        ? "Metric"
        : id === "data-center"
          ? "Facility"
          : [
                "fiber-optics",
                "distributed-computing",
                "load-balancing",
                "parallelism",
                "semiconductor-fabrication",
              ].includes(id)
            ? "Infrastructure"
            : "Model concept",
    why:
      contextNotes[id]?.why ??
      `Understanding ${entry.term} helps connect the model, hardware and infrastructure layers of this exhibit.`,
    misconception: contextNotes[id]?.misconception,
    relatedTermIds:
      id === "gpu"
        ? ["nvidia", "data-center"]
        : id === "token"
          ? ["llm", "inference"]
          : [],
    sources: (references[id] ?? []).map((key) => sources[key]),
  };
});
terms.push(
  {
    id: "nvidia",
    term: "NVIDIA",
    aliases: [],
    kind: "Company",
    definition:
      "A company that designs GPUs and accelerated-computing hardware and software used for tasks including AI.",
    technical:
      "Its business includes accelerated computing platforms; chip fabrication relies on third-party manufacturing partners.",
    why: "Company, chip designer and chip factory are different roles in the supply chain.",
    misconception:
      "NVIDIA is a company, not a processor category or a foundry manufacturing all its own chips.",
    level: 5,
    relatedTermIds: ["gpu", "tsmc"],
    sources: [sources["review-terms-nvidia-10k"]],
  },
  {
    id: "tsmc",
    term: "TSMC",
    aliases: ["Taiwan Semiconductor Manufacturing Company"],
    kind: "Company",
    definition:
      "A semiconductor foundry that manufactures chips for other companies.",
    technical:
      "Fabrication operations manufacture integrated circuits; the map lists city associations, not AI chip production volumes.",
    why: "Chip design and fabrication are separate supply-chain roles.",
    level: 1,
    relatedTermIds: ["semiconductor-fabrication", "asml"],
    sources: [sources["review-terms-tsmc-profile"]],
  },
  {
    id: "asml",
    term: "ASML",
    aliases: [],
    kind: "Company",
    definition:
      "A company that supplies lithography equipment used in chip manufacturing.",
    technical:
      "ASML’s lithography systems use light and optics to transfer patterns onto photosensitive wafers during semiconductor fabrication.",
    why: "Equipment makers supply the tools that foundries use to manufacture chips.",
    misconception:
      "ASML supplies manufacturing tools; it is not a cloud service or a chip foundry.",
    level: 1,
    relatedTermIds: ["semiconductor-fabrication", "tsmc"],
    sources: [sources["review-terms-asml-lithography"]],
  },
  {
    id: "cloud-region",
    term: "Cloud region",
    aliases: ["cloud regions"],
    kind: "Infrastructure",
    definition:
      "A provider-defined geographic area where cloud services run across service zones, according to that provider’s design.",
    technical:
      "Providers define region and zone boundaries differently. Region identifiers describe service geographies and do not identify individual facilities or request paths.",
    why: "Regions affect service availability, resilience, latency and residency choices.",
    misconception: "A region is not one data-center building.",
    level: 2,
    relatedTermIds: ["data-center"],
    sources: [
      sources["review-terms-aws-regions"],
      sources["review-terms-google-regions"],
    ],
  },
);
