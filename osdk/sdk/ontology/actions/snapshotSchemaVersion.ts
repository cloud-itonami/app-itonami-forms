import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace snapshotSchemaVersion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitSha: {
      displayName: 'CommitSha';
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
    schemaEdn: {
      displayName: 'SchemaEdn';
      multiplicity: false;
      nullable: false;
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
    versionNumber: {
      displayName: 'VersionNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Records the current schema.edn content and commit SHA as a new SchemaVersion linked to the active FormDefinition.
   */
  export interface Params {
    readonly commitSha: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly schemaEdn: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionNumber: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the current schema.edn content and commit SHA as a new SchemaVersion linked to the active FormDefinition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: snapshotSchemaVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<snapshotSchemaVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the current schema.edn content and commit SHA as a new SchemaVersion linked to the active FormDefinition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commitSha
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} schemaEdn
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} versionNumber
 */
export interface snapshotSchemaVersion extends ActionDefinition<snapshotSchemaVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'snapshotSchemaVersion';
    description: 'Records the current schema.edn content and commit SHA as a new SchemaVersion linked to the active FormDefinition.';
    displayName: 'Snapshot Schema Version';
    modifiedEntities: {
      SchemaVersion: {
        created: true;
        modified: false;
      };
    };
    parameters: snapshotSchemaVersion.ParamsDefinition;
    rid: 'ri.action.snapshot-schema-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'snapshot-schema-version';

    signatures: snapshotSchemaVersion.Signatures;
  };
  apiName: 'snapshotSchemaVersion';
  type: 'action';
  unsanitizedApiName: 'snapshot-schema-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const snapshotSchemaVersion: snapshotSchemaVersion = {
  apiName: 'snapshotSchemaVersion',
  type: 'action',
  unsanitizedApiName: 'snapshot-schema-version',
  osdkMetadata: $osdkMetadata,
};
