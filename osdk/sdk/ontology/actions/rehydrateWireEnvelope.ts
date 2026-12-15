import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rehydrateWireEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentType: {
      displayName: 'ContentType';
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
    isRehydrated: {
      displayName: 'IsRehydrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadSize: {
      displayName: 'PayloadSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    resourceKind: {
      displayName: 'ResourceKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
  };

  /**
   * Marks a WireEnvelope as rehydrated, converting the projected JSON payload back into a form map with keyword keys and :forms/fields intact.
   */
  export interface Params {
    readonly contentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRehydrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadSize: ActionParam.PrimitiveType<'integer'>;

    readonly resourceKind: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a WireEnvelope as rehydrated, converting the projected JSON payload back into a form map with keyword keys and :forms/fields intact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rehydrateWireEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rehydrateWireEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a WireEnvelope as rehydrated, converting the projected JSON payload back into a form map with keyword keys and :forms/fields intact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRehydrated]
 * @param {ActionParam.PrimitiveType<"integer">} payloadSize
 * @param {ActionParam.PrimitiveType<"string">} resourceKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rehydrateWireEnvelope extends ActionDefinition<rehydrateWireEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rehydrateWireEnvelope';
    description: 'Marks a WireEnvelope as rehydrated, converting the projected JSON payload back into a form map with keyword keys and :forms/fields intact.';
    displayName: 'Rehydrate Wire Envelope';
    modifiedEntities: {
      WireEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: rehydrateWireEnvelope.ParamsDefinition;
    rid: 'ri.action.rehydrate-wire-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rehydrate-wire-envelope';

    signatures: rehydrateWireEnvelope.Signatures;
  };
  apiName: 'rehydrateWireEnvelope';
  type: 'action';
  unsanitizedApiName: 'rehydrate-wire-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const rehydrateWireEnvelope: rehydrateWireEnvelope = {
  apiName: 'rehydrateWireEnvelope',
  type: 'action',
  unsanitizedApiName: 'rehydrate-wire-envelope',
  osdkMetadata: $osdkMetadata,
};
