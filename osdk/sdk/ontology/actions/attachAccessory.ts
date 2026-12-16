import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attachAccessory {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessoryName: {
      displayName: 'AccessoryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEquipped: {
      displayName: 'IsEquipped';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    meshVertexCount: {
      displayName: 'MeshVertexCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    slotIndex: {
      displayName: 'SlotIndex';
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
   * Links an AccessoryDefinition to a CharacterDoc at the specified slot index and marks it as equipped.
   */
  export interface Params {
    readonly accessoryName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEquipped: ActionParam.PrimitiveType<'boolean'>;

    readonly meshVertexCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly slotIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links an AccessoryDefinition to a CharacterDoc at the specified slot index and marks it as equipped.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attachAccessory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attachAccessory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links an AccessoryDefinition to a CharacterDoc at the specified slot index and marks it as equipped.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accessoryName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEquipped
 * @param {ActionParam.PrimitiveType<"integer">} [meshVertexCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} slotIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attachAccessory extends ActionDefinition<attachAccessory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attachAccessory';
    description: 'Links an AccessoryDefinition to a CharacterDoc at the specified slot index and marks it as equipped.';
    displayName: 'Attach Accessory';
    modifiedEntities: {
      AccessoryDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: attachAccessory.ParamsDefinition;
    rid: 'ri.action.attach-accessory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attach-accessory';

    signatures: attachAccessory.Signatures;
  };
  apiName: 'attachAccessory';
  type: 'action';
  unsanitizedApiName: 'attach-accessory';
  osdkMetadata: typeof $osdkMetadata;
}

export const attachAccessory: attachAccessory = {
  apiName: 'attachAccessory',
  type: 'action',
  unsanitizedApiName: 'attach-accessory',
  osdkMetadata: $osdkMetadata,
};
