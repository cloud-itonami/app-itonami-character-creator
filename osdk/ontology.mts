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
  description: "Common governed interface for cloud-itonami/app-itonami-character-creator under ADR-2608130100 and ADR-0093.",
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

export const objCharacterDoc = defineObject({
  apiName: "CharacterDoc",
  displayName: "Character Document",
  pluralDisplayName: "Character Documents",
  description: "EDN-native character specification that drives the generation pipeline from schema to VRM output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    docName: str(),
    bodyShape: str(),
    hairColorHex: str(),
    eyeColorHex: str(),
    skinToneIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccessoryDefinition = defineObject({
  apiName: "AccessoryDefinition",
  displayName: "Accessory Definition",
  pluralDisplayName: "Accessory Definitions",
  description: "EDN record describing a wearable accessory (hair clips, glasses, etc.) attachable to a character.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accessoryName: str(),
    slotIndex: int(),
    meshPartCount: int(),
    isEquippable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExpressionBridge = defineObject({
  apiName: "ExpressionBridge",
  displayName: "Expression Bridge",
  pluralDisplayName: "Expression Bridges",
  description: "EDN mapping that translates facial expression parameters into VRM blend-shape weights.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    expressionName: str(),
    blendWeight: dbl(),
    secondaryWeight: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGltfBuildArtifact = defineObject({
  apiName: "GltfBuildArtifact",
  displayName: "GLTF Build Artifact",
  pluralDisplayName: "GLTF Build Artifacts",
  description: "Intermediate GLTF build output containing raw mesh parts converted to accessors and nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildVersion: str(),
    accessorCount: int(),
    nodeCount: int(),
    fileSizeBytes: int(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThumbnailPreview = defineObject({
  apiName: "ThumbnailPreview",
  displayName: "Thumbnail Preview",
  pluralDisplayName: "Thumbnail Previews",
  description: "2D rendered preview image generated from a character document for quick visual inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    previewName: str(),
    widthPx: int(),
    heightPx: int(),
    isDefault: bool(),
    renderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVrmExportRecord = defineObject({
  apiName: "VrmExportRecord",
  displayName: "VRM Export Record",
  pluralDisplayName: "VRM Export Records",
  description: "Record tracking a completed .vrm GLB export from the character pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exportPath: str(),
    fileSizeBytes: int(),
    exportFormat: str(),
    isVerified: bool(),
    exportedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCharacterDocHasAccessory = defineLink({
  apiName: "characterDocHasAccessory",
  one: {
    object: objCharacterDoc,
    metadata: {
      apiName: "accessoryDefinitions",
      displayName: "accessoryDefinitions",
      pluralDisplayName: "accessoryDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccessoryDefinition,
    metadata: {
      apiName: "characterDoc",
      displayName: "characterDoc",
      pluralDisplayName: "characterDoc",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharacterDocHasExpressionBridge = defineLink({
  apiName: "characterDocHasExpressionBridge",
  one: {
    object: objCharacterDoc,
    metadata: {
      apiName: "expressionBridges",
      displayName: "expressionBridges",
      pluralDisplayName: "expressionBridges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExpressionBridge,
    metadata: {
      apiName: "characterDoc",
      displayName: "characterDoc",
      pluralDisplayName: "characterDoc",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharacterDocHasThumbnailPreview = defineLink({
  apiName: "characterDocHasThumbnailPreview",
  one: {
    object: objCharacterDoc,
    metadata: {
      apiName: "thumbnailPreviews",
      displayName: "thumbnailPreviews",
      pluralDisplayName: "thumbnailPreviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThumbnailPreview,
    metadata: {
      apiName: "characterDoc",
      displayName: "characterDoc",
      pluralDisplayName: "characterDoc",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGltfBuildArtifactFeedsExport = defineLink({
  apiName: "gltfBuildArtifactFeedsExport",
  one: {
    object: objGltfBuildArtifact,
    metadata: {
      apiName: "exportRecords",
      displayName: "exportRecords",
      pluralDisplayName: "exportRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVrmExportRecord,
    metadata: {
      apiName: "gltfBuildArtifact",
      displayName: "gltfBuildArtifact",
      pluralDisplayName: "gltfBuildArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExpressionBridgeDrivesExport = defineLink({
  apiName: "expressionBridgeDrivesExport",
  one: {
    object: objExpressionBridge,
    metadata: {
      apiName: "exportRecords",
      displayName: "exportRecords",
      pluralDisplayName: "exportRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVrmExportRecord,
    metadata: {
      apiName: "expressionBridge",
      displayName: "expressionBridge",
      pluralDisplayName: "expressionBridge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateCharacterDoc = defineCreateObjectAction({
  objectType: objCharacterDoc,
  apiName: "create-character-doc",
  displayName: "Create Character Document",
  description: "Initialize a new EDN character document with default body shape and color parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    docName: reqStr(),
    bodyShape: reqStr(),
    hairColorHex: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachAccessory = defineCreateObjectAction({
  objectType: objAccessoryDefinition,
  apiName: "attach-accessory",
  displayName: "Attach Accessory",
  description: "Link an accessory definition to a character document at the specified bone slot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accessoryName: reqStr(),
    slotIndex: reqInt(),
    meshPartCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateExpressionBridge = defineCreateObjectAction({
  objectType: objExpressionBridge,
  apiName: "activate-expression-bridge",
  displayName: "Activate Expression Bridge",
  description: "Toggle an expression bridge to active state, applying its blend-shape weights.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    expressionName: reqStr(),
    blendWeight: reqDbl(),
    secondaryWeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGltfBuild = defineCreateObjectAction({
  objectType: objGltfBuildArtifact,
  apiName: "run-gltf-build",
  displayName: "Run GLTF Build",
  description: "Execute the pipeline step that converts raw MeshPart data into GLTF accessors and nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildVersion: reqStr(),
    accessorCount: reqInt(),
    nodeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExportVrm = defineCreateObjectAction({
  objectType: objVrmExportRecord,
  apiName: "export-vrm",
  displayName: "Export VRM",
  description: "Trigger the final export step producing .vrm GLB bytes from the assembled VRM document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exportPath: reqStr(),
    fileSizeBytes: reqInt(),
    exportFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderThumbnail = defineCreateObjectAction({
  objectType: objThumbnailPreview,
  apiName: "render-thumbnail",
  displayName: "Render Thumbnail",
  description: "Generate a 2D preview image from the current character document state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    previewName: reqStr(),
    widthPx: reqInt(),
    heightPx: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
