# ADR 002: Symbiotic Component Boundaries of the Promethean Holographic Blockchain (`PROM`)

* **Status:** Proposed / Ready for Ratification
* **Date:** December 12, 2026
* **Applies To:** `PROM` Core Protocol (`crates/promethean-net`), On-Device Enclave Clients, `Promethea Engine` (`PE`), `TPNS` / `ACOM` Oracles, `DepthOS`, and Optimism Superchain Anchors
* **Constitutional Authority:** Governed by *Constitutional Framework — V2* (Article I §1.9 *Technological and Institutional Agnosticism*, §1.10 *Graceful Degradation*, Article V *Identity, Ledger, and Verified Reality*, and Article IX §9.1–9.2)

---

## 1. Context & Problem Statement

The Promethean Holographic Blockchain (`PROM`) functions as a unified, human-anchored settlement fabric, yet its implementation spans heterogeneous physical and computational environments: hardware security enclaves on personal mobile and desktop devices, peer-to-peer gossip and Verifiable Random Function (`VRF`) routing nodes, a logarithmic sub-4 KB Merkle Mountain Range (`MMR`) state spine, and external multi-market execution (`Promethea Engine`) and governance (`TPNS`) systems.

Without explicit architectural boundaries, coupling between hardware attestation, P2P routing, state conservation proofs, and market execution creates three systemic risks:
1. **Privacy & Surveillance Leakage:** Allowing network routing or ledger nodes to inspect raw GNSS, RF, or biometric inputs.
2. **Host-Platform Lock-In:** Importing OS-specific libraries (`IOKit`, `Cocoa`, `UIKit`, `web-sys`) into core consensus or networking crates, breaking host-blind portability across bare-metal, mobile, and `wasm32` browser auditors.
3. **Consensus Capture or Fragility:** Allowing off-chain market execution engines or domain oracles to bypass one-vote-per-locale clamping or inflate `PROM` supply.

---

## 2. Decision: Four Strictly Decoupled Symbiotic Layers

The `PROM` architecture is partitioned into **four symbiotic layers** connected exclusively through deterministic, version-prefixed binary cryptographic interfaces (`postcard` wire schemas and fixed-point integer arithmetic). Each layer may be upgraded, replaced, or audited independently without breaking the invariants of adjacent layers.

### Layer 1: On-Device Enclave & Sensor Layer
* **Execution Environment:** Hardware security coprocessor (Apple Secure Enclave, Android StrongBox KeyMint, or TPM 2.0) paired with a lightweight local host adapter.
* **Exclusive Responsibilities:**
  * Binding a non-extractable hardware private key to local biometric unlock and passive human-presence cadence (`presence_score_bp >= 6500`).
  * Delegating short-lived, ephemeral Ristretto255 `VRF` session keys for background shard draws.
  * Cross-correlating raw GNSS satellite ephemeris/Doppler signals with ambient RF surroundings (cell towers, Wi-Fi BSSIDs, BLE/IoT beacons, and opt-in peer mesh handshakes) plus physical propagation delay jitter—or positive off-grid zero-neighbor attestation with GNSS/inertial continuity.
  * Verifying local state proofs against `< 4 KB` MMR peaks and 256-byte shard Bloom filters.
* **Strict Prohibitions:**
  * Never transmits raw biometrics, GPS coordinates, BSSID/MAC lists, or persistent device hardware serials over the network.
  * Never incurs offline, sleep, or background-tab availability penalties when the user locks their device and the `LIVE` lease expires.
* **Outbound Cryptographic Interface:**
  * **`LivenessLease`:** Fixed-size signed attestation containing `(did_commitment, locale_commitment, ephemeral_vrf_pubkey, issued_tick, expiry_tick)`.

### Layer 2: P2P Gossip & VRF Routing Network (`crates/promethean-net`)
* **Execution Environment:** Pure, host-blind Rust (`no_std`-compatible core logic) running across mobile nodes, workstations, `DepthOS`, or `wasm32` light auditors.
* **Exclusive Responsibilities:**
  * Evaluating deterministic `VRF` shard assignments across kilobyte-scale micro-shards (`<= 250` keys per 256-byte Bloom filter).
  * Enforcing **Single-Locale Shard Clamping**: capping every keyed `LocaleCommitment` Spatial Cell at strictly **1 active micro-shard and 1 committee vote per tick** (awarded to the lowest valid local VRF draw).
  * Managing density-scaled cooldown timers clamped by ceiling $T_{\max}$ and executing stochastic VRF blind skips (`~20%`) to prevent pre-tick committee mapping.
  * Aggregating quorum signatures on micro-shard transitions and recording audited `LIVE` pulse counts per unique human `DID` over rolling 24-hour windows.
* **Strict Prohibitions:**
  * Cannot inspect biometric or raw location telemetry.
  * Cannot execute arbitrary smart-contract loops, price discovery, or off-chain HTTP/API calls.
* **Outbound Cryptographic Interface:**
  * **Finalized Micro-Shard State Deltas** and **24-Hour Equal-Issuance `DID` Pulse Tallies**.

### Layer 3: Global Holographic MMR Spine & Asset Fabric
* **Execution Environment:** Deterministic consensus state machine and verifiable storage layer.
* **Exclusive Responsibilities:**
  * Rolling up all finalized micro-shard deltas into an append-only Merkle Mountain Range (`MMR`) whose full history from genesis is verifiable in under `4 KB`.
  * Enforcing **Canonical Asset Envelopes** (`asset_id`, `supply_invariant`, `controller_did`, `compliance_rule_hash`, `atomic_swap_hook`) across any indexed store of value.
  * Verifying zero-knowledge conservation and rule-compliance proofs submitted by private or public **User / DAO / DAC Holographic Sub-Clusters**, ensuring unbacked minting is mathematically impossible while keeping sub-cluster balances private.
  * Settling single-hop atomic swaps across the global holographic spine and distributing flat 24-hour `PROM` rewards equally across all qualifying human `DID`s.
* **Strict Prohibitions:**
  * Never stores unencrypted private sub-cluster ledgers or counterparty identities.
  * Never hardcodes asset-specific business logic or off-chain pricing feeds into core consensus.
* **Outbound Cryptographic Interface:**
  * **Sub-4 KB MMR Peak Roots**, **Conservation Proof Verifiers**, and **Atomic Swap Settlement Hooks**.

### Layer 4: External Execution, Oracle & L2 Settlement Bridges
* **Execution Environment:** Standalone sovereign processes and external blockchains (`Promethea Engine`, `TPNS` / `ACOM`, `DepthOS`, and the Optimism Superchain).
* **Exclusive Responsibilities:**
  * **`Promethea Engine` (`PE`):** Traversing the global holographic spine alongside external traditional and on-chain markets to detect value gaps, mispricings, liquidity imbalances, and multi-asset arbitrage paths; executing `0%` manual to `100%` autonomous sub-cluster strategies at local millisecond speed; and sweeping Genesis High-Water Mark (`HWM`) surplus through a one-way fixed-point DMZ outbox into `TPNS`.
  * **`TPNS` / `ACOM` Domain Oracles:** Staking `PROM` to attest to off-chain asset reality (UCC-1 filings, deeds, audits, environmental telemetry) subject to secondary verification by the rotating human presence network.
  * **`DepthOS` (`DepthOSUB`):** Optionally orchestrating local `PE` instances, hardware enclave leases, and agentic workflows on bare metal or as a host OS overlay.
  * **Optimism Superchain (`OP Mainnet` / `Base`):** Recording periodic epoch MMR timestamp checkpoints, dormancy recovery anchors, and institutional `$PEACE` / `$YIELD` settlement rails.
* **Strict Prohibitions:**
  * Cannot bypass single-locale shard clamping or inflate `PROM` issuance.
  * Cannot mutate finalized MMR state except by submitting valid ZK sub-cluster proofs, staked oracle attestations, or signed asset-envelope transitions through Layer 3 interfaces.

---

## 3. Consequences & Verification Invariants

1. **Host-Blind CI Enforcement:** Any PR introducing OS-specific platform crates into Layer 2 or Layer 3 fails architectural review (`CONTRIBUTING.md` Invariant 1).
2. **Graceful Degradation (Constitution V2 §1.10):** If `DepthOS` is absent, `PE` and `PROM` run standalone; if `PE` is offline, `PROM` continues settling human-attested transactions and flat 24-hour issuance; if a browser client lacks a hardware enclave, it degrades cleanly into a non-voting `< 4 KB` MMR light auditor.
3. **Audit Isolation:** Security reports routed to `security@lvhllc.org` map directly to one of the four layers (`Enclave Attestation`, `VRF/Locale Routing`, `MMR/ZK Conservation`, or `External Bridges`), isolating blast radius and accelerating remediation.
