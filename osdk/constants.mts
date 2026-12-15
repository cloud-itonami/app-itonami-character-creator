export const REPO_FULL_NAME = "cloud-itonami/app-itonami-character-creator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-character-creator-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.charactercreatorvrm" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCharacterCreator" as const;
export const ONTOLOGY_DISPLAY_NAME = "VRM Character Creator Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the EDN-native VRM character creation pipeline covering character documents, accessory definitions, expression bridges, GLTF build artifacts, and thumbnail previews." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/character-creator-vrm-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CharacterDoc": "entityId",
  "AccessoryDefinition": "entityId",
  "ExpressionBridge": "entityId",
  "GltfBuildArtifact": "entityId",
  "ThumbnailPreview": "entityId",
  "VrmExportRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-character-doc": {
    "objectType": "CharacterDoc",
    "primaryKey": "entityId"
  },
  "attach-accessory": {
    "objectType": "AccessoryDefinition",
    "primaryKey": "entityId"
  },
  "activate-expression-bridge": {
    "objectType": "ExpressionBridge",
    "primaryKey": "entityId"
  },
  "run-gltf-build": {
    "objectType": "GltfBuildArtifact",
    "primaryKey": "entityId"
  },
  "export-vrm": {
    "objectType": "VrmExportRecord",
    "primaryKey": "entityId"
  },
  "render-thumbnail": {
    "objectType": "ThumbnailPreview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
