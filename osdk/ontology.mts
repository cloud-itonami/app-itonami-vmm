import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGuestPosture = defineObject({
  apiName: "GuestPosture",
  displayName: "Guest Posture",
  pluralDisplayName: "Guest Postures",
  description: "A declared security posture for a foreign guest OS running under the VMM, encoding TDX/SEV-SNP/ARM-CCA trust boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guestName: str(),
    teeType: str(),
    postureLevel: str(),
    vcpuCount: int(),
    memoryMiB: dbl(),
    lastPostureUpdate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBootSequence = defineObject({
  apiName: "BootSequence",
  displayName: "Boot Sequence",
  pluralDisplayName: "Boot Sequences",
  description: "An ordered specification of how a guest kernel image, devicetree, and initrd are loaded and handed off to the VMM.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceOrder: int(),
    stageName: str(),
    arm64BootCoreRef: str(),
    isMandatory: bool(),
    timeoutMs: int(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceTreeSpec = defineObject({
  apiName: "DeviceTreeSpec",
  displayName: "Device Tree Specification",
  pluralDisplayName: "Device Tree Specifications",
  description: "A flattened device tree (FDT) specification describing MMIO regions, virtio-mmio devices, and interrupt routing for a guest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compatibleString: str(),
    mmioBaseAddress: str(),
    interruptCount: int(),
    fdtCoreRef: str(),
    isHotpluggable: bool(),
    lastGenerated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExitHandler = defineObject({
  apiName: "ExitHandler",
  displayName: "Exit Handler",
  pluralDisplayName: "Exit Handlers",
  description: "A registered handler for a specific MMIO or HVC exit reason, defining how the VMM services a guest trap.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exitReason: str(),
    handlerFunction: str(),
    exitCoreRef: str(),
    isBlocking: bool(),
    avgLatencyUs: dbl(),
    lastRegistered: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOracleArtifact = defineObject({
  apiName: "OracleArtifact",
  displayName: "Oracle Artifact",
  pluralDisplayName: "Oracle Artifacts",
  description: "A precompiled KIR (Kotoba Intermediate Representation) artifact shipped in resources/vmm/oracle, verified for freshness against its Kotoba source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    sourceKotobaPath: str(),
    kirEdnPath: str(),
    sha256Digest: str(),
    isFresh: bool(),
    lastVerified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecisionCore = defineObject({
  apiName: "DecisionCore",
  displayName: "Decision Core",
  pluralDisplayName: "Decision Cores",
  description: "A Kotoba S-form decision specification that governs a VMM behavior — the answer the monitor asks for when a guest triggers a condition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coreName: str(),
    decisionDomain: str(),
    invariantCount: int(),
    isAdmitted: bool(),
    lastAdmitted: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGuestPostureHasBootSequence = defineLink({
  apiName: "guestPostureHasBootSequence",
  one: {
    object: objGuestPosture,
    metadata: {
      apiName: "bootSequences",
      displayName: "bootSequences",
      pluralDisplayName: "bootSequences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBootSequence,
    metadata: {
      apiName: "guestPosture",
      displayName: "guestPosture",
      pluralDisplayName: "guestPosture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBootSequenceUsesDeviceTreeSpec = defineLink({
  apiName: "bootSequenceUsesDeviceTreeSpec",
  one: {
    object: objBootSequence,
    metadata: {
      apiName: "deviceTreeSpecs",
      displayName: "deviceTreeSpecs",
      pluralDisplayName: "deviceTreeSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceTreeSpec,
    metadata: {
      apiName: "bootSequence",
      displayName: "bootSequence",
      pluralDisplayName: "bootSequence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGuestPostureHasExitHandlers = defineLink({
  apiName: "guestPostureHasExitHandlers",
  one: {
    object: objGuestPosture,
    metadata: {
      apiName: "exitHandlers",
      displayName: "exitHandlers",
      pluralDisplayName: "exitHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExitHandler,
    metadata: {
      apiName: "guestPosture",
      displayName: "guestPosture",
      pluralDisplayName: "guestPosture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionCoreBacksOracleArtifact = defineLink({
  apiName: "decisionCoreBacksOracleArtifact",
  one: {
    object: objDecisionCore,
    metadata: {
      apiName: "oracleArtifacts",
      displayName: "oracleArtifacts",
      pluralDisplayName: "oracleArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOracleArtifact,
    metadata: {
      apiName: "decisionCore",
      displayName: "decisionCore",
      pluralDisplayName: "decisionCore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceTreeSpecUsesOracleArtifact = defineLink({
  apiName: "deviceTreeSpecUsesOracleArtifact",
  one: {
    object: objDeviceTreeSpec,
    metadata: {
      apiName: "oracleArtifacts",
      displayName: "oracleArtifacts",
      pluralDisplayName: "oracleArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOracleArtifact,
    metadata: {
      apiName: "deviceTreeSpec",
      displayName: "deviceTreeSpec",
      pluralDisplayName: "deviceTreeSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "vmmDecisionCoresToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "vmmDecisionCoresGovernedRecords",
      displayName: "vmmDecisionCoresGovernedRecords",
      pluralDisplayName: "vmmDecisionCoresGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuestPosture,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "vmmDecisionCoresToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "vmmDecisionCoresDomainItems",
      displayName: "vmmDecisionCoresDomainItems",
      pluralDisplayName: "vmmDecisionCoresDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuestPosture,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeclareGuestPosture = defineCreateObjectAction({
  objectType: objGuestPosture,
  apiName: "declare-guest-posture",
  displayName: "Declare Guest Posture",
  description: "Create or update a guest posture record with TEE type, security level, and resource allocations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guestName: reqStr(),
    teeType: reqStr(),
    postureLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateBootSequence = defineCreateObjectAction({
  objectType: objBootSequence,
  apiName: "update-boot-sequence",
  displayName: "Update Boot Sequence",
  description: "Modify the ordering, timeout, or mandatory flag of a boot stage in the guest boot pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequenceOrder: reqInt(),
    stageName: reqStr(),
    arm64BootCoreRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterExitHandler = defineCreateObjectAction({
  objectType: objExitHandler,
  apiName: "register-exit-handler",
  displayName: "Register Exit Handler",
  description: "Register a new MMIO or HVC exit handler for a guest posture, binding it to an exit core KIR.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exitReason: reqStr(),
    handlerFunction: reqStr(),
    exitCoreRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateFdtSpec = defineCreateObjectAction({
  objectType: objDeviceTreeSpec,
  apiName: "generate-fdt-spec",
  displayName: "Generate FDT Spec",
  description: "Generate or regenerate a flattened device tree specification from the FDT core decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compatibleString: reqStr(),
    mmioBaseAddress: reqStr(),
    interruptCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyKirFreshness = defineCreateObjectAction({
  objectType: objOracleArtifact,
  apiName: "verify-kir-freshness",
  displayName: "Verify KIR Freshness",
  description: "Recompute the SHA-256 digest of a compiled KIR artifact and compare against its source to confirm freshness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    sourceKotobaPath: reqStr(),
    kirEdnPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdmitDecisionCore = defineCreateObjectAction({
  objectType: objDecisionCore,
  apiName: "admit-decision-core",
  displayName: "Admit Decision Core",
  description: "Run VALIDATE_AND_EXECUTE admission on a decision core, computing the validation digest and marking it admitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coreName: reqStr(),
    decisionDomain: reqStr(),
    invariantCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
