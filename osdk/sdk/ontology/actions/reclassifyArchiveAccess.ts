import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reclassifyArchiveAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessClassification: {
      displayName: 'AccessClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    collectionSeries: {
      displayName: 'CollectionSeries';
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
    isDigitized: {
      displayName: 'IsDigitized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAccessed: {
      displayName: 'LastAccessed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    storageLocation: {
      displayName: 'StorageLocation';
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
   * Changes the access classification of an archive item, requiring governor policy review.
   */
  export interface Params {
    readonly accessClassification: ActionParam.PrimitiveType<'string'>;

    readonly collectionSeries: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDigitized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAccessed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly storageLocation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes the access classification of an archive item, requiring governor policy review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reclassifyArchiveAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reclassifyArchiveAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes the access classification of an archive item, requiring governor policy review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accessClassification
 * @param {ActionParam.PrimitiveType<"string">} collectionSeries
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDigitized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAccessed]
 * @param {ActionParam.PrimitiveType<"string">} storageLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reclassifyArchiveAccess extends ActionDefinition<reclassifyArchiveAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reclassifyArchiveAccess';
    description: 'Changes the access classification of an archive item, requiring governor policy review.';
    displayName: 'Reclassify Archive Access';
    modifiedEntities: {
      ArchiveItem: {
        created: true;
        modified: false;
      };
    };
    parameters: reclassifyArchiveAccess.ParamsDefinition;
    rid: 'ri.action.reclassify-archive-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reclassify-archive-access';

    signatures: reclassifyArchiveAccess.Signatures;
  };
  apiName: 'reclassifyArchiveAccess';
  type: 'action';
  unsanitizedApiName: 'reclassify-archive-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const reclassifyArchiveAccess: reclassifyArchiveAccess = {
  apiName: 'reclassifyArchiveAccess',
  type: 'action',
  unsanitizedApiName: 'reclassify-archive-access',
  osdkMetadata: $osdkMetadata,
};
