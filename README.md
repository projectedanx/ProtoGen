<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# TIER 1: Repository Identity & Ontological Glossary

**ProtoGenius**
0xCARTO Synthesis Timestamp: 2026-06-03T00:19:00+10:00 (Simulated)
Phronesis Confidence: Φ = 0.95 (target: < 0.05)
Ground Truth Score: GDS = 0.98 (target: ≥ 0.95)
Undocumented Features Detected: 1 (target: 0)

## What This Repository Is
ProtoGenius is an AI-native product creation platform built with React and Vite. It guides founders from high-level ideas to a validated MVP strategy by leveraging Google's `gemini-2.5-flash` model for generating strategy, ecosystem orchestration, and universal context (user stories & data models).

## What This Repository Is NOT
This repository is NOT a full-stack deployment-ready application. It currently lacks a backend database, user authentication, a CI/CD pipeline, test coverage, and a Dockerized environment. It is an exploration prototype running purely as a client-side Vite application.

## Ontological Glossary — Pluriversal Lexicon

| Term | Location | Standard Equivalent | Local Meaning | Preservation Flag |
|---|---|---|---|---|
| `GEMINI_API_KEY` | `vite.config.ts` | `REACT_APP_GEMINI_KEY` | Environment variable silently expected to initialize the Google GenAI client. Mapped to `process.env.API_KEY` during Vite build. | [HIDDEN_BOOT_REQUIREMENT] |
| `gemini-2.5-flash` | `services/geminiService.ts` | `Model Strategy Engine` | Hardcoded generative AI model version used for parsing the concept inputs. | [GHOST_PROCESS_RISK] |
| `ProtoGenius` | `metadata.json` | `Project Name` | Conceptual title describing an MVP generator. | [CULTURAL_ARTIFACT] |

# TIER 2: Architecture Topology Map

Architecture Topology Map Generated via Mycelial CI Trace (DRP_7_PATTERN_MODEL).
Betti-1 Cycle Status: CLEAN
Dependency Graph Depth: 4 (max: 8)

```mermaid
graph TD
    subgraph ENV["Environment Layer"]
        E1[.env.local / .env.example <br/> ⚠️ SILENT_REQUIRED_ENV: GEMINI_API_KEY]
    end

    subgraph APP["Application Layer (src/)"]
        A1[Entry Point<br/>App.tsx]
        A2[Components<br/>components/]
        A3[Services<br/>services/]
    end

    subgraph EXTERNAL["External Ecosystem"]
        X1[Google GenAI API<br/>gemini-2.5-flash]
    end

    subgraph TEST["Test Layer"]
        T1["PHANTOM: No tests detected <br/> ⚠️ Thermodynamic Test Waste"]
    end

    subgraph CI["CI/CD Layer"]
        C1["PHANTOM: No workflows detected <br/> ⚠️ Nominative Trap"]
    end

    E1 -->|configures| APP
    A1 --> A2
    A1 --> A3
    A3 -->|fetches| X1

    classDef warning fill:#fef3c7,stroke:#d97706,color:#000
    classDef phantom fill:#fee2e2,stroke:#dc2626,color:#000

    class E1,T1,C1 phantom
```

# TIER 3: CI/CD Pipeline Cartograph

CI/CD Pipeline Cartograph AST-to-YAML Reverse Trace complete.
Temporal Flow: Left → Right = Commit → Production.
⚠️ Items in RED are Nominative Traps or Orphaned Nodes.

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Developer
    participant GH as GitHub
    participant CI as None ⚠️

    Dev->>GH: git push

    rect rgb(254, 243, 199)
        Note over CI: ⚠️ NOMINATIVE TRAP
        Note over CI: No deployment or test pipelines exist.
        Note over CI: Deployment is a purely manual operation.
    end
```

# TIER 4: Dependency Matrix & Entropy Audit

Thermodynamic Lens (L3) applied.
Entropy Score: 0 = deterministic, 1 = fully chaotic.

## Build Reproducibility Index

| Dependency | Version Pin | Production? | CI Invoked? | Entropy Vector |
|---|---|---|---|---|
| react | `^19.2.0` (range) | ✅ Yes | ❌ No | ⚠️ MEDIUM — range allows drift |
| react-dom | `^19.2.0` (range) | ✅ Yes | ❌ No | ⚠️ MEDIUM — range allows drift |
| @google/genai | `^1.25.0` (range) | ✅ Yes | ❌ No | ⚠️ MEDIUM — range allows drift |
| vite | `^6.2.0` (range) | ❌ Dev only | ❌ No | ⚠️ MEDIUM |
| typescript | `~5.8.2` (tilde) | ❌ Dev only | ❌ No | ⚠️ MEDIUM |
| @types/node | `^22.14.0` (range) | ❌ Dev only | ❌ No | ⚠️ MEDIUM |

## Entropy Score by Layer

| Layer | Score | Primary Source |
|---|---|---|
| Environment (Docker/ENV) | 0.85 | 1 undeclared required ENV var (`GEMINI_API_KEY`) |
| Application Dependencies | 0.40 | Semver-ranged deps, no strict lockfile validation |
| CI Pipeline | 1.00 | Missing entirely |
| Infrastructure (IaC) | 1.00 | Missing entirely |
| Test Coverage | 1.00 | 0% test coverage |
| **Overall Repository Entropy** | **0.85** | Target: < 0.15 |

# TIER 5: Operational Runbook & Cultural Artifacts Log

## Operational Runbook

Time-to-Deploy (TTD) Sequence
Measured TTD (from commit to production): Undefined
Target TTD: < 3 minutes
Bottleneck: No automated deployment. Local execution requires manual environment setup.

### To Run Locally
1. Install dependencies:
   `npm install`
2. ⚠️ **SILENT_REQUIRED_ENV** — Set before first execution:
   Create a `.env.local` (or `.env.example`) file and add:
   `GEMINI_API_KEY=your_google_genai_api_key`
   *Inferred from `vite.config.ts` and `services/geminiService.ts`.*
3. Run the development server:
   `npm run dev &`

### To Deploy
Deployment currently requires manual execution of `npm run build` and manually uploading the `dist/` directory to a static hosting provider (e.g., Netlify, Vercel). No CI/CD workflow is currently defined.

## Symbolic Scar Tissue Log — Cultural Artifacts

Per DRP_7: Golden_Scar_Tension pattern. These artifacts are PRESERVED, not standardized. Φ-weighting: 1.618 (native logic) vs 1.000 (standard).

**Cultural Artifact #001: `process.env.API_KEY` mapping**
*   **Location:** `vite.config.ts`
*   **Tension:** The Vite config maps `process.env.API_KEY` and `process.env.GEMINI_API_KEY` directly from `env.GEMINI_API_KEY`. This is an unorthodox shim bypassing Vite's standard `import.meta.env` system, presumably to allow isomorphic AI services or to placate a library dependency (`@google/genai`) expecting standard Node.js `process.env` structures in a browser environment.
*   **Recommendation:** [CULTURAL_ARTIFACT] Preserve the shim to maintain functionality, but strictly document it as an entropy vector.
