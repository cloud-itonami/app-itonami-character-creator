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

export const objCharacterDoc = defineObject({
  apiName: "CharacterDoc",
  displayName: "Character Document",
  pluralDisplayName: "Character Documents",
  description: "EDN-native character definition record that drives the full VRM generation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    bodyType: str(),
    heightMeters: dbl(),
    isFemale: bool(),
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

export const objAccessoryDefinition = defineObject({
  apiName: "AccessoryDefinition",
  displayName: "Accessory Definition",
  pluralDisplayName: "Accessory Definitions",
  description: "EDN record describing a wearable accessory (hair, clothing, prop) attachable to a character.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accessoryName: str(),
    slotIndex: int(),
    isEquipped: bool(),
    meshVertexCount: int(),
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

export const objExpressionBridge = defineObject({
  apiName: "ExpressionBridge",
  displayName: "Expression Bridge",
  pluralDisplayName: "Expression Bridges",
  description: "EDN record mapping facial expression blendshapes to VRM morph targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    expressionName: str(),
    blendShapeWeight: dbl(),
    isActive: bool(),
    morphTargetCount: int(),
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

export const objGltfBuildArtifact = defineObject({
  apiName: "GltfBuildArtifact",
  displayName: "glTF Build Artifact",
  pluralDisplayName: "glTF Build Artifacts",
  description: "Intermediate glTF build output produced by the character-creator gltf-build stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildVersion: str(),
    nodeCount: int(),
    accessorCount: int(),
    isGpuAccelerated: bool(),
    builtAt: ts(),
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

export const objVrmExportRecord = defineObject({
  apiName: "VrmExportRecord",
  displayName: "VRM Export Record",
  pluralDisplayName: "VRM Export Records",
  description: "Final .vrm GLB export record containing the assembled VRM document bytes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exportFilename: str(),
    fileSizeBytes: int(),
    vrmVersion: str(),
    exportedAt: ts(),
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

export const objThumbnailPreview = defineObject({
  apiName: "ThumbnailPreview",
  displayName: "Thumbnail Preview",
  pluralDisplayName: "Thumbnail Previews",
  description: "2D rendered preview image generated from the character document for quick visual inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    renderMode: str(),
    widthPx: int(),
    heightPx: int(),
    renderedAt: ts(),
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

export const linkHasAccessory = defineLink({
  apiName: "hasAccessory",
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

export const linkHasExpressionBridge = defineLink({
  apiName: "hasExpressionBridge",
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

export const linkProducesBuildArtifact = defineLink({
  apiName: "producesBuildArtifact",
  one: {
    object: objCharacterDoc,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGltfBuildArtifact,
    metadata: {
      apiName: "characterDoc",
      displayName: "characterDoc",
      pluralDisplayName: "characterDoc",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGeneratesExport = defineLink({
  apiName: "generatesExport",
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
      apiName: "buildArtifact",
      displayName: "buildArtifact",
      pluralDisplayName: "buildArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRendersThumbnail = defineLink({
  apiName: "rendersThumbnail",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "characterCreatorVrmToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "characterCreatorVrmGovernedRecords",
      displayName: "characterCreatorVrmGovernedRecords",
      pluralDisplayName: "characterCreatorVrmGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharacterDoc,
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
  apiName: "characterCreatorVrmToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "characterCreatorVrmDomainItems",
      displayName: "characterCreatorVrmDomainItems",
      pluralDisplayName: "characterCreatorVrmDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharacterDoc,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateCharacterDoc = defineCreateObjectAction({
  objectType: objCharacterDoc,
  apiName: "create-character-doc",
  displayName: "Create Character Document",
  description: "Initializes a new EDN CharacterDoc record with validated body parameters and computes the initial validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    bodyType: reqStr(),
    heightMeters: reqDbl(),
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
  description: "Links an AccessoryDefinition to a CharacterDoc at the specified slot index and marks it as equipped.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accessoryName: reqStr(),
    slotIndex: reqInt(),
    isEquipped: reqBool(),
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
  description: "Sets the isActive flag to true on an ExpressionBridge and applies the blendshape weight to the character's morph targets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    expressionName: reqStr(),
    blendShapeWeight: reqDbl(),
    isActive: reqBool(),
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
  displayName: "Run glTF Build",
  description: "Triggers the character-creator gltf-build pipeline stage, converting raw MeshPart data into glTF accessors and nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildVersion: reqStr(),
    nodeCount: reqInt(),
    accessorCount: reqInt(),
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
  description: "Executes the vrm.export/export-glb stage to produce final .vrm GLB bytes from the assembled VRM document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exportFilename: reqStr(),
    fileSizeBytes: reqInt(),
    vrmVersion: reqStr(),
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
  description: "Generates a 2D preview image of the character at the specified render mode and resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    renderMode: reqStr(),
    widthPx: reqInt(),
    heightPx: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
