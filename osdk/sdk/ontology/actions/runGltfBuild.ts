import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runGltfBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessorCount: {
      displayName: 'AccessorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    buildVersion: {
      displayName: 'BuildVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileSizeBytes: {
      displayName: 'FileSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute the pipeline step that converts raw MeshPart data into GLTF accessors and nodes.
   */
  export interface Params {
    readonly accessorCount: ActionParam.PrimitiveType<'integer'>;

    readonly buildVersion: ActionParam.PrimitiveType<'string'>;

    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the pipeline step that converts raw MeshPart data into GLTF accessors and nodes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runGltfBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runGltfBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the pipeline step that converts raw MeshPart data into GLTF accessors and nodes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} accessorCount
 * @param {ActionParam.PrimitiveType<"string">} buildVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [fileSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runGltfBuild extends ActionDefinition<runGltfBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runGltfBuild';
    description: 'Execute the pipeline step that converts raw MeshPart data into GLTF accessors and nodes.';
    displayName: 'Run GLTF Build';
    modifiedEntities: {
      GltfBuildArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: runGltfBuild.ParamsDefinition;
    rid: 'ri.action.run-gltf-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-gltf-build';

    signatures: runGltfBuild.Signatures;
  };
  apiName: 'runGltfBuild';
  type: 'action';
  unsanitizedApiName: 'run-gltf-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const runGltfBuild: runGltfBuild = {
  apiName: 'runGltfBuild',
  type: 'action',
  unsanitizedApiName: 'run-gltf-build',
  osdkMetadata: $osdkMetadata,
};
