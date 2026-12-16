<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vmm — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vmm-v1`
- **Display Name**: VMM Decision Cores
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `vmmDecisionCoresToRepositoryAnchor` -> `gov.RepositoryAnchor`, `vmmDecisionCoresToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GuestPosture` (PK: `entityId`) — A declared security posture for a foreign guest OS running under the VMM, encoding TDX/SEV-SNP/ARM-CCA trust boundaries.
- `BootSequence` (PK: `entityId`) — An ordered specification of how a guest kernel image, devicetree, and initrd are loaded and handed off to the VMM.
- `DeviceTreeSpec` (PK: `entityId`) — A flattened device tree (FDT) specification describing MMIO regions, virtio-mmio devices, and interrupt routing for a guest.
- `ExitHandler` (PK: `entityId`) — A registered handler for a specific MMIO or HVC exit reason, defining how the VMM services a guest trap.
- `OracleArtifact` (PK: `entityId`) — A precompiled KIR (Kotoba Intermediate Representation) artifact shipped in resources/vmm/oracle, verified for freshness against its Kotoba source.
- `DecisionCore` (PK: `entityId`) — A Kotoba S-form decision specification that governs a VMM behavior — the answer the monitor asks for when a guest triggers a condition.
