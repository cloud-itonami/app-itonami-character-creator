import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateExpressionBridge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blendShapeWeight: {
      displayName: 'BlendShapeWeight';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    expressionName: {
      displayName: 'ExpressionName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    morphTargetCount: {
      displayName: 'MorphTargetCount';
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
   * Sets the isActive flag to true on an ExpressionBridge and applies the blendshape weight to the character's morph targets.
   */
  export interface Params {
    readonly blendShapeWeight: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expressionName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly morphTargetCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the isActive flag to true on an ExpressionBridge and applies the blendshape weight to the character's morph targets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateExpressionBridge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateExpressionBridge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the isActive flag to true on an ExpressionBridge and applies the blendshape weight to the character's morph targets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} blendShapeWeight
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} expressionName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"integer">} [morphTargetCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateExpressionBridge extends ActionDefinition<activateExpressionBridge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateExpressionBridge';
    description: "Sets the isActive flag to true on an ExpressionBridge and applies the blendshape weight to the character's morph targets.";
    displayName: 'Activate Expression Bridge';
    modifiedEntities: {
      ExpressionBridge: {
        created: true;
        modified: false;
      };
    };
    parameters: activateExpressionBridge.ParamsDefinition;
    rid: 'ri.action.activate-expression-bridge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-expression-bridge';

    signatures: activateExpressionBridge.Signatures;
  };
  apiName: 'activateExpressionBridge';
  type: 'action';
  unsanitizedApiName: 'activate-expression-bridge';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateExpressionBridge: activateExpressionBridge = {
  apiName: 'activateExpressionBridge',
  type: 'action',
  unsanitizedApiName: 'activate-expression-bridge',
  osdkMetadata: $osdkMetadata,
};
