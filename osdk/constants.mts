export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vmm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vmm-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vmmdecisioncores" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVmm" as const;
export const ONTOLOGY_DISPLAY_NAME = "VMM Decision Cores" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kotoba decision cores that govern foreign-guest virtual machine monitor behavior, covering boot, exit dispatch, devicetree, and TEE posture management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vmm-decision-cores-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DecisionCore": "coreId",
  "GuestPosture": "postureId",
  "ExitHandler": "handlerId",
  "DeviceTreeSpec": "fdtSpecId",
  "BootSequence": "bootSeqId",
  "OracleArtifact": "artifactId"
} as const;
export const ACTION_BINDINGS = {
  "verify-kir-freshness": {
    "objectType": "OracleArtifact",
    "primaryKey": "artifactId"
  },
  "declare-guest-posture": {
    "objectType": "GuestPosture",
    "primaryKey": "postureId"
  },
  "register-exit-handler": {
    "objectType": "ExitHandler",
    "primaryKey": "handlerId"
  },
  "generate-fdt-spec": {
    "objectType": "DeviceTreeSpec",
    "primaryKey": "fdtSpecId"
  },
  "update-boot-sequence": {
    "objectType": "BootSequence",
    "primaryKey": "bootSeqId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
