import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addValidationRule {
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
    errorMessage: {
      displayName: 'ErrorMessage';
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
    ruleExpression: {
      displayName: 'RuleExpression';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleType: {
      displayName: 'RuleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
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
   * Creates a new ValidationRule linked to a FormField, enforcing constraints during rehydration by forms.validate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly errorMessage: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ruleExpression: ActionParam.PrimitiveType<'string'>;

    readonly ruleType: ActionParam.PrimitiveType<'string'>;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ValidationRule linked to a FormField, enforcing constraints during rehydration by forms.validate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addValidationRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addValidationRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ValidationRule linked to a FormField, enforcing constraints during rehydration by forms.validate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} errorMessage
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ruleExpression
 * @param {ActionParam.PrimitiveType<"string">} ruleType
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface addValidationRule extends ActionDefinition<addValidationRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addValidationRule';
    description: 'Creates a new ValidationRule linked to a FormField, enforcing constraints during rehydration by forms.validate.';
    displayName: 'Add Validation Rule';
    modifiedEntities: {
      ValidationRule: {
        created: true;
        modified: false;
      };
    };
    parameters: addValidationRule.ParamsDefinition;
    rid: 'ri.action.add-validation-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-validation-rule';

    signatures: addValidationRule.Signatures;
  };
  apiName: 'addValidationRule';
  type: 'action';
  unsanitizedApiName: 'add-validation-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const addValidationRule: addValidationRule = {
  apiName: 'addValidationRule',
  type: 'action',
  unsanitizedApiName: 'add-validation-rule',
  osdkMetadata: $osdkMetadata,
};
