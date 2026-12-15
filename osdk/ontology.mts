import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-vmm under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDecisionCore = defineObject({
  apiName: "DecisionCore",
  displayName: "Decision Core",
  pluralDisplayName: "Decision Cores",
  description: "A Kotoba source module that encodes a specific VMM decision domain (boot, exit, fdt, tee) and compiles to a KIR artifact.",
  primaryKeyPropertyApiName: "coreId",
  titlePropertyApiName: "coreId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coreId: str(),
    sourcePath: str(),
    kirArtifactPath: str(),
    lastCompiledAt: ts(),
    isFresh: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuestPosture = defineObject({
  apiName: "GuestPosture",
  displayName: "Guest Posture",
  pluralDisplayName: "Guest Postures",
  description: "A declared security and execution posture for a foreign guest, including TEE attestation requirements and boot constraints.",
  primaryKeyPropertyApiName: "postureId",
  titlePropertyApiName: "postureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postureId: str(),
    teeMode: str(),
    bootProtocol: str(),
    isAttestationRequired: bool(),
    declaredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExitHandler = defineObject({
  apiName: "ExitHandler",
  displayName: "Exit Handler",
  pluralDisplayName: "Exit Handlers",
  description: "A decision rule governing how a specific MMIO or hypercall exit from a guest is dispatched and handled by the monitor.",
  primaryKeyPropertyApiName: "handlerId",
  titlePropertyApiName: "handlerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handlerId: str(),
    exitType: str(),
    dispatchPriority: int(),
    isBlocking: bool(),
    lastModifiedAt: ts(),
    postureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceTreeSpec = defineObject({
  apiName: "DeviceTreeSpec",
  displayName: "Device Tree Specification",
  pluralDisplayName: "Device Tree Specifications",
  description: "A specification for the flattened device tree (FDT) passed to a foreign guest at boot time.",
  primaryKeyPropertyApiName: "fdtSpecId",
  titlePropertyApiName: "fdtSpecId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fdtSpecId: str(),
    compatibleStrings: str(),
    interruptControllerType: str(),
    cpuCount: int(),
    generatedAt: ts(),
    bootSeqId: str(),
    postureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBootSequence = defineObject({
  apiName: "BootSequence",
  displayName: "Boot Sequence",
  pluralDisplayName: "Boot Sequences",
  description: "An ordered sequence of boot decisions for bringing up a foreign guest on AArch64, including PSCI and HVC coordination.",
  primaryKeyPropertyApiName: "bootSeqId",
  titlePropertyApiName: "bootSeqId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bootSeqId: str(),
    psciMethod: str(),
    entryPointOffset: int(),
    isWarmBoot: bool(),
    lastUpdatedAt: ts(),
    postureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOracleArtifact = defineObject({
  apiName: "OracleArtifact",
  displayName: "Oracle Artifact",
  pluralDisplayName: "Oracle Artifacts",
  description: "A precompiled KIR EDN artifact shipped in resources/vmm/oracle, verified for freshness against its Kotoba source.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    sourceCoreId: str(),
    checksum: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    coreId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCoreProducesArtifact = defineLink({
  apiName: "coreProducesArtifact",
  one: {
    object: objDecisionCore,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOracleArtifact,
    metadata: {
      apiName: "sourceCore",
      displayName: "sourceCore",
      pluralDisplayName: "sourceCore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "coreId",
});

export const linkPostureGovernsBoot = defineLink({
  apiName: "postureGovernsBoot",
  one: {
    object: objGuestPosture,
    metadata: {
      apiName: "governedBootSequences",
      displayName: "governedBootSequences",
      pluralDisplayName: "governedBootSequences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBootSequence,
    metadata: {
      apiName: "governingPosture",
      displayName: "governingPosture",
      pluralDisplayName: "governingPosture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postureId",
});

export const linkBootSeqUsesFdt = defineLink({
  apiName: "bootSeqUsesFdt",
  one: {
    object: objBootSequence,
    metadata: {
      apiName: "referencedFdtSpecs",
      displayName: "referencedFdtSpecs",
      pluralDisplayName: "referencedFdtSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceTreeSpec,
    metadata: {
      apiName: "referencingBootSequences",
      displayName: "referencingBootSequences",
      pluralDisplayName: "referencingBootSequences",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bootSeqId",
});

export const linkExitHandlerBoundToPosture = defineLink({
  apiName: "exitHandlerBoundToPosture",
  one: {
    object: objGuestPosture,
    metadata: {
      apiName: "boundExitHandlers",
      displayName: "boundExitHandlers",
      pluralDisplayName: "boundExitHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExitHandler,
    metadata: {
      apiName: "boundPosture",
      displayName: "boundPosture",
      pluralDisplayName: "boundPosture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postureId",
});

export const linkFdtSpecConstrainedByPosture = defineLink({
  apiName: "fdtSpecConstrainedByPosture",
  one: {
    object: objGuestPosture,
    metadata: {
      apiName: "constrainedFdtSpecs",
      displayName: "constrainedFdtSpecs",
      pluralDisplayName: "constrainedFdtSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceTreeSpec,
    metadata: {
      apiName: "constrainingPosture",
      displayName: "constrainingPosture",
      pluralDisplayName: "constrainingPosture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postureId",
});

export const actionVerifyKirFreshness = defineCreateObjectAction({
  objectType: objOracleArtifact,
  apiName: "verify-kir-freshness",
  displayName: "Verify KIR Freshness",
  description: "Recompute the checksum of the shipped KIR artifact and compare against the stored checksum to confirm it matches the current Kotoba source.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    sourceCoreId: reqStr(),
    checksum: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeclareGuestPosture = defineCreateObjectAction({
  objectType: objGuestPosture,
  apiName: "declare-guest-posture",
  displayName: "Declare Guest Posture",
  description: "Create or update a guest posture declaration specifying TEE mode, boot protocol, and attestation requirements.",
  status: "active",
  parameterConfiguration: {
    postureId: reqStr(),
    teeMode: reqStr(),
    bootProtocol: reqStr(),
    isAttestationRequired: reqBool(),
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
  description: "Register a new exit dispatch rule for a specific VM exit type with defined priority and blocking behavior.",
  status: "active",
  parameterConfiguration: {
    handlerId: reqStr(),
    exitType: reqStr(),
    dispatchPriority: reqInt(),
    isBlocking: reqBool(),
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
  displayName: "Generate FDT Specification",
  description: "Generate or regenerate a flattened device tree specification based on guest posture and boot sequence constraints.",
  status: "active",
  parameterConfiguration: {
    fdtSpecId: reqStr(),
    compatibleStrings: reqStr(),
    interruptControllerType: reqStr(),
    cpuCount: reqInt(),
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
  description: "Modify the PSCI method, entry point offset, or warm/cold boot flag for an existing boot sequence.",
  status: "active",
  parameterConfiguration: {
    bootSeqId: reqStr(),
    psciMethod: reqStr(),
    entryPointOffset: reqInt(),
    isWarmBoot: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
