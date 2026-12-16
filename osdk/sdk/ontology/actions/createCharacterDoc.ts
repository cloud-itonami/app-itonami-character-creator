import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createCharacterDoc {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyShape: {
      displayName: 'BodyShape';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    docName: {
      displayName: 'DocName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    eyeColorHex: {
      displayName: 'EyeColorHex';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hairColorHex: {
      displayName: 'HairColorHex';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    skinToneIndex: {
      displayName: 'SkinToneIndex';
      multiplicity: false;
      nullable: true;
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
   * Initialize a new EDN character document with default body shape and color parameters.
   */
  export interface Params {
    readonly bodyShape: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly docName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly eyeColorHex?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hairColorHex: ActionParam.PrimitiveType<'string'>;

    readonly skinToneIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initialize a new EDN character document with default body shape and color parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createCharacterDoc.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createCharacterDoc.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initialize a new EDN character document with default body shape and color parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyShape
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} docName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [eyeColorHex]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hairColorHex
 * @param {ActionParam.PrimitiveType<"integer">} [skinToneIndex]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createCharacterDoc extends ActionDefinition<createCharacterDoc.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createCharacterDoc';
    description: 'Initialize a new EDN character document with default body shape and color parameters.';
    displayName: 'Create Character Document';
    modifiedEntities: {
      CharacterDoc: {
        created: true;
        modified: false;
      };
    };
    parameters: createCharacterDoc.ParamsDefinition;
    rid: 'ri.action.create-character-doc';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-character-doc';

    signatures: createCharacterDoc.Signatures;
  };
  apiName: 'createCharacterDoc';
  type: 'action';
  unsanitizedApiName: 'create-character-doc';
  osdkMetadata: typeof $osdkMetadata;
}

export const createCharacterDoc: createCharacterDoc = {
  apiName: 'createCharacterDoc',
  type: 'action',
  unsanitizedApiName: 'create-character-doc',
  osdkMetadata: $osdkMetadata,
};
