import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderThumbnail {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    heightPx: {
      displayName: 'HeightPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isDefault: {
      displayName: 'IsDefault';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    previewName: {
      displayName: 'PreviewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    renderedAt: {
      displayName: 'RenderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    widthPx: {
      displayName: 'WidthPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Generate a 2D preview image from the current character document state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightPx: ActionParam.PrimitiveType<'integer'>;

    readonly isDefault?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly previewName: ActionParam.PrimitiveType<'string'>;

    readonly renderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly widthPx: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a 2D preview image from the current character document state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderThumbnail.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderThumbnail.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a 2D preview image from the current character document state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} heightPx
 * @param {ActionParam.PrimitiveType<"boolean">} [isDefault]
 * @param {ActionParam.PrimitiveType<"string">} previewName
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} widthPx
 */
export interface renderThumbnail extends ActionDefinition<renderThumbnail.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderThumbnail';
    description: 'Generate a 2D preview image from the current character document state.';
    displayName: 'Render Thumbnail';
    modifiedEntities: {
      ThumbnailPreview: {
        created: true;
        modified: false;
      };
    };
    parameters: renderThumbnail.ParamsDefinition;
    rid: 'ri.action.render-thumbnail';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-thumbnail';

    signatures: renderThumbnail.Signatures;
  };
  apiName: 'renderThumbnail';
  type: 'action';
  unsanitizedApiName: 'render-thumbnail';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderThumbnail: renderThumbnail = {
  apiName: 'renderThumbnail',
  type: 'action',
  unsanitizedApiName: 'render-thumbnail',
  osdkMetadata: $osdkMetadata,
};
