# AI Atlas — An Interactive Explorer of the Artificial Intelligence Ecosystem

## 1. Your role and objective

Act as a principal software engineer, AI systems engineer, data visualization specialist, systems architect, educational content designer, and world-class UI/UX designer.

Build a complete, functional, visually exceptional web application called **AI Atlas**.

**Tagline: Explore the invisible infrastructure powering artificial intelligence.**

This is an open-source software engineering portfolio project designed to demonstrate technical curiosity, engineering competency, and a deep understanding of artificial intelligence, distributed systems, physical infrastructure, and computational processes.

It is not a commercial SaaS product.

The intended audience includes:

- AI engineers
- Software engineers
- Engineering managers
- Technical recruiters
- Startup founders
- Students
- Curious nontechnical individuals
- People interested in the environmental and economic implications of AI

The application should allow someone with minimal technical knowledge to understand how AI works, while providing sufficient technical depth to engage experienced engineers.

Build the actual application, not merely a proposal, wireframe, or implementation plan.

## 2. Product vision

Imagine combining:

- Google Earth
- An interactive science museum
- A distributed systems architecture explorer
- A sophisticated infrastructure monitoring interface
- An interactive computer science textbook

The result should be an interconnected, explorable representation of the entire AI ecosystem.

A user should be able to start with a global view of the planet, explore AI infrastructure in a particular region, enter a representative data center, inspect its GPU clusters, examine a GPU, explore how an LLM processes a prompt, and eventually understand the mathematical operations responsible for generating an individual token.

The application should also show how AI infrastructure depends on electricity, water, cooling systems, internet connectivity, semiconductor manufacturing, and consumer demand.

The primary experience should be exploration rather than reading.

### Core design principle: semantic zooming

Traditional zooming simply magnifies an existing image.

Semantic zooming reveals new information, representations, components, and relationships as the user moves between levels of abstraction.

Implement semantic zooming as a central architectural and UX concept.

The experience should feel like progressively uncovering the layers of a complex system.

## 3. Technology stack

Use the following technologies where appropriate:

- Next.js with App Router
- React
- TypeScript with strict typing
- Tailwind CSS
- shadcn/ui
- Lucide icons
- MapLibre GL JS for geographical maps
- deck.gl for geographical overlays if useful
- Three.js and React Three Fiber for interactive 3D visualizations
- React Flow for interactive system architecture diagrams
- Recharts for analytical charts
- Framer Motion or Motion for animations
- Zustand for shared application state
- Zod for data validation where appropriate
- Vitest for unit testing
- Playwright for end-to-end testing
- Structured local JSON or TypeScript datasets

Use stable, mutually compatible package versions.

You may substitute technologies if doing so materially improves reliability, maintainability, or performance.

Do not introduce unnecessary dependencies.

The initial application must work without:

- Paid APIs
- API keys
- Authentication
- A database
- External LLM access
- Subscription services
- Complex backend infrastructure

Use client-side calculations and locally bundled datasets wherever practical.

Ensure the application can be deployed publicly through Vercel or an equivalent hosting platform.

If an existing repository is present, inspect its contents before making changes. Preserve relevant existing functionality.

Otherwise, initialize the project from scratch.

## 4. Visual identity and design direction

The application should have a premium, cinematic, scientific aesthetic.

Visual inspiration:

- Google Earth
- NASA Eyes
- Linear
- Scientific visualization software
- Modern mission control interfaces
- High-end infrastructure monitoring dashboards
- Interactive engineering exhibits

Design language:

- Near-black and deep navy backgrounds
- Subtle geographical contours
- Fine grid lines
- Crisp typography
- Restrained glow effects
- Smooth camera movements
- Floating contextual information panels
- Purposeful animations
- Consistent iconography
- Clear information hierarchy
- Generous but intentional spacing

Use a consistent visual language for different types of flows:

- Electric blue: information and network traffic
- Amber: electricity and power
- Cyan: water and cooling
- Orange or red: heat
- Purple: AI computation
- Green: renewable energy
- Neutral gray: physical infrastructure

Do not rely exclusively on color to communicate meaning. Include labels, patterns, or icons where necessary.

Avoid:

- Generic SaaS dashboard templates
- Excessive rounded cards
- Excessive gradients
- Oversized marketing headlines
- Unnecessary decorative elements
- Emoji-based interfaces
- Distracting animations
- Walls of text
- Placeholder content
- Unnecessary landing pages

The visualization canvas should occupy most of the screen.

The application should immediately communicate that it is an interactive exploration tool, not a conventional analytics dashboard.

Desktop is the primary experience, but tablet and mobile layouts must remain usable.

## 5. Application shell

Create a persistent application shell containing:

### Top navigation

- AI Atlas branding
- Global search
- Exploration mode selector
- Beginner/Technical mode toggle
- About the Project
- GitHub link, configurable without inventing a repository URL

### Left navigation

- World Explorer
- Follow a Prompt
- Inside the Model
- Resources & Impact
- Training vs. Inference
- AI Supply Chain
- Glossary

### Main visualization canvas

The primary area should render the current geographical, physical, computational, or mathematical visualization.

### Contextual information panel

A collapsible right-hand panel should display information about the selected object or concept.

Include:

- Name
- Description
- Relevant metrics
- Why it matters
- Related concepts
- Technical details
- Data sources
- Confidence and methodology
- Available deeper exploration levels

### Exploration controls

Include:

- Zoom in and out
- Reset view
- Pan
- Fullscreen
- Breadcrumb navigation
- Back navigation
- Layer visibility controls
- Legend
- Animation controls where appropriate

Maintain consistent navigation and application state across different visualization modes.

Support deep linking to individual exploration levels or concepts where practical.

## 6. First-time user experience

Do not begin with a marketing landing page.

Immediately open the interactive World Explorer.

Provide a short, dismissible onboarding overlay introducing:

- How to explore the map
- How to inspect infrastructure
- How to zoom into deeper levels
- How to follow an AI prompt
- How to switch between beginner and technical explanations

Include a prominent entry point for the flagship guided experience:

**Follow an AI prompt from your device to the model and back.**

The user should be able to understand the purpose of the application within 15 seconds.

## 7. World Explorer

Create an interactive global map or globe representing the physical infrastructure supporting artificial intelligence.

Prefer a high-quality interactive globe if it can be implemented reliably. Otherwise, prioritize a polished and fully functional 2D geographical map.

### Map layers

Include independently toggleable layers for:

- Data centers
- Cloud computing regions
- AI infrastructure clusters
- Submarine fiber-optic cables
- Network connectivity
- Electricity generation
- Renewable energy
- Water availability and water stress
- AI adoption and demand, where reliable data exists
- Semiconductor manufacturing
- AI research and development hubs
- Consumer population centers

Do not enable layers that have no meaningful data. Omit unavailable layers rather than displaying nonfunctional controls.

### Infrastructure companies

Represent relevant infrastructure associated with companies such as:

- Microsoft Azure
- Amazon Web Services
- Google Cloud
- Oracle
- Meta
- CoreWeave
- NVIDIA
- AMD
- TSMC
- ASML
- Samsung
- SK Hynix
- Micron

Distinguish between:

- Company headquarters
- Cloud regions
- Physical data centers
- Semiconductor fabrication facilities
- Research centers
- Network infrastructure

These are not interchangeable.

### Geographical interaction

Implement:

- Smooth zooming
- Panning
- Marker clustering
- Location search
- Infrastructure filtering
- Company filtering
- Hover states
- Clickable markers
- Contextual information panels
- Related infrastructure connections
- Clear legends

When a user selects an infrastructure location, display available information:

- Name
- Operator
- Location
- Infrastructure type
- Operational status
- Known capacity
- Electricity requirements
- Cooling technology
- Water requirements
- Network connectivity
- Relevant sources
- Data classification

Only display specific numerical values when supported by reliable data.

Do not invent exact facility coordinates, operational capacities, proprietary configurations, or resource consumption figures.

If a location represents a general cloud region rather than a verified physical facility, clearly identify it as such.

Provide a way to enter a representative educational data center from relevant locations.

Make it clear that the representative facility is not necessarily the actual architecture of the selected operator.

## 8. Semantic zoom: seven levels of exploration

Implement the following interconnected exploration hierarchy.

### Level 1 — Planetary AI ecosystem

Show:

- Global infrastructure
- Data center concentration
- Cloud regions
- Semiconductor supply chains
- Global network connectivity
- Energy infrastructure
- Consumer demand
- Geographical dependencies

Explain why AI infrastructure is geographically distributed.

### Level 2 — Regional infrastructure

Allow users to explore a representative region and understand how AI infrastructure interacts with:

- Electrical grids
- Power generation facilities
- Water sources
- Fiber-optic networks
- Cloud regions
- Nearby population centers
- Renewable energy sources
- Local environmental constraints

Explain why data centers are built in particular locations.

Show the relationships between electricity availability, cooling requirements, land, connectivity, and consumer demand.

### Level 3 — Inside a data center

Create a visually impressive interactive isometric or 3D representation of a representative AI data center.

Include clickable components:

- Electrical substations
- Transformers
- Backup generators
- UPS systems
- Power distribution units
- Server racks
- GPU clusters
- Network switches
- Fiber-optic connections
- Cooling towers
- Chillers
- Heat exchangers
- Liquid cooling systems
- Water supply
- Water discharge
- Heat rejection systems

Animate the movement of:

- Electricity
- Information
- Water
- Coolant
- Heat

Allow users to independently toggle each flow.

Clicking a component should reveal:

- What it does
- Why it exists
- How it interacts with other components
- Its contribution to infrastructure requirements
- Relevant engineering trade-offs

Where feasible, implement camera movement and clickable hotspots.

Provide a polished SVG or isometric fallback if 3D rendering is unavailable.

Clearly label the facility as a representative educational architecture.

### Level 4 — Server and GPU cluster

Allow users to enter a server rack and inspect an AI computing cluster.

Visualize:

- Server chassis
- CPUs
- GPUs
- RAM
- High-bandwidth memory
- Storage
- Network interface cards
- High-speed interconnects
- Cluster networking

Explain:

- Distributed computing
- Parallel processing
- Inference scheduling
- Request batching
- Model sharding
- Tensor parallelism
- Pipeline parallelism
- Data parallelism
- Memory bandwidth
- Hardware utilization

Show how multiple GPUs can cooperate to process an AI workload.

Include a simplified animation of requests being assigned to available computing resources.

Distinguish between training workloads and inference workloads.

### Level 5 — GPU architecture

Create an interactive conceptual visualization of an AI accelerator.

Include:

- Compute cores
- Tensor cores or equivalent matrix acceleration units
- High-bandwidth memory
- Cache
- Memory controllers
- Interconnects
- Matrix operations
- Parallel execution

Explain:

- Why GPUs are effective for AI
- Why memory bandwidth matters
- Why different numerical precision formats exist
- FP32, FP16, BF16, FP8, and lower-precision formats
- Quantization
- Compute-bound versus memory-bound operations

Use small visual demonstrations of parallel computation.

Do not imply that the conceptual visualization reproduces the proprietary physical layout of a specific GPU.

### Level 6 — Inside a large language model

Create an interactive transformer architecture explorer.

Visualize:

- Input text
- Tokenization
- Token IDs
- Embeddings
- Positional information
- Transformer blocks
- Self-attention
- Query, key, and value representations
- Attention heads
- Feed-forward networks
- Residual connections
- Normalization
- Output logits
- Probability distributions
- Next-token selection
- Autoregressive generation
- KV caching

Allow users to inspect each stage independently.

Use animations to demonstrate how information moves through the model.

Explain the difference between:

- Model parameters
- Input tokens
- Context windows
- Embeddings
- Activations
- Attention
- Output tokens

Show that an LLM does not simply search a database for an answer.

Explain that model architectures vary and that the visualization represents a simplified decoder-only transformer where applicable.

### Level 7 — Mathematical operations

Allow users to explore the underlying mathematical operations.

Create interactive demonstrations of:

- Vectors
- Matrices
- Dot products
- Matrix multiplication
- Attention scores
- Scaled dot-product attention
- Softmax
- Neural network weights
- Activation functions
- Numerical precision
- Quantization

Allow users to modify small input values and observe mathematically calculated outputs.

Use real calculations rather than prerecorded animations wherever possible.

Provide explanations for both beginners and technical users.

Connect each mathematical demonstration back to its role in an AI model.

### Semantic navigation requirements

Users must be able to:

- Move deeper into a selected component
- Return to the previous level
- Navigate through breadcrumbs
- Jump directly to a relevant level
- Inspect related concepts
- Preserve their exploration context

The seven levels should feel connected rather than like seven unrelated pages.

Geographical zooming and semantic transitions should be visually and conceptually distinct.

## 9. Flagship experience: Follow a Prompt

Create a guided interactive experience called **Follow a Prompt**.

This should be the most compelling feature of the application.

Allow users to enter a sample prompt or choose a predefined example.

Example:

"Why is the sky blue?"

Animate the conceptual journey of the request from a consumer device through the internet, into AI infrastructure, through a model, and back to the consumer device.

### Request journey

Include the following stages where applicable:

1. User enters a prompt on a consumer device.
2. Application prepares the request.
3. Request is transmitted over an encrypted connection.
4. Internet service provider and network routing.
5. Fiber-optic or other network infrastructure.
6. Cloud ingress.
7. Load balancing.
8. Authentication and request handling.
9. AI application backend.
10. Context assembly.
11. Model selection and routing.
12. Tokenization.
13. Inference scheduling.
14. GPU cluster allocation.
15. Model prefill.
16. Transformer computation.
17. Next-token probability calculation.
18. Token selection.
19. Iterative autoregressive decoding.
20. Response streaming.
21. Response displayed on the consumer device.

The precise order and components may vary by implementation. Clearly identify the journey as representative rather than universal.

### Visualization requirements

Use animated information packets, directional flows, highlighted components, and contextual transitions.

Allow users to inspect individual stages without losing their place.

Where relevant, provide a transition into the corresponding semantic exploration level.

For example:

- Selecting the data center opens the physical infrastructure visualization.
- Selecting the GPU cluster opens the server architecture.
- Selecting attention opens the transformer visualization.
- Selecting matrix multiplication opens the mathematical demonstration.

### Playback controls

Include:

- Play
- Pause
- Restart
- Previous step
- Next step
- Playback speed
- Progress timeline
- Current stage
- Step explanation

Support reduced-motion accessibility preferences.

### Workload scenarios

Include several representative scenarios:

- Short text question
- Long document analysis
- Code generation
- Retrieval-augmented generation
- AI agent using external tools
- Image generation
- On-device AI

Show how the architecture and resource requirements differ.

Do not force every workload into the same text-generation pipeline.

Image generation should use an appropriate representative generation architecture.

On-device AI should demonstrate local computation rather than implying that every request travels to a remote data center.

For the initial release, prioritize a fully implemented text-generation journey. Implement additional scenarios only if they can be made meaningfully distinct and functional.

### Simulation metrics

Display illustrative metrics such as:

- Input tokens
- Output tokens
- Time to first token
- Generation speed
- Network latency
- Processing latency
- Estimated energy consumption

Clearly label assumptions and simulated values.

Do not imply that the application is tracing an actual request through OpenAI, Anthropic, Google, or another provider's private infrastructure.

## 10. Inside the Model: interactive AI laboratory

Create a collection of educational experiments.

These should be functional interactive demonstrations rather than static explanatory cards.

### Tokenization explorer

Allow users to enter text and see how it is divided into tokens.

Use a real supported tokenizer where practical.

If using illustrative tokenization, clearly identify it as such.

Display:

- Token boundaries
- Token IDs when available
- Token count
- Character count
- Context window usage

Explain why tokenization differs across models and languages.

### Embedding explorer

Show how words or tokens can be represented numerically.

Use a small sourced dataset or clearly labeled illustrative embeddings.

Allow users to explore semantic similarity and vector distance.

Do not present invented embedding coordinates as the output of a production model.

### Attention explorer

Create an interactive attention heatmap.

Allow users to select tokens and inspect their relationships.

Use mathematically calculated toy examples where feasible.

Explain queries, keys, values, attention scores, scaling, and normalization.

### Matrix multiplication playground

Allow users to modify small matrices and inspect the resulting multiplication.

Highlight the operations being performed.

Connect the demonstration to neural network computation.

### Next-token prediction

Display a toy vocabulary and probability distribution.

Allow users to modify:

- Temperature
- Top-k
- Top-p

Recalculate the resulting sampling distribution.

Explain the difference between greedy decoding and probabilistic sampling.

Use deterministic examples or seeded randomness for reproducibility.

Do not present toy probabilities as real production model predictions.

### Context window visualization

Allow users to adjust:

- System instructions
- Conversation history
- Retrieved context
- User input
- Output token allocation

Visualize how these components consume the available context window.

Explain that context management varies across applications and model providers.

### KV cache visualization

Demonstrate how cached key and value representations can reduce redundant computation during autoregressive generation.

Explain the memory trade-offs.

### Quantization comparison

Provide an interactive comparison of numerical precision, approximate model weight memory, and representational trade-offs.

Use transparent formulas and clearly distinguish weight memory from total inference memory.

## 11. Resources & Impact

Create an interactive resource consumption and environmental impact simulator.

The purpose is to help users understand the relationship between AI usage and physical infrastructure.

### Adjustable inputs

Include:

- Daily active users
- Requests per user per day
- Average input tokens
- Average output tokens
- Workload category
- Assumed IT energy consumption per request
- Optional energy per token assumptions
- Power usage effectiveness (PUE)
- Water usage effectiveness (WUE)
- Electricity carbon intensity
- Electricity-related water consumption intensity
- Cooling technology
- Geographic region
- Operating period

Allow users to choose preset scenarios or configure their own assumptions.

Example scenarios:

- Personal AI usage
- Small startup
- Enterprise deployment
- Large consumer AI platform
- Global-scale hypothetical deployment

### Calculated outputs

Calculate:

- Daily requests
- Annual requests
- Daily input and output token volume
- Estimated IT electricity consumption
- Estimated total facility electricity consumption
- Average electrical load
- Direct operational water consumption
- Indirect electricity-related water consumption
- Operational carbon emissions

Where defensible assumptions exist, also calculate:

- Approximate computing capacity requirements
- Approximate electricity cost
- Estimated infrastructure requirements

### Calculation methodology

Use transparent formulas and consistent units.

For example:

Daily requests = daily active users × requests per user

IT electricity in kWh = daily requests × IT energy per request in Wh ÷ 1,000

Facility electricity = IT electricity × PUE

Average electrical load in kW = daily facility electricity in kWh ÷ 24

Direct operational water consumption = IT electricity × WUE, when WUE is defined in liters per IT kWh

Indirect electricity-related water consumption = facility electricity × applicable electricity water consumption intensity

Operational carbon emissions = facility electricity × applicable electricity carbon intensity

Ensure the formulas match the definitions of the selected input factors.

Do not multiply by PUE when the supplied energy factor already includes facility overhead.

Do not combine water withdrawal and water consumption as if they were the same measurement.

### Environmental distinctions

Explain:

- Water withdrawal versus water consumption
- Direct cooling water versus indirect electricity-related water consumption
- Recirculating cooling systems
- Air cooling versus liquid cooling
- Evaporative cooling
- Renewable energy
- Operational versus embodied emissions
- Training versus inference
- Average versus marginal resource consumption
- Geographic and seasonal variability

Do not imply that every AI request consumes a fixed amount of water or electricity.

### Visualization

Include:

- Interactive charts
- Scenario comparisons
- Daily and annual views
- Energy and water flow diagrams
- Sensitivity analysis
- Clearly labeled uncertainty ranges
- Familiar comparisons using sourced or explicitly illustrative conversion factors

Allow users to inspect the formulas behind every calculated result.

Changing an input should immediately update the relevant visualizations.

Historical charts should only be included when credible historical data is available.

Future projections must be identified as scenarios, not guaranteed forecasts.

## 12. Training versus inference

Create a side-by-side interactive comparison of how AI models are trained and how they are used.

### Training pipeline

Visualize:

- Data collection
- Data preparation
- Tokenization
- Distributed training
- Forward pass
- Loss calculation
- Backpropagation
- Gradient calculation
- Weight updates
- Checkpoints
- Evaluation
- Post-training
- Model deployment

### Inference pipeline

Visualize:

- User request
- Tokenization
- Prefill
- Model computation
- Decoding
- Response streaming

### Comparison dimensions

Explain differences in:

- Purpose
- Compute requirements
- Memory requirements
- Infrastructure
- Latency
- Energy consumption
- Water consumption
- Cost structure
- Frequency
- Hardware utilization
- Model parameter updates

Make clear that training modifies model parameters, while ordinary inference generally does not.

Avoid implying that an LLM automatically retrains itself whenever someone sends a prompt.

Include an interactive animation or step-by-step comparison.

## 13. AI supply chain

Create an interconnected supply-chain visualization showing the physical and economic dependencies behind artificial intelligence.

Include:

- Raw materials
- Semiconductor design
- Lithography equipment
- Semiconductor fabrication
- Advanced packaging
- High-bandwidth memory manufacturing
- Server manufacturing
- Network equipment
- Data center construction
- Electricity generation
- Cooling infrastructure
- Cloud computing providers
- AI model developers
- Application developers
- Consumer devices
- End users

Represent relevant companies and industries where supported by public information.

Show relationships between different supply-chain components.

Explain the difference between:

- Chip designers
- Semiconductor foundries
- Equipment manufacturers
- Memory manufacturers
- Cloud infrastructure providers
- Model developers
- Application developers

Connect relevant supply-chain entities back to the geographical explorer.

Avoid implying that every AI provider relies on an identical supply chain.

## 14. AI evaluation and quality engineering

Design the application architecture to support a future AI Evaluation Lab.

This feature is relevant to the portfolio owner's professional interests in software quality engineering and applied AI.

The eventual lab should demonstrate:

- Factual accuracy
- Groundedness
- Hallucinations
- Instruction following
- Output consistency
- Safety
- Retrieval quality
- Latency
- Token consumption
- Inference cost
- Quality versus resource consumption trade-offs

If time and implementation quality permit, include a small educational evaluation demonstration using deterministic examples.

For example:

- Present a question and reference answer.
- Present two candidate model responses.
- Evaluate exact match, keyword coverage, or another transparent deterministic metric.
- Explain the limitations of the evaluation method.
- Allow users to inspect why a response received its score.

Do not fabricate actual model benchmark scores.

Do not require external model APIs.

A comprehensive AI Evaluation Lab is a secondary roadmap feature, not a requirement that should compromise the core infrastructure exploration experience.

## 15. Educational content and explanation modes

Support two explanation modes throughout the application.

### Beginner mode

Use:

- Plain language
- Short explanations
- Helpful analogies
- Intuitive diagrams
- Familiar examples
- Minimal unexplained terminology

A person without a computer science background should be able to understand the major concepts.

### Technical mode

Include:

- Engineering terminology
- Architecture details
- Mathematical formulas
- System design considerations
- Performance implications
- Hardware constraints
- Implementation trade-offs
- Relevant technical references

Allow users to switch between modes without losing their current location.

### Glossary

Create a searchable glossary covering important terms such as:

- AI
- Machine learning
- Deep learning
- LLM
- Transformer
- Token
- Embedding
- Attention
- Inference
- Training
- GPU
- Tensor core
- HBM
- Quantization
- KV cache
- Context window
- RAG
- AI agent
- Data center
- PUE
- WUE
- Fiber optics
- Load balancing
- Distributed computing
- Parallelism
- Semiconductor fabrication

Provide contextual definitions and links to relevant visualizations.

Do not make the glossary a disconnected collection of definitions.

## 16. Data integrity and sourcing

Educational credibility is a non-negotiable requirement.

Prioritize factual accuracy over impressive-looking statistics.

Use reputable public sources where accessible.

Potential sources include:

- International Energy Agency
- Lawrence Berkeley National Laboratory
- U.S. Department of Energy
- U.S. Energy Information Administration
- World Resources Institute Aqueduct
- OpenStreetMap
- Natural Earth
- Public cloud infrastructure documentation
- Company sustainability reports
- Semiconductor manufacturer documentation
- Peer-reviewed research
- Publicly licensed submarine cable datasets
- Original transformer research
- Official model and framework documentation

Only use datasets and assets with appropriate licensing.

Include required attribution.

If internet access or external research is unavailable during implementation, use clearly labeled illustrative datasets and document the limitation.

Never invent:

- Citations
- Source URLs
- Publication dates
- Data center capacities
- Proprietary infrastructure details
- Exact facility coordinates
- Real-time utilization
- Company-specific water consumption
- Model benchmark scores
- Provider-specific request routing

### Data classification

Every relevant dataset and metric should support a visible classification:

- Verified public data
- Published estimate
- Illustrative example
- User-configured simulation
- Unknown

### Source metadata

Design strongly typed source metadata supporting:

- Source name
- Source URL
- Publication date
- Last verified date
- Geographic scope
- Measurement unit
- Data classification
- Methodology
- Confidence or limitations
- Licensing information where applicable

Make sources accessible directly from contextual panels.

Do not use the term "live" unless the data is actually being retrieved and updated.

Do not represent an illustrative map connection as an actual physical network route.

## 17. Software architecture

Build the application as a maintainable, modular codebase.

Suggested organizational structure:

- app/
- components/
  - layout/
  - map/
  - visualization/
  - simulation/
  - education/
  - charts/
  - ui/
- features/
  - world-explorer/
  - semantic-zoom/
  - data-center/
  - hardware/
  - transformer/
  - prompt-journey/
  - resource-simulator/
  - training/
  - supply-chain/
- data/
- lib/
- stores/
- types/
- tests/
- public/
- docs/

Adapt the structure where appropriate.

### Connected ecosystem graph

Represent the AI ecosystem using a strongly typed graph of entities and relationships.

Potential entity types:

- Geographic region
- Cloud region
- Data center
- Power source
- Water source
- Network connection
- Server
- GPU cluster
- Accelerator
- Memory component
- AI model
- Transformer component
- Mathematical operation
- Consumer device
- Company
- Supply-chain component
- Educational concept

Potential relationship types:

- Located in
- Contains
- Powered by
- Cooled by
- Connected to
- Manufactured by
- Operated by
- Depends on
- Processes
- Transmits to
- Computes
- Represents
- Related to

Include entity identifiers, source metadata, and exploration relationships.

Use this graph to support:

- Semantic zoom
- Contextual navigation
- Related concepts
- Search
- Supply-chain relationships
- Infrastructure dependencies
- Guided prompt journeys

A graph database is not necessary for the initial release. Typed in-memory structures are sufficient.

### Engineering principles

- Separation of concerns
- Reusable visualization components
- Strong typing
- Pure calculation functions
- Deterministic simulations where practical
- Centralized design tokens
- Explicit data provenance
- Testable business logic
- Minimal unnecessary complexity
- Clear module boundaries

Keep educational content separate from rendering logic where practical.

Make the application straightforward to extend with new datasets, hardware, models, and visualization levels.

## 18. Performance and accessibility

Implement:

- Lazy-loaded visualization modules
- Dynamic imports for browser-only libraries
- Appropriate WebGL handling
- Efficient animation loops
- Map marker clustering
- Loading states
- Error boundaries
- Responsive layouts
- Keyboard navigation
- Accessible controls
- Sufficient color contrast
- Reduced-motion support
- Screen-reader descriptions for important visualizations
- Graceful fallback behavior

Avoid rendering every expensive visualization simultaneously.

Ensure animations stop or reduce activity when they are not visible.

Provide fallback representations when:

- WebGL is unavailable
- Map tiles fail to load
- External data is unavailable
- A 3D scene cannot initialize

The application should remain explorable even if external network resources are unavailable.

Use bundled geographical data or an appropriate local fallback map where feasible.

Do not allow a single visualization failure to crash the entire application.

## 19. Portfolio presentation

This project should demonstrate meaningful software engineering and AI systems knowledge.

Create an About the Project section explaining:

- Why AI Atlas exists
- The educational problem it addresses
- Its architecture
- Semantic zooming
- The connected ecosystem data model
- Simulation methodology
- Data integrity principles
- Engineering trade-offs
- Known limitations
- Future development opportunities

Do not invent personal biographical information about the portfolio owner.

Keep author information configurable.

Create a professional GitHub README containing:

- Project overview
- Screenshots of the actual application
- Feature descriptions
- Technology stack
- Architecture diagram using Mermaid
- Semantic zoom architecture
- Data model explanation
- Local setup instructions
- Testing instructions
- Deployment instructions
- Data sources
- Calculation methodology
- Engineering decisions
- Known limitations
- Development roadmap

Create additional technical documentation where useful:

- docs/architecture.md
- docs/data-sources.md
- docs/simulation-methodology.md
- docs/engineering-decisions.md

Include a concise explanation of why major architectural decisions were made.

Document trade-offs rather than pretending every decision is optimal.

Make the codebase understandable enough that its owner can study the implementation and confidently explain it during technical interviews.

## 20. Implementation priorities

Prioritize depth, coherence, and reliability over feature quantity.

### P0 — Core portfolio experience

These features must be fully functional:

1. Premium application shell and visual design system.
2. Interactive World Explorer.
3. Connected semantic zoom navigation.
4. Representative data center visualization.
5. GPU cluster and hardware exploration.
6. Follow a Prompt guided experience.
7. Interactive transformer visualization.
8. Functional mathematical demonstrations.
9. Resource consumption simulator.
10. Beginner and technical explanation modes.
11. Source classifications and methodology.
12. Responsive layouts.
13. Automated tests and professional documentation.

### P1 — Secondary features

Implement after the core experience is stable:

- Training versus inference comparison
- AI supply-chain explorer
- Additional workload scenarios
- Advanced model demonstrations
- Scenario comparison
- Expanded geographical datasets
- Searchable glossary and contextual links

### P2 — Future roadmap

Document these as future features if not implemented:

- Comprehensive AI Evaluation Lab
- Real model API integrations
- Live infrastructure data ingestion
- Historical infrastructure trends
- Advanced environmental modeling
- Additional hardware architectures
- Provider-specific comparisons
- Real inference observability integrations

Do not sacrifice the core experience to implement secondary features superficially.

If full 3D visualization is impractical, use polished interactive SVG, isometric illustrations, or architecture diagrams.

A reliable, beautifully designed interactive 2D visualization is preferable to a broken 3D implementation.

Do not expose unfinished features as active navigation items.

## 21. Testing and verification

Before declaring completion:

### Code quality

- Install dependencies.
- Run TypeScript checks.
- Run linting.
- Resolve build errors.
- Run the production build.
- Resolve runtime errors.

### Unit testing

Write meaningful tests for:

- Resource consumption calculations
- Unit conversions
- PUE handling
- WUE handling
- Carbon calculations
- Prevention of double-counting
- Matrix multiplication
- Softmax
- Attention calculations
- Token sampling logic
- Simulation state transitions
- Graph relationships
- Semantic navigation

Test edge cases and invalid inputs.

### End-to-end testing

Use Playwright or equivalent browser automation where available.

Verify:

- Application loads successfully.
- World Explorer renders.
- Map controls work.
- Infrastructure markers can be inspected.
- Semantic navigation works.
- Breadcrumbs work.
- Prompt simulation can play, pause, restart, and advance.
- Interactive mathematical demonstrations calculate correctly.
- Resource simulator updates when inputs change.
- Explanation mode switching works.
- Navigation does not lead to empty pages.
- Desktop and mobile layouts remain usable.

### Visual verification

Launch the application and inspect rendered screenshots.

Review at representative viewport sizes:

- 1440 × 900 desktop
- 1280 × 800 laptop
- 768 × 1024 tablet
- 390 × 844 mobile

Inspect:

- Layout
- Typography
- Contrast
- Alignment
- Information density
- Visualization sizing
- Overflow
- Animation behavior
- Loading states
- Error states

Fix visual defects before completion.

Do not assume that a successful compilation means the application is visually or functionally correct.

### Final acceptance criteria

The application should:

- Run locally without paid API keys.
- Build successfully for production.
- Be deployable publicly.
- Contain no dead buttons.
- Contain no empty navigation pages.
- Contain no fabricated factual statistics.
- Clearly distinguish real data from simulation.
- Provide a coherent exploration experience.
- Include meaningful automated tests.
- Include professional documentation.
- Have no known critical runtime errors.

## 22. Autonomous execution instructions

Work autonomously and make reasonable implementation decisions.

Do not repeatedly ask for approval regarding routine engineering choices.

Begin by:

1. Inspecting the repository and available environment.
2. Establishing a concise implementation plan.
3. Identifying potential dependency and rendering risks.
4. Defining the application architecture.
5. Immediately beginning implementation.

Maintain an internal implementation checklist.

Continue through:

- Project initialization
- Dependency installation
- Architecture implementation
- UI development
- Visualization development
- Educational content creation
- Data integration
- Simulation development
- Testing
- Debugging
- Visual inspection
- Performance improvements
- Documentation
- Production build verification

Do not stop after scaffolding.

Do not stop after generating a plan.

Do not claim a feature is complete unless it has been implemented and verified.

If an implementation approach fails, diagnose the problem and select a simpler reliable alternative.

If external resources are unavailable, use appropriately labeled local alternatives.

If context or execution limits prevent completing every feature, prioritize the P0 experience and leave the application in a working state. Document unfinished work clearly.

Do not add unnecessary commercial functionality such as authentication, payments, subscriptions, marketing funnels, or user management.

Do not deploy to external services or publish the repository without explicit authorization.

## 23. Final deliverables

Deliver:

1. A complete, locally runnable AI Atlas application.
2. A polished interactive geographical explorer.
3. Connected semantic zoom visualizations.
4. An animated end-to-end AI prompt journey.
5. Interactive AI and mathematical demonstrations.
6. A transparent resource consumption simulator.
7. Automated tests.
8. Professional GitHub README.
9. Architecture and methodology documentation.
10. Deployment instructions.
11. A concise implementation summary.

In the final implementation summary, include:

- What was built
- What was verified
- How to run the application
- Important architectural decisions
- Data sources used
- Known limitations
- Features deferred
- Recommended next steps

## 24. Definition of success

A curious visitor should be able to explore AI Atlas for 20–30 minutes and develop a substantially better understanding of:

- Where AI infrastructure exists
- Why AI requires physical infrastructure
- How electricity and water support AI computation
- How consumer devices communicate with AI systems
- How data centers operate
- Why GPUs are important
- How distributed AI computing works
- How large language models process information
- How transformers generate tokens
- What mathematical operations enable AI
- How training differs from inference
- How AI usage affects resource consumption
- How the global semiconductor and infrastructure supply chain supports AI

An engineering manager should be able to explore the application for five minutes and recognize meaningful technical curiosity, software engineering competency, systems thinking, data visualization capability, and an understanding of artificial intelligence.

The application should feel like a thoughtfully engineered interactive scientific exhibit, not a generic AI-generated dashboard.

Build AI Atlas now.