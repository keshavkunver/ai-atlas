import { modelReviewSources } from "../reviews/model";
import { termReviewSources } from "../reviews/terms";
import { infrastructureReviewSources } from "../reviews/infrastructure";
import { environmentReviewSources } from "../reviews/environment";
import type { Source } from "@/types/atlas";
const reference = (
  name: string,
  url: string,
  scope: string,
  reviewed = false,
): Source => ({
  name,
  url,
  scope,
  ...(reviewed ? { verifiedDate: "2026-12-03" } : {}),
  classification: "Verified public data",
  methodology:
    "Primary reference. Support is limited to the stated scope and individual evidence locators; a citation is not certification of the entire exhibit.",
  limitations:
    "No operational measurements, equipment availability, exact facility coordinates or request routes inferred. Educational summaries omit implementation-specific detail.",
});
export const sources: Record<string, Source> = {
  ...modelReviewSources,
  ...termReviewSources,
  ...infrastructureReviewSources,
  ...environmentReviewSources,
  "aws-regions": reference(
    "AWS Regions documentation",
    "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html",
    "Available AWS Regions table: eight named regions and provider codes.",
    true,
  ),
  "google-regions": reference(
    "Google Compute Engine regions and zones",
    "https://docs.cloud.google.com/compute/docs/regions-zones",
    "Location table: us-central1, europe-west1 and asia-south1.",
    true,
  ),
  "tsmc-fabs": reference(
    "TSMC fab locations",
    "https://www.tsmc.com/english/aboutTSMC/TSMC_Fabs",
    "Named fabrication listings in Hsinchu and Tainan.",
    true,
  ),
  "asml-veldhoven": reference(
    "ASML Veldhoven",
    "https://www.asml.com/en/company/about-asml/locations/veldhoven",
    "Headquarters and equipment development/manufacturing association.",
    true,
  ),
  "nvidia-10k": reference(
    "NVIDIA fiscal 2026 Form 10-K",
    "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm",
    "Our Businesses and Manufacturing: company role and manufacturing partners.",
    true,
  ),
  "doe-datacenters": reference(
    "DOE energy efficiency in data centers",
    "https://www.energy.gov/cmei/femp/energy-efficiency-data-centers",
    "Data-center engineering guidance and support systems; conceptual reference, no adopted numeric factors.",
  ),
  "nvidia-dgx": reference(
    "NVIDIA DGX H100 introduction",
    "https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html",
    "Example accelerator server components; not a universal server configuration.",
  ),
  "transformer-paper": reference(
    "Attention Is All You Need",
    "https://arxiv.org/abs/1706.03762",
    "Original Transformer architecture, attention, embeddings and training; not every later model variant.",
  ),
  "rag-paper": reference(
    "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    "https://arxiv.org/abs/2005.11401",
    "Original retrieval-augmented generation formulation; modern RAG systems vary.",
  ),
  "hf-generation": reference(
    "Hugging Face text generation",
    "https://huggingface.co/docs/transformers/main/en/llm_tutorial",
    "Token-based text generation and inference in Transformers.",
  ),
  "hf-cache": reference(
    "Hugging Face cache strategies",
    "https://huggingface.co/docs/transformers/main/en/kv_cache",
    "Autoregressive key/value caching and memory trade-offs.",
  ),
  "nvidia-tensor": reference(
    "NVIDIA Tensor Cores",
    "https://www.nvidia.com/en-us/data-center/tensor-cores/",
    "Specialized matrix operations; capabilities vary by hardware generation.",
  ),
  "microsoft-efficiency": reference(
    "Microsoft data-center energy and water metrics",
    "https://datacenters.microsoft.com/sustainability/efficiency/",
    "PUE and WUE definitions and measurement boundaries; no numeric values adopted.",
  ),
  "asml-lithography": reference(
    "ASML lithography principles",
    "https://www.asml.com/en/technology/lithography-principles",
    "Lithography role in integrated-circuit manufacturing.",
  ),
  "google-ml-glossary": reference(
    "Google Machine Learning Glossary",
    "https://developers.google.com/machine-learning/glossary",
    "Named entries for AI, machine learning, deep models and quantization; conceptual reference.",
  ),
  "aws-balancing": reference(
    "AWS Elastic Load Balancing guide",
    "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
    "Traffic distribution and target health; not a description of all model schedulers.",
  ),
  "hf-agents": reference(
    "Hugging Face: What are agents?",
    "https://huggingface.co/docs/smolagents/conceptual_guides/intro_agents",
    "Model outputs controlling workflow and tool use; definitions of agent vary.",
  ),
  "nvidia-parallelism": reference(
    "NVIDIA Megatron Bridge parallelisms guide",
    "https://docs.nvidia.com/nemo/megatron-bridge/latest/parallelisms.html",
    "Data, tensor and pipeline parallelism; implementation-specific training reference.",
  ),
  "aws-distributed": reference(
    "AWS distributed computing overview",
    "https://aws.amazon.com/what-is/distributed-computing/",
    "Connected computers working together, coordination and scaling trade-offs.",
  ),
  "corning-fiber": reference(
    "Corning optical fiber educational resources",
    "https://www.corning.com/optical-communications/worldwide/en/home/products/fiber/optical-fiber-basics/lesson-in-a-box.html",
    "Glass optical fibers transmitting information encoded in pulses of light; no mapped routes inferred.",
  ),
};
