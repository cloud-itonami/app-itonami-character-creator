<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-character-creator — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-character-creator-v1`
- **Display Name**: VRM Character Creator Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `characterCreatorVrmToRepositoryAnchor` -> `gov.RepositoryAnchor`, `characterCreatorVrmToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CharacterDoc` (PK: `entityId`) — EDN-native character definition record that drives the full VRM generation pipeline.
- `AccessoryDefinition` (PK: `entityId`) — EDN record describing a wearable accessory (hair, clothing, prop) attachable to a character.
- `ExpressionBridge` (PK: `entityId`) — EDN record mapping facial expression blendshapes to VRM morph targets.
- `GltfBuildArtifact` (PK: `entityId`) — Intermediate glTF build output produced by the character-creator gltf-build stage.
- `VrmExportRecord` (PK: `entityId`) — Final .vrm GLB export record containing the assembled VRM document bytes.
- `ThumbnailPreview` (PK: `entityId`) — 2D rendered preview image generated from the character document for quick visual inspection.
