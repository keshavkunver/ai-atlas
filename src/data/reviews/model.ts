import type { Source } from "@/types/atlas";
import type { FactReview } from "@/types/knowledge";

/** Primary-source contents inspected on the stated date; dates never auto-refresh. */
export const modelReviewSources: Record<string, Source> = {
  "review-model-transformer": {
    name: "Vaswani et al. — Attention Is All You Need",
    url: "https://arxiv.org/html/1706.03762v7",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope:
      "Transformer architecture and mathematical operations; journey and lab.",
    methodology:
      "Reviewed sections 3.1–3.5: decoder masking, scaled attention equation (1), feed-forward layers, residuals, embeddings and output projection.",
    limitations:
      "Original encoder–decoder architecture; not a universal description of modern decoder-only models.",
  },
  "review-model-rope": {
    name: "Su et al. — RoFormer",
    url: "https://arxiv.org/html/2104.09864v5",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Positional information in attention.",
    methodology:
      "Reviewed section 3.2, equations (12)–(15): position-dependent rotations of query/key projections.",
    limitations:
      "Evidence for an alternative to additive positional embeddings, not a claim all models use RoPE.",
  },
  "review-model-cache": {
    name: "Hugging Face Transformers — How caching works",
    url: "https://huggingface.co/docs/transformers/main/en/cache_explanation",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Autoregressive KV reuse; journey, lab and inference.",
    methodology:
      "Reviewed Attention matrices and Cache class: tensor axes, per-layer caching and concatenation of cached/current keys and values.",
    limitations:
      "Full-attention cache explanation; tensor payload alone does not predict allocated memory or throughput.",
  },
  "review-model-cache-strategies": {
    name: "Hugging Face Transformers — Cache strategies",
    url: "https://huggingface.co/docs/transformers/main/en/kv_cache",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Cache growth, precision and implementation boundaries.",
    methodology:
      "Reviewed Default cache, Fixed-size cache and Quantized cache sections, including use_cache=False and sliding-window growth limits.",
    limitations:
      "Library-specific implementations; quantized caches can retain additional higher-precision state.",
  },
  "review-model-tokenizers": {
    name: "Hugging Face Transformers — Tokenization algorithms",
    url: "https://huggingface.co/docs/transformers/main/en/tokenizer_summary",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Text vocabulary tokenization; journey and lab.",
    methodology:
      "Reviewed BPE, byte-level BPE, Unigram, SentencePiece and WordPiece descriptions and examples.",
    limitations:
      "Does not validate the local regex as a production tokenizer; token boundaries vary by vocabulary and algorithm.",
  },
  "review-model-sampling": {
    name: "Holtzman et al. — The Curious Case of Neural Text Degeneration",
    url: "https://arxiv.org/html/1904.09751v2",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Autoregressive decoding and sampling.",
    methodology:
      "Reviewed sections 2.1 and 3.1–3.3, especially nucleus threshold equation (2) and renormalization equation (3).",
    limitations:
      "The local top-k then top-p order is a declared exhibit convention, not a universal API contract or a quality guarantee.",
  },
  "review-model-optimization": {
    name: "PyTorch — Optimizing Model Parameters",
    url: "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Gradient training and fixed-weight evaluation.",
    methodology:
      "Reviewed Loss Function, Optimizer and Full Implementation: forward prediction, loss.backward(), optimizer.step() and no_grad() evaluation.",
    limitations:
      "Example gradient-based training, not all possible learning algorithms; no universal training/inference resource ratio.",
  },
  "review-model-autograd": {
    name: "PyTorch — Automatic Differentiation",
    url: "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Gradients, chain rule and forward-only inference.",
    methodology:
      "Reviewed Computing Gradients, Disabling Gradient Tracking and More on Computational Graphs.",
    limitations:
      "Gradient computation itself does not update parameters; update policy belongs to optimizer/application.",
  },
  "review-model-tls": {
    name: "IETF RFC 8446 — TLS 1.3",
    url: "https://www.rfc-editor.org/rfc/rfc8446",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Encrypted transport in the representative journey.",
    methodology:
      "Reviewed section 1: server authentication, optional client authentication, endpoint confidentiality and integrity.",
    limitations:
      "A versioned TLS specification; does not establish a provider’s deployment or end-to-end application encryption.",
  },
  "review-model-routing": {
    name: "IETF RFC 4271 — BGP-4",
    url: "https://www.rfc-editor.org/rfc/rfc4271.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Inter-network routing in the journey.",
    methodology:
      "Reviewed sections 1 and 1.1: inter-autonomous-system reachability, path information and technical administration.",
    limitations:
      "Routing control-plane evidence, not an observed packet trace or a physical fiber route.",
  },
  "review-model-ingress": {
    name: "Kubernetes — Ingress",
    url: "https://kubernetes.io/docs/concepts/services-networking/ingress/",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Representative ingress and backend forwarding.",
    methodology:
      "Reviewed TLS and Load balancing sections: ingress termination and controller-specific routing policies.",
    limitations:
      "One implementation pattern; no claim AI providers use Kubernetes or this ingress configuration.",
  },
  "review-model-balancing": {
    name: "NGINX — Using nginx as HTTP load balancer",
    url: "https://nginx.org/en/docs/http/load_balancing.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Representative application load balancing.",
    methodology:
      "Reviewed Load balancing methods, Weighted load balancing and Health checks.",
    limitations:
      "Concrete HTTP implementation example; GPU inference scheduling is a separate layer.",
  },
  "review-model-parallelism": {
    name: "vLLM — Parallelism and Scaling",
    url: "https://docs.vllm.ai/en/stable/serving/parallelism_scaling/",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Model sharding and accelerator memory.",
    methodology:
      "Reviewed How to decide distributed inference strategy and Single-node deployment: single GPU, tensor and pipeline parallelism.",
    limitations:
      "Serving-framework example; no required GPU count or capacity for an arbitrary model.",
  },
  "review-model-scheduling": {
    name: "vLLM — Optimization and Tuning",
    url: "https://docs.vllm.ai/en/stable/configuration/optimization/",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Batching and inference scheduling.",
    methodology:
      "Reviewed GPU Memory Utilization, Preemption and Chunked Prefill, including token budgets and mixing decode with prefill.",
    limitations:
      "Policies vary across implementations; no measured queue delay or latency claim.",
  },
  "review-model-events": {
    name: "WHATWG HTML Standard — Server-sent events",
    url: "https://html.spec.whatwg.org/multipage/server-sent-events.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Representative response streaming and client event handling.",
    methodology:
      "Reviewed sections 9.2.1 and 9.2.5–9.2.6: HTTP event streams, parsing and dispatch.",
    limitations:
      "One possible streaming protocol; the local preview does not create a network connection.",
  },
  "review-model-unicode": {
    name: "ECMAScript — String iterator",
    url: "https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype-%symbol.iterator%",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Code-point count in the local laboratory.",
    methodology:
      "Reviewed section 22.1.3.36: iteration advances by code-point code-unit count.",
    limitations:
      "Code points are not grapheme clusters or production tokenizer tokens.",
  },
  "review-model-gpu": {
    name: "NVIDIA — CUDA Programming Guide",
    url: "https://docs.nvidia.com/cuda/cuda-programming-guide/index.html",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "GPU parallel computation.",
    methodology:
      "Reviewed CUDA Programming Guide introduction: GPU execution and parallel compute platform.",
    limitations:
      "Does not establish every GPU has a particular matrix unit or memory technology, or measure application speedup.",
  },
  "review-model-h100": {
    name: "NVIDIA — H100 GPU",
    url: "https://www.nvidia.com/en-us/data-center/h100/",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Example of modern AI matrix hardware and high-bandwidth memory.",
    methodology:
      "Reviewed Transformational AI Training, Exascale High-Performance Computing and Accelerated Data Analytics: Tensor Cores, matrix multiply and memory bandwidth.",
    limitations:
      "Vendor hardware description; no advertised speedup or benchmark adopted and no generalization to all GPUs.",
  },
  "review-model-water": {
    name: "Li et al. — Making AI Less Thirsty",
    url: "https://arxiv.org/html/2304.03271v5",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Qualitative variation in electricity/cooling-related water use.",
    methodology:
      "Reviewed sections 1, 2.2 and 4.2: direct cooling, electricity generation and spatial/temporal variation.",
    limitations:
      "Modeling study; no numeric per-prompt estimate adopted here. Its illustrative GPT-3 estimates are not measured universal factors.",
  },
};

/** Static literal field snapshots; do not derive these from current app content. */
export const modelReviews: FactReview[] = [
  {
    id: "review-model-journey-stage-0-description",
    subjectId: "journey-stage-0",
    contentPath: "src/lib/journey.ts#stages[0].description",
    field: "description",
    reviewedText:
      "You write a question. Your device will display the answer as it arrives.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-0-technical",
    subjectId: "journey-stage-0",
    contentPath: "src/lib/journey.ts#stages[0].technical",
    field: "technical",
    reviewedText:
      "A client holds the prompt and establishes a connection to the application endpoint.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-1-description",
    subjectId: "journey-stage-1",
    contentPath: "src/lib/journey.ts#stages[1].description",
    field: "description",
    reviewedText:
      "The application packages your message and settings into a request.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-1-technical",
    subjectId: "journey-stage-1",
    contentPath: "src/lib/journey.ts#stages[1].technical",
    field: "technical",
    reviewedText:
      "The client serializes messages and generation settings into a request payload.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-2-description",
    subjectId: "journey-stage-2",
    contentPath: "src/lib/journey.ts#stages[2].description",
    field: "description",
    reviewedText:
      "Encryption protects information in transit between endpoints.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-tls",
        locator:
          "Section 1: channel authentication, confidentiality and integrity",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-2-technical",
    subjectId: "journey-stage-2",
    contentPath: "src/lib/journey.ts#stages[2].technical",
    field: "technical",
    reviewedText:
      "TLS protects data in transit and authenticates the server; client authentication is optional. TLS endpoints can read plaintext.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-tls",
        locator:
          "Section 1: channel authentication, confidentiality and integrity",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-3-description",
    subjectId: "journey-stage-3",
    contentPath: "src/lib/journey.ts#stages[3].description",
    field: "description",
    reviewedText: "Networks pass the request toward its destination.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-routing",
        locator: "Sections 1 and 1.1: inter-AS routing and Autonomous System",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-3-technical",
    subjectId: "journey-stage-3",
    contentPath: "src/lib/journey.ts#stages[3].technical",
    field: "technical",
    reviewedText:
      "Packets traverse independently operated networks. The actual route can change and is not shown here.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-routing",
        locator: "Sections 1 and 1.1: inter-AS routing and Autonomous System",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-4-description",
    subjectId: "journey-stage-4",
    contentPath: "src/lib/journey.ts#stages[4].description",
    field: "description",
    reviewedText:
      "Light carries data through fiber links, often across many networks.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-4-technical",
    subjectId: "journey-stage-4",
    contentPath: "src/lib/journey.ts#stages[4].technical",
    field: "technical",
    reviewedText:
      "Terrestrial fiber, peering and potentially submarine links connect regions; this is not a measured physical route.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-5-description",
    subjectId: "journey-stage-5",
    contentPath: "src/lib/journey.ts#stages[5].description",
    field: "description",
    reviewedText:
      "The request reaches the edge of the service’s infrastructure.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-ingress",
        locator: "TLS and Load balancing sections",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-5-technical",
    subjectId: "journey-stage-5",
    contentPath: "src/lib/journey.ts#stages[5].technical",
    field: "technical",
    reviewedText:
      "Ingress proxies terminate or forward connections into an application network.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-ingress",
        locator: "TLS and Load balancing sections",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-6-description",
    subjectId: "journey-stage-6",
    contentPath: "src/lib/journey.ts#stages[6].description",
    field: "description",
    reviewedText: "Traffic is spread across available servers.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-balancing",
        locator:
          "Load balancing methods; Weighted load balancing; Health checks",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-6-technical",
    subjectId: "journey-stage-6",
    contentPath: "src/lib/journey.ts#stages[6].technical",
    field: "technical",
    reviewedText:
      "Load balancers route requests using health, capacity and policy; GPU scheduling is a separate concern.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-balancing",
        locator:
          "Load balancing methods; Weighted load balancing; Health checks",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-7-description",
    subjectId: "journey-stage-7",
    contentPath: "src/lib/journey.ts#stages[7].description",
    field: "description",
    reviewedText:
      "The service checks whether and how it can accept the request.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-7-technical",
    subjectId: "journey-stage-7",
    contentPath: "src/lib/journey.ts#stages[7].technical",
    field: "technical",
    reviewedText:
      "Authentication, rate limits, input validation and authorization may run here. AI Atlas performs none of these remotely.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-8-description",
    subjectId: "journey-stage-8",
    contentPath: "src/lib/journey.ts#stages[8].description",
    field: "description",
    reviewedText:
      "The application coordinates the work needed for your answer.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-8-technical",
    subjectId: "journey-stage-8",
    contentPath: "src/lib/journey.ts#stages[8].technical",
    field: "technical",
    reviewedText:
      "An orchestration layer applies application policy and constructs a model request.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-9-description",
    subjectId: "journey-stage-9",
    contentPath: "src/lib/journey.ts#stages[9].description",
    field: "description",
    reviewedText:
      "Your message joins any instructions and conversation history.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-9-technical",
    subjectId: "journey-stage-9",
    contentPath: "src/lib/journey.ts#stages[9].technical",
    field: "technical",
    reviewedText:
      "The context may include system instructions, conversation turns or retrieved documents, subject to a context-window budget.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-10-description",
    subjectId: "journey-stage-10",
    contentPath: "src/lib/journey.ts#stages[10].description",
    field: "description",
    reviewedText: "The application selects an appropriate model service.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-10-technical",
    subjectId: "journey-stage-10",
    contentPath: "src/lib/journey.ts#stages[10].technical",
    field: "technical",
    reviewedText:
      "Routing can depend on model availability, capabilities, latency objectives and capacity.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-11-description",
    subjectId: "journey-stage-11",
    contentPath: "src/lib/journey.ts#stages[11].description",
    field: "description",
    reviewedText: "Text is divided into smaller pieces the model can process.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-tokenizers",
        locator: "BPE, Byte-level BPE, Unigram and SentencePiece",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-11-technical",
    subjectId: "journey-stage-11",
    contentPath: "src/lib/journey.ts#stages[11].technical",
    field: "technical",
    reviewedText:
      "Production tokenizers map byte or subword sequences to vocabulary IDs. The word/punctuation split below is illustrative.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-tokenizers",
        locator: "BPE, Byte-level BPE, Unigram and SentencePiece",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-12-description",
    subjectId: "journey-stage-12",
    contentPath: "src/lib/journey.ts#stages[12].description",
    field: "description",
    reviewedText: "The request waits for a turn alongside other requests.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-scheduling",
        locator: "Preemption; Chunked Prefill and token budget",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-12-technical",
    subjectId: "journey-stage-12",
    contentPath: "src/lib/journey.ts#stages[12].technical",
    field: "technical",
    reviewedText:
      "A scheduler forms batches and manages admission, memory budgets and decode work.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-scheduling",
        locator: "Preemption; Chunked Prefill and token budget",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-13-description",
    subjectId: "journey-stage-13",
    contentPath: "src/lib/journey.ts#stages[13].description",
    field: "description",
    reviewedText: "Accelerators and their memory hold the model and its work.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-parallelism",
        locator:
          "How to decide distributed inference strategy; Single-node deployment",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-13-technical",
    subjectId: "journey-stage-13",
    contentPath: "src/lib/journey.ts#stages[13].technical",
    field: "technical",
    reviewedText:
      "A model can be sharded across accelerators. Allocation is representative; actual serving configurations vary.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-parallelism",
        locator:
          "How to decide distributed inference strategy; Single-node deployment",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "The staged order, deployment and timing are authored examples, not an actual provider trace.",
  },
  {
    id: "review-model-journey-stage-14-description",
    subjectId: "journey-stage-14",
    contentPath: "src/lib/journey.ts#stages[14].description",
    field: "description",
    reviewedText:
      "The model reads the supplied context before writing new text.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices; Cache class",
      },
      {
        sourceId: "review-model-cache-strategies",
        locator: "Default cache: use_cache=False",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-14-technical",
    subjectId: "journey-stage-14",
    contentPath: "src/lib/journey.ts#stages[14].technical",
    field: "technical",
    reviewedText:
      "Prefill processes the supplied context through the transformer blocks. With KV caching enabled, it stores per-layer keys and values for decoding.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices; Cache class",
      },
      {
        sourceId: "review-model-cache-strategies",
        locator: "Default cache: use_cache=False",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-15-description",
    subjectId: "journey-stage-15",
    contentPath: "src/lib/journey.ts#stages[15].description",
    field: "description",
    reviewedText:
      "Attention and neural layers mix information from the context.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Sections 3.1, 3.2 and 3.3",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-15-technical",
    subjectId: "journey-stage-15",
    contentPath: "src/lib/journey.ts#stages[15].technical",
    field: "technical",
    reviewedText:
      "Attention, feed-forward networks, residual pathways and normalization transform hidden representations.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Sections 3.1, 3.2 and 3.3",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-16-description",
    subjectId: "journey-stage-16",
    contentPath: "src/lib/journey.ts#stages[16].description",
    field: "description",
    reviewedText: "The model assigns scores to possible next pieces of text.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Section 3.4 Embeddings and Softmax",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-16-technical",
    subjectId: "journey-stage-16",
    contentPath: "src/lib/journey.ts#stages[16].technical",
    field: "technical",
    reviewedText:
      "The output projection produces vocabulary logits; softmax converts scaled logits into a probability distribution.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Section 3.4 Embeddings and Softmax",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-17-description",
    subjectId: "journey-stage-17",
    contentPath: "src/lib/journey.ts#stages[17].description",
    field: "description",
    reviewedText: "A decoding rule chooses the next token.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-sampling",
        locator: "Sections 2.1 and 3.1–3.3",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-17-technical",
    subjectId: "journey-stage-17",
    contentPath: "src/lib/journey.ts#stages[17].technical",
    field: "technical",
    reviewedText:
      "A sampler or greedy rule chooses a token. Temperature and filtering alter selection; this demo does not run a model.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-sampling",
        locator: "Sections 2.1 and 3.1–3.3",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-18-description",
    subjectId: "journey-stage-18",
    contentPath: "src/lib/journey.ts#stages[18].description",
    field: "description",
    reviewedText: "Each new token becomes context for the next one.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices: per-layer state reuse",
      },
      {
        sourceId: "review-model-sampling",
        locator: "Section 2.1 autoregressive factorization",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-18-technical",
    subjectId: "journey-stage-18",
    contentPath: "src/lib/journey.ts#stages[18].technical",
    field: "technical",
    reviewedText:
      "Autoregressive decoding repeatedly applies transformer blocks, scores and token selection, reusing KV states when caching is enabled, until a stop condition or budget is reached.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices: per-layer state reuse",
      },
      {
        sourceId: "review-model-sampling",
        locator: "Section 2.1 autoregressive factorization",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-19-description",
    subjectId: "journey-stage-19",
    contentPath: "src/lib/journey.ts#stages[19].description",
    field: "description",
    reviewedText: "Small pieces travel back while generation continues.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-events",
        locator: "Sections 9.2.1, 9.2.5 and 9.2.6",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-19-technical",
    subjectId: "journey-stage-19",
    contentPath: "src/lib/journey.ts#stages[19].technical",
    field: "technical",
    reviewedText:
      "The server may stream events over an existing connection rather than waiting for the entire completion.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-events",
        locator: "Sections 9.2.1, 9.2.5 and 9.2.6",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-20-description",
    subjectId: "journey-stage-20",
    contentPath: "src/lib/journey.ts#stages[20].description",
    field: "description",
    reviewedText: "Your device assembles the response into readable text.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-events",
        locator: "Sections 9.2.5 and 9.2.6",
      },
      {
        sourceId: "review-model-optimization",
        locator:
          "Full Implementation: test_loop forward computation without optimizer.step",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-stage-20-technical",
    subjectId: "journey-stage-20",
    contentPath: "src/lib/journey.ts#stages[20].technical",
    field: "technical",
    reviewedText:
      "The client decodes streamed events and renders text. Ordinary inference does not update model weights.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-events",
        locator: "Sections 9.2.5 and 9.2.6",
      },
      {
        sourceId: "review-model-optimization",
        locator:
          "Full Implementation: test_loop forward computation without optimizer.step",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
    notes:
      "Transformer blocks also run during prefill and repeated decoding; the timeline separates concepts, not disjoint execution phases.",
  },
  {
    id: "review-model-journey-response-gpu-response",
    subjectId: "journey-response-gpu",
    contentPath: "src/lib/journey.ts#educationalResponses.gpu",
    field: "response",
    reviewedText:
      "GPUs execute many numerical operations in parallel. Modern AI accelerators combine matrix-processing hardware and high-bandwidth memory to help process repeated neural-network calculations.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-model-gpu",
        locator: "CUDA Programming Guide introduction",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Locally selected authored educational reply; no model generated this response.",
    notes:
      "Primary references support underlying concepts, not an inferred answer or performance benchmark.",
  },
  {
    id: "review-model-journey-response-resources-response",
    subjectId: "journey-response-resources",
    contentPath: "src/lib/journey.ts#educationalResponses.resources",
    field: "response",
    reviewedText:
      "AI needs electricity for computation and supporting systems. Cooling removes heat; water use depends on the cooling design, electricity supply, location and season. There is no universal water amount per prompt.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-model-water",
        locator: "Sections 2.2 and 4.2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Locally selected authored educational reply; no model generated this response.",
    notes:
      "Primary references support underlying concepts, not an inferred answer or performance benchmark.",
  },
  {
    id: "review-model-journey-response-transformer-response",
    subjectId: "journey-response-transformer",
    contentPath: "src/lib/journey.ts#educationalResponses.transformer",
    field: "response",
    reviewedText:
      "A transformer-based language model converts text into tokens, processes their representations through transformer layers, and selects the next token autoregressively. Attention combines contextual information; ordinary inference leaves trained weights unchanged.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Sections 3.1–3.4",
      },
      {
        sourceId: "review-model-optimization",
        locator: "Full Implementation: test_loop",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Locally selected authored educational reply; no model generated this response.",
    notes:
      "Primary references support underlying concepts, not an inferred answer or performance benchmark.",
  },
  {
    id: "review-model-journey-response-default-response",
    subjectId: "journey-response-default",
    contentPath: "src/lib/journey.ts#educationalResponses.default",
    field: "response",
    reviewedText:
      "Your prompt becomes a request, travels across networks, and reaches a model service. Accelerators process context and generate tokens. The response streams back to your device. This is a local educational example, not an answer generated by an AI model.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Locally selected authored educational reply; no model generated this response.",
    notes:
      "Primary references support underlying concepts, not an inferred answer or performance benchmark.",
  },
  {
    id: "review-model-model-stage-0-description",
    subjectId: "model-stage-0",
    contentPath: "src/features/lab/ModelLab.tsx#modelStages[0][1]",
    field: "description",
    reviewedText:
      "Split text into discrete vocabulary pieces. This exhibit splits words and punctuation for illustration; it is not a production tokenizer.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-tokenizers",
        locator: "Tokenization algorithms: BPE and byte-level BPE",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
  },
  {
    id: "review-model-model-stage-1-description",
    subjectId: "model-stage-1",
    contentPath: "src/features/lab/ModelLab.tsx#modelStages[1][1]",
    field: "description",
    reviewedText:
      "Look up learned token vectors. Position information may be added to embeddings or applied within attention, as with rotary encodings. The vectors below are hand-chosen examples.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Sections 3.1–3.5",
      },
      {
        sourceId: "review-model-rope",
        locator: "Section 3.2, equations (12)–(15)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
  },
  {
    id: "review-model-model-stage-2-description",
    subjectId: "model-stage-2",
    contentPath: "src/features/lab/ModelLab.tsx#modelStages[2][1]",
    field: "description",
    reviewedText:
      "Scaled query–key dot products pass through a causal mask and softmax to weight value vectors from the current and earlier positions.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Sections 3.1–3.5",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
  },
  {
    id: "review-model-model-stage-3-description",
    subjectId: "model-stage-3",
    contentPath: "src/features/lab/ModelLab.tsx#modelStages[3][1]",
    field: "description",
    reviewedText:
      "A position-wise neural network transforms each token representation. Residual connections add a sublayer input to its output; normalization placement and design vary.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Sections 3.1–3.5",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
  },
  {
    id: "review-model-model-stage-4-description",
    subjectId: "model-stage-4",
    contentPath: "src/features/lab/ModelLab.tsx#modelStages[4][1]",
    field: "description",
    reviewedText:
      "Project the final hidden state into one score per vocabulary item. Scores are not yet probabilities.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Sections 3.1–3.5",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
  },
  {
    id: "review-model-model-stage-5-description",
    subjectId: "model-stage-5",
    contentPath: "src/features/lab/ModelLab.tsx#modelStages[5][1]",
    field: "description",
    reviewedText:
      "Temperature and candidate filters form a distribution, then a token is sampled. Append it and repeat autoregressively.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-sampling",
        locator: "Sections 3.1–3.3",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual causal transformer text generation; implementation details vary.",
  },
  {
    id: "review-model-lab-context-context",
    subjectId: "lab-context",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.context",
    field: "context",
    reviewedText:
      "This simplified budget assumes input plus generated output share one context limit; model and API limits vary. The splitter above cannot estimate a real model’s token count.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-cacheConfiguration-cacheConfiguration",
    subjectId: "lab-cacheConfiguration",
    contentPath:
      "src/features/lab/ModelLab.tsx#labExplanations.cacheConfiguration",
    field: "cacheConfiguration",
    reviewedText:
      "Toy dense, full-attention cache: 24 layers, 8 KV heads, 64 dimensions; batch 1. Packed K/V payload only; excludes allocator, quantization metadata and higher-precision residuals.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices: tensor shape and per-layer K/V",
      },
      {
        sourceId: "review-model-cache-strategies",
        locator: "Default cache; Fixed-size cache; Quantized cache",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-cacheFormula-cacheFormula",
    subjectId: "lab-cacheFormula",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.cacheFormula",
    field: "cacheFormula",
    reviewedText: "2 × layers × tokens × KV heads × head dimension × bytes",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices: tensor shape and per-layer K/V",
      },
      {
        sourceId: "review-model-cache-strategies",
        locator: "Default cache; Fixed-size cache; Quantized cache",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-cacheLimitations-cacheLimitations",
    subjectId: "lab-cacheLimitations",
    contentPath:
      "src/features/lab/ModelLab.tsx#labExplanations.cacheLimitations",
    field: "cacheLimitations",
    reviewedText:
      "Cached keys and values avoid recomputing past projections. Lower precision reduces this payload; quality and runtime support vary. Sliding-window caches may stop growing. Weights and activations require additional memory.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices: tensor shape and per-layer K/V",
      },
      {
        sourceId: "review-model-cache-strategies",
        locator: "Default cache; Fixed-size cache; Quantized cache",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-matrix-matrix",
    subjectId: "lab-matrix",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.matrix",
    field: "matrix",
    reviewedText:
      "Edit each 2 × 2 matrix. Each result is a row–column dot product.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-embedding-embedding",
    subjectId: "lab-embedding",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.embedding",
    field: "embedding",
    reviewedText:
      "Hand-chosen 3D vectors. Illustrative geometry, not a learned embedding.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-cosineFormula-cosineFormula",
    subjectId: "lab-cosineFormula",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.cosineFormula",
    field: "cosineFormula",
    reviewedText: "cos(θ) = (a · b) / (‖a‖ ‖b‖)",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-attention-attention",
    subjectId: "lab-attention",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.attention",
    field: "attention",
    reviewedText:
      "Calculated from two-dimensional vectors. Keys: [1,0], [.7,.7], [0,1]. Select any cell to inspect its query row. Future positions are masked.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Section 3.2.1 equation (1); Section 3.2.3 causal masking",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-attentionFormula-attentionFormula",
    subjectId: "lab-attentionFormula",
    contentPath:
      "src/features/lab/ModelLab.tsx#labExplanations.attentionFormula",
    field: "attentionFormula",
    reviewedText: "softmax(QKᵀ / √dₖ + causal mask) V",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-transformer",
        locator: "Section 3.2.1 equation (1); Section 3.2.3 causal masking",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-sampling-sampling",
    subjectId: "lab-sampling",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.sampling",
    field: "sampling",
    reviewedText:
      "Stable softmax → top-k → renormalize → smallest nucleus reaching top-p → renormalize. A deterministic pseudo-random generator selects the toy sample; this is not a model response.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-sampling",
        locator: "Sections 3.1–3.3; equations (2) and (3)",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-lab-codePointUnit-codePointUnit",
    subjectId: "lab-codePointUnit",
    contentPath: "src/features/lab/ModelLab.tsx#labExplanations.codePointUnit",
    field: "codePointUnit",
    reviewedText: "Unicode code points",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-unicode",
        locator: "Section 22.1.3.36 String.prototype [ %Symbol.iterator% ]",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Local toy calculation; no production model parameters, latency or resource consumption measured.",
  },
  {
    id: "review-model-training-step-0-description",
    subjectId: "training-step-0",
    contentPath: "src/features/reference/content.ts#trainingSteps[0][1]",
    field: "description",
    reviewedText:
      "Collect, filter and structure examples. Data quality shapes what the model can learn.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-model-optimization",
        locator: "Loss Function; Optimizer; Full Implementation",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-training-step-1-description",
    subjectId: "training-step-1",
    contentPath: "src/features/reference/content.ts#trainingSteps[1][1]",
    field: "description",
    reviewedText: "Run examples through the model to predict outputs.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-optimization",
        locator: "Loss Function; Optimizer; Full Implementation",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-training-step-2-description",
    subjectId: "training-step-2",
    contentPath: "src/features/reference/content.ts#trainingSteps[2][1]",
    field: "description",
    reviewedText:
      "Compare predictions with the training objective to quantify error.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-optimization",
        locator: "Loss Function; Optimizer; Full Implementation",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-training-step-3-description",
    subjectId: "training-step-3",
    contentPath: "src/features/reference/content.ts#trainingSteps[3][1]",
    field: "description",
    reviewedText:
      "Use the chain rule to calculate gradients for trainable parameters.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-autograd",
        locator: "Computing Gradients; More on Computational Graphs",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-training-step-4-description",
    subjectId: "training-step-4",
    contentPath: "src/features/reference/content.ts#trainingSteps[4][1]",
    field: "description",
    reviewedText:
      "An optimizer adjusts weights. This is the parameter-changing step.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-optimization",
        locator: "Loss Function; Optimizer; Full Implementation",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-training-step-5-description",
    subjectId: "training-step-5",
    contentPath: "src/features/reference/content.ts#trainingSteps[5][1]",
    field: "description",
    reviewedText:
      "Save checkpoints, evaluate and optionally post-train before serving.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-model-optimization",
        locator: "Loss Function; Optimizer; Full Implementation",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-inference-step-0-description",
    subjectId: "inference-step-0",
    contentPath: "src/features/reference/content.ts#inferenceSteps[0][1]",
    field: "description",
    reviewedText: "Prepare context and validate the user request.",
    verdict: "Illustrative",
    evidence: [
      {
        sourceId: "review-model-optimization",
        locator: "Loss Function; Optimizer; Full Implementation",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-inference-step-1-description",
    subjectId: "inference-step-1",
    contentPath: "src/features/reference/content.ts#inferenceSteps[1][1]",
    field: "description",
    reviewedText: "Convert text to vocabulary indices.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-tokenizers",
        locator: "Tokenization algorithms: BPE, byte-level BPE and WordPiece",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-inference-step-2-description",
    subjectId: "inference-step-2",
    contentPath: "src/features/reference/content.ts#inferenceSteps[2][1]",
    field: "description",
    reviewedText:
      "Process the context; caching implementations store per-layer keys and values for decoding.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices; Cache class",
      },
      {
        sourceId: "review-model-optimization",
        locator: "Full Implementation: test_loop",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-inference-step-3-description",
    subjectId: "inference-step-3",
    contentPath: "src/features/reference/content.ts#inferenceSteps[3][1]",
    field: "description",
    reviewedText:
      "Predict and select the next token using the trained weights.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-sampling",
        locator: "Section 2.1; Sections 3.1–3.3",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-inference-step-4-description",
    subjectId: "inference-step-4",
    contentPath: "src/features/reference/content.ts#inferenceSteps[4][1]",
    field: "description",
    reviewedText:
      "Append the selected token and continue. Ordinary generation keeps weights fixed.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-cache",
        locator: "Attention matrices; Cache class",
      },
      {
        sourceId: "review-model-optimization",
        locator: "Full Implementation: test_loop",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-inference-step-5-description",
    subjectId: "inference-step-5",
    contentPath: "src/features/reference/content.ts#inferenceSteps[5][1]",
    field: "description",
    reviewedText:
      "Send output to the client; ordinary inference does not retrain the model.",
    verdict: "Supported",
    evidence: [
      {
        sourceId: "review-model-events",
        locator: "Sections 9.2.1 and 9.2.5",
      },
      {
        sourceId: "review-model-optimization",
        locator: "Full Implementation: test_loop",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Conceptual gradient-based training versus ordinary autoregressive inference; six displayed steps are not synchronized or exhaustive.",
  },
  {
    id: "review-model-training-comparison-training",
    subjectId: "training-comparison",
    contentPath:
      "src/features/reference/ReferenceExplorer.tsx#referenceExplanations.training",
    field: "training",
    reviewedText:
      "Backpropagation computes gradients; the optimizer uses them to update trainable weights. Saved activations, gradients and optimizer state can add memory requirements.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-autograd",
        locator: "Computing Gradients; Disabling Gradient Tracking",
      },
      {
        sourceId: "review-model-optimization",
        locator: "Optimizer; Full Implementation",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Illustrative comparison; excludes training-time adaptation and makes no universal cost/latency ratio claim.",
  },
  {
    id: "review-model-training-comparison-inference",
    subjectId: "training-comparison",
    contentPath:
      "src/features/reference/ReferenceExplorer.tsx#referenceExplanations.inference",
    field: "inference",
    reviewedText:
      "Ordinary inference uses forward computation with fixed weights. A dense full-attention KV payload scales with cached length and batch size; windowed and preallocated caches behave differently.",
    verdict: "Corrected",
    evidence: [
      {
        sourceId: "review-model-autograd",
        locator: "Computing Gradients; Disabling Gradient Tracking",
      },
      {
        sourceId: "review-model-optimization",
        locator: "Optimizer; Full Implementation",
      },
      {
        sourceId: "review-model-cache-strategies",
        locator: "Default cache; Fixed-size cache",
      },
      {
        sourceId: "review-model-scheduling",
        locator: "Preemption; Chunked Prefill",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Illustrative comparison; excludes training-time adaptation and makes no universal cost/latency ratio claim.",
  },
  {
    id: "review-model-training-comparison-comparison",
    subjectId: "training-comparison",
    contentPath:
      "src/features/reference/ReferenceExplorer.tsx#referenceExplanations.comparison",
    field: "comparison",
    reviewedText:
      "Training emphasizes throughput over many examples and often stores gradients and optimizer state. Inference balances latency, throughput, model memory and KV-cache capacity. Neither has a universal per-request energy or water figure.",
    verdict: "Qualified",
    evidence: [
      {
        sourceId: "review-model-autograd",
        locator: "Computing Gradients; Disabling Gradient Tracking",
      },
      {
        sourceId: "review-model-optimization",
        locator: "Optimizer; Full Implementation",
      },
      {
        sourceId: "review-model-cache-strategies",
        locator: "Default cache; Fixed-size cache",
      },
      {
        sourceId: "review-model-scheduling",
        locator: "Preemption; Chunked Prefill",
      },
      {
        sourceId: "review-model-water",
        locator: "Sections 2.2 and 4.2",
      },
    ],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Illustrative comparison; excludes training-time adaptation and makes no universal cost/latency ratio claim.",
  },
  {
    id: "review-model-training-comparison-illustrativeWeights",
    subjectId: "training-comparison",
    contentPath:
      "src/features/reference/ReferenceExplorer.tsx#referenceExplanations.illustrativeWeights",
    field: "illustrativeWeights",
    reviewedText: "Three illustrative values, not a real model.",
    verdict: "Illustrative",
    evidence: [],
    reviewedDate: "2026-12-03",
    reviewer: "/root/fact_model",
    scope:
      "Illustrative comparison; excludes training-time adaptation and makes no universal cost/latency ratio claim.",
  },
];

export function sourcesForModelSubject(subjectId: string): Source[] {
  const ids = new Set(
    modelReviews
      .filter((review) => review.subjectId === subjectId)
      .flatMap((review) => review.evidence.map((item) => item.sourceId)),
  );
  return [...ids].map((id) => modelReviewSources[id]).filter(Boolean);
}
