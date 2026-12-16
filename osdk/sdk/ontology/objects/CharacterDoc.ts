import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AccessoryDefinition } from './AccessoryDefinition.js';
import type { ExpressionBridge } from './ExpressionBridge.js';
import type { ThumbnailPreview } from './ThumbnailPreview.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CharacterDoc {
  export type PropertyKeys =
    | 'bodyShape'
    | 'createdAt'
    | 'docName'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'eyeColorHex'
    | 'governanceStatus'
    | 'hairColorHex'
    | 'skinToneIndex'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly accessoryDefinitions: AccessoryDefinition.ObjectSet;
    readonly expressionBridges: ExpressionBridge.ObjectSet;
    readonly thumbnailPreviews: ThumbnailPreview.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyShape'
     */
    readonly bodyShape: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocName'
     */
    readonly docName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EyeColorHex'
     */
    readonly eyeColorHex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HairColorHex'
     */
    readonly hairColorHex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SkinToneIndex'
     */
    readonly skinToneIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CharacterDoc, CharacterDoc.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CharacterDoc.Props = keyof CharacterDoc.Props,
  > = $Osdk.Instance<CharacterDoc, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CharacterDoc.Props = keyof CharacterDoc.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CharacterDoc extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CharacterDoc';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CharacterDoc.ObjectSet;
    props: CharacterDoc.Props;
    linksType: CharacterDoc.Links;
    strictProps: CharacterDoc.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CharacterDoc';
    description: 'EDN-native character specification that drives the generation pipeline from schema to VRM output.';
    displayName: 'Character Document';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      accessoryDefinitions: $ObjectMetadata.Link<AccessoryDefinition, true>;
      expressionBridges: $ObjectMetadata.Link<ExpressionBridge, true>;
      thumbnailPreviews: $ObjectMetadata.Link<ThumbnailPreview, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyShape'
       */
      bodyShape: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocName'
       */
      docName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EyeColorHex'
       */
      eyeColorHex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HairColorHex'
       */
      hairColorHex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkinToneIndex'
       */
      skinToneIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CharacterDoc';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CharacterDoc = {
  type: 'object',
  apiName: 'CharacterDoc',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CharacterDoc',
  },
} satisfies CharacterDoc & { internalDoNotUseMetadata: { rid: string } } as CharacterDoc;
