import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagCirculationOverdue {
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
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    eventType: {
      displayName: 'EventType';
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
    isOverdue: {
      displayName: 'IsOverdue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemBarcode: {
      displayName: 'ItemBarcode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patronId: {
      displayName: 'PatronId';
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
  };

  /**
   * Marks a circulation record as overdue and triggers a notice workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverdue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemBarcode: ActionParam.PrimitiveType<'string'>;

    readonly patronId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a circulation record as overdue and triggers a notice workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagCirculationOverdue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagCirculationOverdue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a circulation record as overdue and triggers a notice workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [eventTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverdue]
 * @param {ActionParam.PrimitiveType<"string">} itemBarcode
 * @param {ActionParam.PrimitiveType<"string">} patronId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagCirculationOverdue extends ActionDefinition<flagCirculationOverdue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagCirculationOverdue';
    description: 'Marks a circulation record as overdue and triggers a notice workflow.';
    displayName: 'Flag Circulation Overdue';
    modifiedEntities: {
      CirculationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagCirculationOverdue.ParamsDefinition;
    rid: 'ri.action.flag-circulation-overdue';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-circulation-overdue';

    signatures: flagCirculationOverdue.Signatures;
  };
  apiName: 'flagCirculationOverdue';
  type: 'action';
  unsanitizedApiName: 'flag-circulation-overdue';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagCirculationOverdue: flagCirculationOverdue = {
  apiName: 'flagCirculationOverdue',
  type: 'action',
  unsanitizedApiName: 'flag-circulation-overdue',
  osdkMetadata: $osdkMetadata,
};
