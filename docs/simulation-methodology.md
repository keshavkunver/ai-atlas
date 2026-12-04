# Simulation methodology

## Resource simulator

All presets are invented scenarios for learning, not estimates of any provider or a universal per-request footprint. Inputs use explicit units and boundaries.

Let U = active users, R = requests/user/day, D = selected operating days, E = assumed Wh/request, P = PUE, W = direct cooling consumption in L/IT-kWh, G = electricity water consumption in L/facility-kWh, and C = grid intensity in g CO₂e/facility-kWh.

| Output                                       | Formula                                   |
| -------------------------------------------- | ----------------------------------------- |
| Requests during period                       | U × R × D                                 |
| IT energy with IT-bounded factor             | requests × E / 1,000 kWh                  |
| Facility energy with IT-bounded factor       | IT kWh × P                                |
| Facility energy with facility-bounded factor | requests × E / 1,000 kWh                  |
| IT energy with facility-bounded factor       | facility kWh / P                          |
| Average electrical load                      | facility kWh / (24 × D) kW                |
| Direct cooling consumption                   | IT kWh × W liters                         |
| Electricity-related water consumption        | facility kWh × G liters                   |
| Electricity-related emissions                           | facility kWh × C / 1,000 kg CO₂e          |
| Token volume                                 | requests × (input tokens + output tokens) |

PUE must be at least one. Demand/intensity inputs must be nonnegative, finite and within UI limits. Period is positive. Arithmetic overflow is rejected. A change in token count changes reported token volume; it does not secretly change the independent energy/request assumption. Facility overhead is applied once.

The user-selected sensitivity percentage scales the energy assumption; it is not a confidence interval, probability distribution or sourced error bound. Direct water uses an assumed cooling **consumption** factor, not an automatically interchangeable published WUE; electricity-related water is a separate upstream term. Dry cooling can reduce direct water, but a preset does not capture every cooling/energy trade-off. Renewable sourcing, marginal grid response and climate/seasonality require additional evidence. Embodied chip, construction and manufacturing impacts are excluded.

## Model laboratory

- The tokenizer splits Unicode words, numbers and punctuation. It does not implement any production vocabulary or publish invented token IDs.
- Matrix multiplication is the actual row/column sum of products. Decimal entries are supported; nonrectangular or incompatible shapes and nonfinite results are rejected.
- Attention computes softmax(QKᵀ/√d)V. The toy example masks future positions before normalization; users can select a query row and adjust a query component. Inputs are hand-chosen educational vectors.
- Softmax subtracts the maximum logit before exponentiation for stability. Temperature must be positive. Top-k retains the highest candidates; top-p then retains the smallest prefix reaching the cumulative threshold after top-k normalization. Remaining probabilities renormalize to one.
- A 32-bit seeded pseudorandom draw makes the toy sample sequence replayable. It is not a security random generator or a production prediction.
- Cosine similarity compares normalized toy vectors and has no learned semantic claim.
- Weight memory is parameters × bits/8. It excludes activations, metadata, quantization scales, framework allocations and KV cache. Lower bit depth alone does not establish quality.
- KV storage is 2 × layers × context tokens × KV heads × head dimension × bytes/element, for one illustrative sequence. It illustrates key/value reuse and memory growth, not a universal model configuration.

## Prompt journey and cluster scheduling

The 21 stages are one representative server-side text-generation sequence. Responses are selected from locally authored explanations; arbitrary text does not invoke an LLM. Timing, token counts and other metrics are illustrative. There is no private-provider trace, real network path or measured request energy.

The cluster experiment rotates requests across eight independent replicas or assigns a request to every shard of a single model. It demonstrates topology differences and does not model throughput, contention, admission control, batching or actual hardware utilization.
