import type { Source } from "@/types/atlas";
import type { FactReview } from "@/types/knowledge";

export const termReviewSources: Record<string, Source> = {
  "review-terms-google-ml-glossary": {
    name: "Google Machine Learning Glossary",
    url: "https://developers.google.com/machine-learning/glossary",
    verifiedDate: "2026-12-03",
    scope:
      "Named AI, machine learning, model, language model, large language model, context window and inference entries.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-google-fundamentals": {
    name: "Google ML Fundamentals Glossary",
    url: "https://developers.google.com/machine-learning/glossary/fundamentals",
    verifiedDate: "2026-12-03",
    scope:
      "Deep model, backpropagation and gradient descent entries; neural-network scope.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-hf-tokenizers": {
    name: "Hugging Face tokenization algorithms",
    url: "https://huggingface.co/docs/transformers/en/tokenizer_summary",
    verifiedDate: "2026-12-03",
    scope:
      "Tokenization algorithm differences and vocabulary/special-token examples.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-hf-quantization": {
    name: "Hugging Face quantization overview",
    url: "https://huggingface.co/docs/transformers/en/quantization/overview",
    verifiedDate: "2026-12-03",
    scope:
      "Overview and Choose a method; weight/activation precision trade-offs.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-hf-generation": {
    name: "Hugging Face text generation",
    url: "https://huggingface.co/docs/transformers/en/llm_tutorial",
    verifiedDate: "2026-12-03",
    scope:
      "Text generation introduction and Output length; autoregressive decoder example, not all LLM architectures.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-hf-cache": {
    name: "Hugging Face how caching works",
    url: "https://huggingface.co/docs/transformers/en/cache_explanation",
    verifiedDate: "2026-12-03",
    scope:
      "How caching works and Attention matrices; per-layer past key/value reuse and context/cache memory.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-cuda-introduction": {
    name: "NVIDIA CUDA introduction",
    url: "https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html",
    verifiedDate: "2026-12-03",
    scope:
      "1.1.1 The Graphics Processing Unit; throughput and parallel execution.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-cuda-performance": {
    name: "NVIDIA CUDA Best Practices Guide",
    url: "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html",
    verifiedDate: "2026-12-03",
    scope:
      "Performance metrics, Memory optimizations, Execution configuration optimizations and Instruction optimization.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-nvidia-tensor": {
    name: "NVIDIA Tensor Cores",
    url: "https://www.nvidia.com/en-us/data-center/tensor-cores/",
    verifiedDate: "2026-12-03",
    scope:
      "Introduction and Specifications; supported precision varies by generation.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-micron-hbm": {
    name: "Micron high-bandwidth memory",
    url: "https://www.micron.com/products/memory/hbm",
    verifiedDate: "2026-12-03",
    scope:
      "HBM FAQs: What is high-bandwidth memory? and How does HBM differ from traditional DDR5 memory?",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-rag-paper": {
    name: "Lewis et al. Retrieval-Augmented Generation",
    url: "https://arxiv.org/html/2005.11401v4",
    verifiedDate: "2026-12-03",
    scope:
      "Abstract, Introduction and 2.4 Training: retrieved passages condition generation; generator and retriever may be jointly learned.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-anthropic-agents": {
    name: "Anthropic Building effective agents",
    url: "https://www.anthropic.com/research/building-effective-agents",
    verifiedDate: "2026-12-03",
    scope:
      "What are agents? and Agents; flexible model-directed process, tools, environmental feedback and stopping conditions.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-aws-datacenter": {
    name: "AWS What is a data center?",
    url: "https://aws.amazon.com/what-is/data-center/",
    verifiedDate: "2026-12-03",
    scope:
      "What is inside a data center? Computing, Network and Support infrastructure; broader workloads than AI.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-microsoft-efficiency": {
    name: "Microsoft datacenter efficiency metrics",
    url: "https://datacenters.microsoft.com/sustainability/efficiency/",
    verifiedDate: "2026-12-03",
    scope:
      "What is PUE? and What is WUE? Site annual cooling/humidification liters per IT kWh. No simulator factors adopted.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-corning-fiber": {
    name: "Corning Fiber Optic Basics",
    url: "https://www.corning.com/optical-communications/worldwide/en/home/products/fiber/optical-fiber-basics.html",
    verifiedDate: "2026-12-03",
    scope:
      "Why Is Optical Fiber Important? Glass core transmitting information through reflected light.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-aws-balancing": {
    name: "AWS What is load balancing?",
    url: "https://aws.amazon.com/what-is/load-balancing/",
    verifiedDate: "2026-12-03",
    scope:
      "What is load balancing? Application availability and load-balancing algorithms; health and traffic policy.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-aws-distributed": {
    name: "AWS What is distributed computing?",
    url: "https://aws.amazon.com/what-is/distributed-computing/",
    verifiedDate: "2026-12-03",
    scope:
      "Definition; Benefits and limitations; How does distributed computing work? Message passing and coupling.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-nvidia-parallelism": {
    name: "NVIDIA Megatron Bridge Parallelisms Guide",
    url: "https://docs.nvidia.com/nemo/megatron-bridge/latest/parallelisms.html",
    verifiedDate: "2026-12-03",
    scope:
      "Data Parallelism, Tensor Parallelism, Pipeline Parallelism; particular implementation as an example.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-asml-manufacturing": {
    name: "ASML How microchips are made",
    url: "https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made",
    verifiedDate: "2026-12-03",
    scope:
      "Intro, Tiny skyscrapers and Types of chipmakers; layers/processes and fabless/foundry roles.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-asml-lithography": {
    name: "ASML Lithography principles",
    url: "https://www.asml.com/en/technology/lithography-principles",
    verifiedDate: "2026-12-03",
    scope:
      "Opening paragraphs; projection of mask/reticle pattern through optics onto photosensitive silicon wafer.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-nvidia-10k": {
    name: "NVIDIA fiscal 2026 Form 10-K",
    url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm",
    verifiedDate: "2026-12-03",
    scope:
      "Item 1 Business, Our Businesses and Manufacturing; fabless strategy and third-party foundries/packaging.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-tsmc-profile": {
    name: "TSMC Company Info",
    url: "https://www.tsmc.com/english/aboutTSMC/company_profile",
    verifiedDate: "2026-12-03",
    scope:
      "Company Profile opening paragraph: pure-play foundry manufacturing customers’ products. No volumes adopted.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-aws-regions": {
    name: "AWS EC2 Regions and Zones",
    url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html",
    verifiedDate: "2026-12-03",
    scope:
      "Regions and Zones opening bullets, Regions and Availability Zones; multi-location provider geography.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-google-regions": {
    name: "Google Compute Engine regions and zones",
    url: "https://docs.cloud.google.com/compute/docs/regions-zones",
    verifiedDate: "2026-12-03",
    scope:
      "Identifying a region or zone and Choosing a region and zone; zones and resilience/latency/residency.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-transformer-paper": {
    name: "Vaswani et al. Attention Is All You Need",
    url: "https://arxiv.org/html/1706.03762v7",
    verifiedDate: "2026-12-03",
    scope:
      "3.1 stacks, 3.2 attention, equation1, 3.4 embeddings, 5.3 optimizer; original Transformer only.",
    classification: "Verified public data",
    methodology:
      "Primary source content inspected in the factual editorial review; support is limited to the named sections and field-level ledger.",
    limitations:
      "Educational paraphrase; no claim of universal architecture, operational measurements, precise facility location or independent certification.",
  },
  "review-terms-volta": {
    name: "NVIDIA Volta Tuning Guide",
    url: "https://docs.nvidia.com/cuda/volta-tuning-guide/index.html",
    verifiedDate: "2026-12-03",
    scope:
      "1.4.2 Tensor Core Operations and 1.4.3.1 High Bandwidth Memory; Volta example only.",
    classification: "Verified public data",
    methodology:
      "Primary technical guide inspected; architecture-specific example, not a claim all generations have identical shapes or precision.",
    limitations:
      "Historical architecture guide. Its introductory latest-architecture language is not adopted.",
  },
};

// Literal editorial snapshots: edits to live terms must invalidate review coverage.
export const termReviews: FactReview[] = [
  {
    id: "review-terms-ai-definition",
    subjectId: "term-ai",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "Systems built to perform tasks associated with intelligence.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "artificial intelligence; machine learning entries",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-ai-technical",
    subjectId: "term-ai",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "An umbrella category including learning, planning, perception and language systems.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "artificial intelligence; machine learning entries",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Illustrative examples of the umbrella category, not an exhaustive or standardized AI taxonomy.",
  },
  {
    id: "review-terms-ai-why",
    subjectId: "term-ai",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding AI helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-machine-learning-definition",
    subjectId: "term-machine-learning",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "Methods that learn patterns from examples instead of only explicit rules.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator:
          "machine learning; model entries (neural network and decision tree models)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-machine-learning-technical",
    subjectId: "term-machine-learning",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Learning a model from data; methods include neural networks, decision trees and other approaches.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator:
          "machine learning; model entries (neural network and decision tree models)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-machine-learning-why",
    subjectId: "term-machine-learning",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Machine learning helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-deep-learning-definition",
    subjectId: "term-deep-learning",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "Machine learning using neural networks with many processing layers.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-fundamentals",
        locator: "deep model; backpropagation; gradient descent entries",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-deep-learning-technical",
    subjectId: "term-deep-learning",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Multiple learned processing layers, typically trained using gradient-based optimization.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-google-fundamentals",
        locator: "deep model; backpropagation; gradient descent entries",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-deep-learning-why",
    subjectId: "term-deep-learning",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Deep learning helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-llm-definition",
    subjectId: "term-llm",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A large language model predicts and generates sequences of tokens.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "language model; large language model entries",
      },
      {
        sourceId: "review-terms-hf-generation",
        locator:
          "Text generation opening paragraph; Output length (decoder-only example)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-llm-technical",
    subjectId: "term-llm",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "A language model parameterized by a large neural network, often a decoder transformer.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "language model; large language model entries",
      },
      {
        sourceId: "review-terms-hf-generation",
        locator:
          "Text generation opening paragraph; Output length (decoder-only example)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-llm-why",
    subjectId: "term-llm",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding LLM helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-transformer-definition",
    subjectId: "term-transformer",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A neural architecture that uses attention to combine contextual information.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-transformer-paper",
        locator: "3 Model Architecture; 3.1 Encoder and Decoder Stacks",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-transformer-technical",
    subjectId: "term-transformer",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Blocks combine attention, feed-forward transformations, normalization and residual paths.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-transformer-paper",
        locator: "3 Model Architecture; 3.1 Encoder and Decoder Stacks",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-transformer-why",
    subjectId: "term-transformer",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Transformer helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-token-definition",
    subjectId: "term-token",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A discrete unit represented by a model vocabulary entry, often a text piece or special control symbol.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-terms-hf-tokenizers",
        locator:
          "Tokenization algorithms opening paragraphs; Byte-level BPE special end-of-text token",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-token-technical",
    subjectId: "term-token",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Tokenizer-specific discrete IDs, often byte/subword units rather than whole words.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-hf-tokenizers",
        locator:
          "Tokenization algorithms opening paragraphs; Byte-level BPE special end-of-text token",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-token-why",
    subjectId: "term-token",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Models consume and generate token sequences; tokenization affects context capacity and processing work.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-hf-tokenizers",
        locator:
          "Tokenization algorithms opening paragraphs; Byte-level BPE special end-of-text token",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-token-misconception",
    subjectId: "term-token",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "A token is not always a whole word, and tokenizers differ between models.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-hf-tokenizers",
        locator:
          "Tokenization algorithms opening paragraphs; Byte-level BPE special end-of-text token",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-embedding-definition",
    subjectId: "term-embedding",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A learned list of numbers representing a token or another object.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-transformer-paper",
        locator: "3.4 Embeddings and Softmax",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-embedding-technical",
    subjectId: "term-embedding",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "A vector representation; token embeddings map vocabulary entries to learned vectors.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-transformer-paper",
        locator: "3.4 Embeddings and Softmax",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-embedding-why",
    subjectId: "term-embedding",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Embedding helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-attention-definition",
    subjectId: "term-attention",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A mechanism for combining information from relevant positions.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-transformer-paper",
        locator:
          "3.2 Attention and 3.2.1 Scaled Dot-Product Attention, equation1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-attention-technical",
    subjectId: "term-attention",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText: "Scaled dot-product attention computes softmax(QKᵀ/√dₖ)V.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-transformer-paper",
        locator:
          "3.2 Attention and 3.2.1 Scaled Dot-Product Attention, equation1",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-attention-why",
    subjectId: "term-attention",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Attention helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-inference-definition",
    subjectId: "term-inference",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Using a trained model to compute an output.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "inference; training entries",
      },
      {
        sourceId: "review-terms-hf-generation",
        locator: "Text generation: applying pretrained model with generate()",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-inference-technical",
    subjectId: "term-inference",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Forward computation generally uses fixed model parameters; it is distinct from optimization.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "inference; training entries",
      },
      {
        sourceId: "review-terms-hf-generation",
        locator: "Text generation: applying pretrained model with generate()",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-inference-why",
    subjectId: "term-inference",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Inference is the work performed when a trained model produces an output for an application.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "inference; training entries",
      },
      {
        sourceId: "review-terms-hf-generation",
        locator: "Text generation: applying pretrained model with generate()",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-inference-misconception",
    subjectId: "term-inference",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "Ordinary inference does not automatically update model weights.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "inference; training entries",
      },
      {
        sourceId: "review-terms-hf-generation",
        locator: "Text generation: applying pretrained model with generate()",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-training-definition",
    subjectId: "term-training",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "Changing a model’s parameters using examples and an objective.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-fundamentals",
        locator: "backpropagation; gradient descent entries",
      },
      {
        sourceId: "review-terms-transformer-paper",
        locator: "5.3 Optimizer",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-training-technical",
    subjectId: "term-training",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "In typical neural-network training, an optimizer updates trainable parameters using gradients of a loss.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-google-fundamentals",
        locator: "backpropagation; gradient descent entries",
      },
      {
        sourceId: "review-terms-transformer-paper",
        locator: "5.3 Optimizer",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-training-why",
    subjectId: "term-training",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Training helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-gpu-definition",
    subjectId: "term-gpu",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A processor designed to perform many operations in parallel.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-cuda-introduction",
        locator: "1.1.1 The Graphics Processing Unit",
      },
      {
        sourceId: "review-terms-cuda-performance",
        locator:
          "9.2 Bandwidth; 10 Memory Optimizations; 11 Execution Configuration Optimizations; 12.1 Arithmetic Instructions",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-gpu-technical",
    subjectId: "term-gpu",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Throughput-oriented architecture; AI performance also depends on bandwidth, precision and utilization.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-cuda-introduction",
        locator: "1.1.1 The Graphics Processing Unit",
      },
      {
        sourceId: "review-terms-cuda-performance",
        locator:
          "9.2 Bandwidth; 10 Memory Optimizations; 11 Execution Configuration Optimizations; 12.1 Arithmetic Instructions",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-gpu-why",
    subjectId: "term-gpu",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Neural networks use repeated arithmetic operations that can often be carried out in parallel.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-cuda-introduction",
        locator: "1.1.1 The Graphics Processing Unit",
      },
      {
        sourceId: "review-terms-cuda-performance",
        locator:
          "9.2 Bandwidth; 10 Memory Optimizations; 11 Execution Configuration Optimizations; 12.1 Arithmetic Instructions",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-gpu-misconception",
    subjectId: "term-gpu",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "GPU is a processor category, not a company; NVIDIA is one supplier.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-cuda-introduction",
        locator: "1.1.1 The Graphics Processing Unit",
      },
      {
        sourceId: "review-terms-cuda-performance",
        locator:
          "9.2 Bandwidth; 10 Memory Optimizations; 11 Execution Configuration Optimizations; 12.1 Arithmetic Instructions",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-tensor-core-definition",
    subjectId: "term-tensor-core",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "NVIDIA’s specialized hardware for accelerating matrix operations.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-terms-nvidia-tensor",
        locator: "Introduction and generation-specific precision descriptions",
      },
      {
        sourceId: "review-terms-volta",
        locator:
          "1.4.2 Tensor Core Operations (matrix multiply-accumulate shapes/precision)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-tensor-core-technical",
    subjectId: "term-tensor-core",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Matrix multiply-accumulate units support selected numerical formats and tile shapes.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-nvidia-tensor",
        locator: "Introduction and generation-specific precision descriptions",
      },
      {
        sourceId: "review-terms-volta",
        locator:
          "1.4.2 Tensor Core Operations (matrix multiply-accumulate shapes/precision)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-tensor-core-why",
    subjectId: "term-tensor-core",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Tensor core helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-hbm-definition",
    subjectId: "term-hbm",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "High-bandwidth memory placed close to an accelerator.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-micron-hbm",
        locator:
          "HBM FAQs: What is high-bandwidth memory?; How does HBM differ from traditional DDR5 memory?",
      },
      {
        sourceId: "review-terms-volta",
        locator: "1.4.3.1 High Bandwidth Memory",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-hbm-technical",
    subjectId: "term-hbm",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Stacked DRAM with wide interfaces; capacity and bandwidth constrain model serving.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-micron-hbm",
        locator:
          "HBM FAQs: What is high-bandwidth memory?; How does HBM differ from traditional DDR5 memory?",
      },
      {
        sourceId: "review-terms-volta",
        locator: "1.4.3.1 High Bandwidth Memory",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-hbm-why",
    subjectId: "term-hbm",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding HBM helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-quantization-definition",
    subjectId: "term-quantization",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Representing numbers using fewer bits.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-hf-quantization",
        locator: "Overview opening paragraph; Choose a method",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-quantization-technical",
    subjectId: "term-quantization",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Lower precision can reduce memory and transfer requirements with accuracy and kernel trade-offs.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-hf-quantization",
        locator: "Overview opening paragraph; Choose a method",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-quantization-why",
    subjectId: "term-quantization",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Quantization helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-kv-cache-definition",
    subjectId: "term-kv-cache",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Stored attention information reused while generating text.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-hf-cache",
        locator:
          "How caching works; Attention matrices, per-layer cache paragraph and with/without-caching table",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-kv-cache-technical",
    subjectId: "term-kv-cache",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Per-layer key/value tensors avoid recomputing previous positions during autoregressive decoding.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-hf-cache",
        locator:
          "How caching works; Attention matrices, per-layer cache paragraph and with/without-caching table",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-kv-cache-why",
    subjectId: "term-kv-cache",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding KV cache helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-context-window-definition",
    subjectId: "term-context-window",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "The maximum token sequence a model is configured to consider.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "context window entry",
      },
      {
        sourceId: "review-terms-hf-cache",
        locator: "Attention matrices; cache grows with sequence length",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-context-window-technical",
    subjectId: "term-context-window",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Usable context depends on architecture, positional scheme and serving memory budget.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-google-ml-glossary",
        locator: "context window entry",
      },
      {
        sourceId: "review-terms-hf-cache",
        locator: "Attention matrices; cache grows with sequence length",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Architectural and serving-memory constraints are synthesized from context-window and cache documentation; no model-specific usable limit claimed.",
  },
  {
    id: "review-terms-context-window-why",
    subjectId: "term-context-window",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Context window helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-rag-definition",
    subjectId: "term-rag",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "Retrieving outside information to include in a model’s context.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-rag-paper",
        locator:
          "Abstract; 1 Introduction joint learning paragraph; 2.4 Training",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-rag-technical",
    subjectId: "term-rag",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Retrieval-augmented generation conditions generation on retrieved information. Retrieval during inference does not update weights; RAG systems can also be trained or fine-tuned.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-terms-rag-paper",
        locator:
          "Abstract; 1 Introduction joint learning paragraph; 2.4 Training",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Corrected an absolute no-weight-update claim: retrieval at inference is distinct from jointly training a RAG retriever and generator.",
  },
  {
    id: "review-terms-rag-why",
    subjectId: "term-rag",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding RAG helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-ai-agent-definition",
    subjectId: "term-ai-agent",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A system that uses a model to choose steps or tools toward a goal.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-anthropic-agents",
        locator:
          "What are agents?; Agents (environmental feedback, tool use and stopping conditions)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-ai-agent-technical",
    subjectId: "term-ai-agent",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "An orchestration loop can combine inference, state, tools and termination criteria.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-anthropic-agents",
        locator:
          "What are agents?; Agents (environmental feedback, tool use and stopping conditions)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-ai-agent-why",
    subjectId: "term-ai-agent",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding AI agent helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-data-center-definition",
    subjectId: "term-data-center",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A facility housing computing equipment and its supporting systems.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-datacenter",
        locator:
          "What is a data center?; What is inside a data center?; Support infrastructure",
      },
      {
        sourceId: "review-terms-aws-regions",
        locator: "Regions and Zones opening bullets; Availability Zones",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-data-center-technical",
    subjectId: "term-data-center",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Power distribution, cooling, networking and physical systems support IT loads.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-datacenter",
        locator:
          "What is a data center?; What is inside a data center?; Support infrastructure",
      },
      {
        sourceId: "review-terms-aws-regions",
        locator: "Regions and Zones opening bullets; Availability Zones",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-data-center-why",
    subjectId: "term-data-center",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Computing depends on physical power, cooling and connectivity, not only software.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-datacenter",
        locator:
          "What is a data center?; What is inside a data center?; Support infrastructure",
      },
      {
        sourceId: "review-terms-aws-regions",
        locator: "Regions and Zones opening bullets; Availability Zones",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-data-center-misconception",
    subjectId: "term-data-center",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "Not every data center runs AI, and a cloud region can span several facilities.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-datacenter",
        locator:
          "What is a data center?; What is inside a data center?; Support infrastructure",
      },
      {
        sourceId: "review-terms-aws-regions",
        locator: "Regions and Zones opening bullets; Availability Zones",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-pue-definition",
    subjectId: "term-pue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Facility energy divided by the energy used by IT equipment.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator: "What is PUE? formula (facility energy / computing energy)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-pue-technical",
    subjectId: "term-pue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Power Usage Effectiveness = total facility energy / IT energy over the same boundary and interval.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator: "What is PUE? formula (facility energy / computing energy)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-pue-why",
    subjectId: "term-pue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "PUE distinguishes total facility electricity from the electricity used by IT equipment.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator: "What is PUE? formula (facility energy / computing energy)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-pue-misconception",
    subjectId: "term-pue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "PUE describes overhead, not total energy demand, carbon intensity or model quality.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator: "What is PUE? formula (facility energy / computing energy)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-wue-definition",
    subjectId: "term-wue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "Water use relative to IT energy for a stated site/source boundary and reporting period.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator:
          "What is WUE? annual cooling/humidification liters / annual IT kWh",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Microsoft documents its site cooling/humidification metric. Consumption versus withdrawal and source-water variants require explicitly matching definitions; no numeric simulator factor certified.",
  },
  {
    id: "review-terms-wue-technical",
    subjectId: "term-wue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Site WUE commonly divides annual cooling and humidification water use in liters by annual IT electricity in kWh. Document site/source and consumption/withdrawal boundaries before comparison.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator:
          "What is WUE? annual cooling/humidification liters / annual IT kWh",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Microsoft documents its site cooling/humidification metric. Consumption versus withdrawal and source-water variants require explicitly matching definitions; no numeric simulator factor certified.",
  },
  {
    id: "review-terms-wue-why",
    subjectId: "term-wue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "A water factor is only meaningful with its energy denominator and water-accounting boundary.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator:
          "What is WUE? annual cooling/humidification liters / annual IT kWh",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Microsoft documents its site cooling/humidification metric. Consumption versus withdrawal and source-water variants require explicitly matching definitions; no numeric simulator factor certified.",
  },
  {
    id: "review-terms-wue-misconception",
    subjectId: "term-wue",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "WUE figures can use different water boundaries; compare consumption and withdrawal definitions carefully.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-microsoft-efficiency",
        locator:
          "What is WUE? annual cooling/humidification liters / annual IT kWh",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Microsoft documents its site cooling/humidification metric. Consumption versus withdrawal and source-water variants require explicitly matching definitions; no numeric simulator factor certified.",
  },
  {
    id: "review-terms-fiber-optics-definition",
    subjectId: "term-fiber-optics",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "Communication using light signals through optical fibers, commonly made of glass.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-corning-fiber",
        locator:
          "Why Is Optical Fiber Important? glass core transmitting information through light",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-fiber-optics-technical",
    subjectId: "term-fiber-optics",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Optical fibers carry information encoded in light and connect communications equipment.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-corning-fiber",
        locator:
          "Why Is Optical Fiber Important? glass core transmitting information through light",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-fiber-optics-why",
    subjectId: "term-fiber-optics",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Fiber optics helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-load-balancing-definition",
    subjectId: "term-load-balancing",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Distributing requests across available service resources.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-balancing",
        locator:
          "What is load balancing?; Application availability; load-balancing algorithms",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-load-balancing-technical",
    subjectId: "term-load-balancing",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Traffic distribution uses health, capacity and routing policy; model scheduling is a further layer.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-aws-balancing",
        locator:
          "What is load balancing?; Application availability; load-balancing algorithms",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Health/capacity/policy are supported examples. Distinguishing a model scheduling layer is explanatory architectural scope, not a universal deployment order.",
  },
  {
    id: "review-terms-load-balancing-why",
    subjectId: "term-load-balancing",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Load balancing helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-distributed-computing-definition",
    subjectId: "term-distributed-computing",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Multiple connected computers working on a workload.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-distributed",
        locator:
          "What Is Distributed Computing?; How does distributed computing work?; Client-server Benefits and limitations",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-distributed-computing-technical",
    subjectId: "term-distributed-computing",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Communication and synchronization overhead influence scaling and fault tolerance.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-distributed",
        locator:
          "What Is Distributed Computing?; How does distributed computing work?; Client-server Benefits and limitations",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-distributed-computing-why",
    subjectId: "term-distributed-computing",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Distributed computing helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-parallelism-definition",
    subjectId: "term-parallelism",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Doing multiple pieces of work at the same time.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-nvidia-parallelism",
        locator: "Data Parallelism; Tensor Parallelism; Pipeline Parallelism",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-parallelism-technical",
    subjectId: "term-parallelism",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Data, tensor and pipeline parallelism partition batches, tensors and model layers differently.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-nvidia-parallelism",
        locator: "Data Parallelism; Tensor Parallelism; Pipeline Parallelism",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-parallelism-why",
    subjectId: "term-parallelism",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Parallelism helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-semiconductor-fabrication-definition",
    subjectId: "term-semiconductor-fabrication",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText: "Manufacturing integrated circuits on semiconductor wafers.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-asml-manufacturing",
        locator:
          "Opening wafer-layer paragraphs; Tiny skyscrapers; Types of chipmakers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-semiconductor-fabrication-technical",
    subjectId: "term-semiconductor-fabrication",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Many successive processing and patterning steps build interconnected structures on semiconductor wafers.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-asml-manufacturing",
        locator:
          "Opening wafer-layer paragraphs; Tiny skyscrapers; Types of chipmakers",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-semiconductor-fabrication-why",
    subjectId: "term-semiconductor-fabrication",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Understanding Semiconductor fabrication helps connect the model, hardware and infrastructure layers of this exhibit.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Editorial explanation of why this concept belongs in the exhibit; not an externally measured claim.",
  },
  {
    id: "review-terms-nvidia-definition",
    subjectId: "term-nvidia",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A company that designs GPUs and accelerated-computing hardware and software used for tasks including AI.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-nvidia-10k",
        locator:
          "Item 1 Business: Our Businesses; Manufacturing (fabless strategy; foundries and contract manufacturers)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-nvidia-technical",
    subjectId: "term-nvidia",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Its business includes accelerated computing platforms; chip fabrication relies on third-party manufacturing partners.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-nvidia-10k",
        locator:
          "Item 1 Business: Our Businesses; Manufacturing (fabless strategy; foundries and contract manufacturers)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-nvidia-why",
    subjectId: "term-nvidia",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Company, chip designer and chip factory are different roles in the supply chain.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-nvidia-10k",
        locator:
          "Item 1 Business: Our Businesses; Manufacturing (fabless strategy; foundries and contract manufacturers)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-nvidia-misconception",
    subjectId: "term-nvidia",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "NVIDIA is a company, not a processor category or a foundry manufacturing all its own chips.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-nvidia-10k",
        locator:
          "Item 1 Business: Our Businesses; Manufacturing (fabless strategy; foundries and contract manufacturers)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-tsmc-definition",
    subjectId: "term-tsmc",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A semiconductor foundry that manufactures chips for other companies.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-tsmc-profile",
        locator:
          "Company Profile opening paragraph (manufactures customers’ products)",
      },
      {
        sourceId: "review-terms-asml-manufacturing",
        locator: "Types of chipmakers (foundry vs fabless roles)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-tsmc-technical",
    subjectId: "term-tsmc",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Fabrication operations manufacture integrated circuits; the map lists city associations, not AI chip production volumes.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-tsmc-profile",
        locator:
          "Company Profile opening paragraph (manufactures customers’ products)",
      },
      {
        sourceId: "review-terms-asml-manufacturing",
        locator: "Types of chipmakers (foundry vs fabless roles)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
    notes:
      "Fabrication role supported; statement about this map is an exhibit scope declaration, not production-volume evidence.",
  },
  {
    id: "review-terms-tsmc-why",
    subjectId: "term-tsmc",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Chip design and fabrication are separate supply-chain roles.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-tsmc-profile",
        locator:
          "Company Profile opening paragraph (manufactures customers’ products)",
      },
      {
        sourceId: "review-terms-asml-manufacturing",
        locator: "Types of chipmakers (foundry vs fabless roles)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-asml-definition",
    subjectId: "term-asml",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A company that supplies lithography equipment used in chip manufacturing.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-asml-lithography",
        locator:
          "Opening paragraphs: ASML lithography systems, projection/optics, photosensitive wafer",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-asml-technical",
    subjectId: "term-asml",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "ASML’s lithography systems use light and optics to transfer patterns onto photosensitive wafers during semiconductor fabrication.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-asml-lithography",
        locator:
          "Opening paragraphs: ASML lithography systems, projection/optics, photosensitive wafer",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-asml-why",
    subjectId: "term-asml",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Equipment makers supply the tools that foundries use to manufacture chips.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-asml-lithography",
        locator:
          "Opening paragraphs: ASML lithography systems, projection/optics, photosensitive wafer",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-asml-misconception",
    subjectId: "term-asml",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText:
      "ASML supplies manufacturing tools; it is not a cloud service or a chip foundry.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-asml-lithography",
        locator:
          "Opening paragraphs: ASML lithography systems, projection/optics, photosensitive wafer",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-cloud-region-definition",
    subjectId: "term-cloud-region",
    contentPath: "src/data/knowledge/terms.ts",
    field: "definition",
    reviewedText:
      "A provider-defined geographic area where cloud services run across service zones, according to that provider’s design.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-regions",
        locator:
          "Regions and Zones opening bullets; Regions; Availability Zones",
      },
      {
        sourceId: "review-terms-google-regions",
        locator: "Identifying a region or zone; Choosing a region and zone",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-cloud-region-technical",
    subjectId: "term-cloud-region",
    contentPath: "src/data/knowledge/terms.ts",
    field: "technical",
    reviewedText:
      "Providers define region and zone boundaries differently. Region identifiers describe service geographies and do not identify individual facilities or request paths.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-terms-aws-regions",
        locator:
          "Regions and Zones opening bullets; Regions; Availability Zones",
      },
      {
        sourceId: "review-terms-google-regions",
        locator: "Identifying a region or zone; Choosing a region and zone",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-cloud-region-why",
    subjectId: "term-cloud-region",
    contentPath: "src/data/knowledge/terms.ts",
    field: "why",
    reviewedText:
      "Regions affect service availability, resilience, latency and residency choices.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-regions",
        locator:
          "Regions and Zones opening bullets; Regions; Availability Zones",
      },
      {
        sourceId: "review-terms-google-regions",
        locator: "Identifying a region or zone; Choosing a region and zone",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
  {
    id: "review-terms-cloud-region-misconception",
    subjectId: "term-cloud-region",
    contentPath: "src/data/knowledge/terms.ts",
    field: "misconception",
    reviewedText: "A region is not one data-center building.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-terms-aws-regions",
        locator:
          "Regions and Zones opening bullets; Regions; Availability Zones",
      },
      {
        sourceId: "review-terms-google-regions",
        locator: "Identifying a region or zone; Choosing a region and zone",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_terms",
    scope:
      "Conceptual educational definition and stated distinctions; sources support the named mechanism or role, not every implementation.",
  },
];
