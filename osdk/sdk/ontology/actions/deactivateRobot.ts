import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevel: {
      displayName: 'BatteryLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentZone: {
      displayName: 'DeploymentZone';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenance: {
      displayName: 'LastMaintenance';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotModel: {
      displayName: 'RobotModel';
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
   * Sets a robot unit to non-operational status, halting all physical actions.
   */
  export interface Params {
    readonly batteryLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentZone: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenance?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a robot unit to non-operational status, halting all physical actions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a robot unit to non-operational status, halting all physical actions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentZone
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenance]
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateRobot extends ActionDefinition<deactivateRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateRobot';
    description: 'Sets a robot unit to non-operational status, halting all physical actions.';
    displayName: 'Deactivate Shelving Robot';
    modifiedEntities: {
      ShelvingRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateRobot.ParamsDefinition;
    rid: 'ri.action.deactivate-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-robot';

    signatures: deactivateRobot.Signatures;
  };
  apiName: 'deactivateRobot';
  type: 'action';
  unsanitizedApiName: 'deactivate-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateRobot: deactivateRobot = {
  apiName: 'deactivateRobot',
  type: 'action',
  unsanitizedApiName: 'deactivate-robot',
  osdkMetadata: $osdkMetadata,
};
