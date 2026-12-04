import type { Level } from "../types/atlas";
export interface JourneyStage {
  name: string;
  layer: string;
  level: Level;
  description: string;
  technical: string;
}
const stage = (
  name: string,
  layer: string,
  level: Level,
  description: string,
  technical: string,
): JourneyStage => ({ name, layer, level, description, technical });
export const stages: JourneyStage[] = [
  stage(
    "Your device",
    "CLIENT",
    1,
    "You write a question. Your device will display the answer as it arrives.",
    "A client holds the prompt and establishes a connection to the application endpoint.",
  ),
  stage(
    "Request preparation",
    "CLIENT",
    1,
    "The application packages your message and settings into a request.",
    "The client serializes messages and generation settings into a request payload.",
  ),
  stage(
    "Encrypted connection",
    "NETWORK",
    1,
    "Encryption protects information in transit between endpoints.",
    "TLS protects data in transit and authenticates the server; client authentication is optional. TLS endpoints can read plaintext.",
  ),
  stage(
    "Internet routing",
    "NETWORK",
    1,
    "Networks pass the request toward its destination.",
    "Packets traverse independently operated networks. The actual route can change and is not shown here.",
  ),
  stage(
    "Fiber connectivity",
    "NETWORK",
    2,
    "Light carries data through fiber links, often across many networks.",
    "Terrestrial fiber, peering and potentially submarine links connect regions; this is not a measured physical route.",
  ),
  stage(
    "Cloud ingress",
    "FACILITY",
    3,
    "The request reaches the edge of the service’s infrastructure.",
    "Ingress proxies terminate or forward connections into an application network.",
  ),
  stage(
    "Load balancing",
    "FACILITY",
    3,
    "Traffic is spread across available servers.",
    "Load balancers route requests using health, capacity and policy; GPU scheduling is a separate concern.",
  ),
  stage(
    "Request handling",
    "SERVICE",
    3,
    "The service checks whether and how it can accept the request.",
    "Authentication, rate limits, input validation and authorization may run here. AI Atlas performs none of these remotely.",
  ),
  stage(
    "Application backend",
    "SERVICE",
    3,
    "The application coordinates the work needed for your answer.",
    "An orchestration layer applies application policy and constructs a model request.",
  ),
  stage(
    "Context assembly",
    "SERVICE",
    6,
    "Your message joins any instructions and conversation history.",
    "The context may include system instructions, conversation turns or retrieved documents, subject to a context-window budget.",
  ),
  stage(
    "Model routing",
    "SERVICE",
    4,
    "The application selects an appropriate model service.",
    "Routing can depend on model availability, capabilities, latency objectives and capacity.",
  ),
  stage(
    "Tokenization",
    "MODEL",
    6,
    "Text is divided into smaller pieces the model can process.",
    "Production tokenizers map byte or subword sequences to vocabulary IDs. The word/punctuation split below is illustrative.",
  ),
  stage(
    "Inference scheduling",
    "COMPUTE",
    4,
    "The request waits for a turn alongside other requests.",
    "A scheduler forms batches and manages admission, memory budgets and decode work.",
  ),
  stage(
    "GPU allocation",
    "COMPUTE",
    4,
    "Accelerators and their memory hold the model and its work.",
    "A model can be sharded across accelerators. Allocation is representative; actual serving configurations vary.",
  ),
  stage(
    "Prompt prefill",
    "COMPUTE",
    6,
    "The model reads the supplied context before writing new text.",
    "Prefill processes the supplied context through the transformer blocks. With KV caching enabled, it stores per-layer keys and values for decoding.",
  ),
  stage(
    "Transformer blocks",
    "COMPUTE",
    6,
    "Attention and neural layers mix information from the context.",
    "Attention, feed-forward networks, residual pathways and normalization transform hidden representations.",
  ),
  stage(
    "Next-token scores",
    "MATH",
    7,
    "The model assigns scores to possible next pieces of text.",
    "The output projection produces vocabulary logits; softmax converts scaled logits into a probability distribution.",
  ),
  stage(
    "Token selection",
    "MATH",
    7,
    "A decoding rule chooses the next token.",
    "A sampler or greedy rule chooses a token. Temperature and filtering alter selection; this demo does not run a model.",
  ),
  stage(
    "Autoregressive loop",
    "COMPUTE",
    6,
    "Each new token becomes context for the next one.",
    "Autoregressive decoding repeatedly applies transformer blocks, scores and token selection, reusing KV states when caching is enabled, until a stop condition or budget is reached.",
  ),
  stage(
    "Response streaming",
    "NETWORK",
    1,
    "Small pieces travel back while generation continues.",
    "The server may stream events over an existing connection rather than waiting for the entire completion.",
  ),
  stage(
    "Answer displayed",
    "CLIENT",
    1,
    "Your device assembles the response into readable text.",
    "The client decodes streamed events and renders text. Ordinary inference does not update model weights.",
  ),
];
export interface JourneyState {
  index: number;
  playing: boolean;
  speed: number;
}
export const initialJourney: JourneyState = {
  index: 0,
  playing: false,
  speed: 1,
};
export type JourneyAction =
  | { type: "play" | "pause" | "restart" | "previous" | "next" | "tick" }
  | { type: "seek"; index: number }
  | { type: "speed"; speed: number };
export function journeyReducer(
  state: JourneyState,
  action: JourneyAction,
): JourneyState {
  switch (action.type) {
    case "play":
      return {
        ...state,
        index: state.index === stages.length - 1 ? 0 : state.index,
        playing: true,
      };
    case "pause":
      return { ...state, playing: false };
    case "restart":
      return { ...initialJourney, speed: state.speed };
    case "speed":
      return [0.5, 1, 2].includes(action.speed)
        ? { ...state, speed: action.speed }
        : state;
    case "seek":
      return {
        ...state,
        index: Number.isFinite(action.index)
          ? Math.max(0, Math.min(stages.length - 1, Math.round(action.index)))
          : state.index,
        playing: false,
      };
    case "previous":
      return { ...state, index: Math.max(0, state.index - 1), playing: false };
    case "tick":
      if (!state.playing) return state;
    case "next": {
      const index = Math.min(stages.length - 1, state.index + 1);
      return {
        ...state,
        index,
        playing: action.type === "tick" && index < stages.length - 1,
      };
    }
  }
}
export function illustrativeTokens(text: string): string[] {
  return text.match(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu) ?? [];
}
export const educationalResponses = {
  gpu: "GPUs execute many numerical operations in parallel. Modern AI accelerators combine matrix-processing hardware and high-bandwidth memory to help process repeated neural-network calculations.",
  resources:
    "AI needs electricity for computation and supporting systems. Cooling removes heat; water use depends on the cooling design, electricity supply, location and season. There is no universal water amount per prompt.",
  transformer:
    "A transformer-based language model converts text into tokens, processes their representations through transformer layers, and selects the next token autoregressively. Attention combines contextual information; ordinary inference leaves trained weights unchanged.",
  default:
    "Your prompt becomes a request, travels across networks, and reaches a model service. Accelerators process context and generate tokens. The response streams back to your device. This is a local educational example, not an answer generated by an AI model.",
};
export function educationalResponse(prompt: string): string {
  if (/gpu|parallel|chip/i.test(prompt)) return educationalResponses.gpu;
  if (/water|energy|power|cool/i.test(prompt))
    return educationalResponses.resources;
  if (/token|transformer|attention|model/i.test(prompt))
    return educationalResponses.transformer;
  return educationalResponses.default;
}
