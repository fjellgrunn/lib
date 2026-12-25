import {
  AllActionOperationMethod,
  Coordinate,
  Item,
  LocKeyArray,
} from "@fjell/types";
import {
  executeWithContext,
  OperationContext,
  ValidationError
} from "@fjell/core";
import { Operations } from "../Operations.js";
import { Options } from "../Options.js";
import LibLogger from "../logger.js";

const logger = LibLogger.get("library", "ops", "allAction");

export const wrapAllActionOperation = <
  V extends Item<S, L1, L2, L3, L4, L5>,
  S extends string,
  L1 extends string = never,
  L2 extends string = never,
  L3 extends string = never,
  L4 extends string = never,
  L5 extends string = never,
>(
    toWrap: Operations<V, S, L1, L2, L3, L4, L5>,
    options: Options<V, S, L1, L2, L3, L4, L5>,
    coordinate: Coordinate<S, L1, L2, L3, L4, L5>,
  ): AllActionOperationMethod<V, S, L1, L2, L3, L4, L5> => {
  const { allActions } = options || {};

  const allAction = async (
    allActionKey: string,
    allActionParams?: Record<string, any>,
    locations?: LocKeyArray<L1, L2, L3, L4, L5> | []
  ) => {
    const locs = locations ?? [];
    logger.debug('AllAction operation started');

    if (!allActions?.[allActionKey]) {
      const availableActions = allActions ? Object.keys(allActions) : [];
      throw new ValidationError(
        `AllAction "${allActionKey}" not found`,
        availableActions,
        'Use one of the available actions'
      );
    }

    const context: OperationContext = {
      itemType: coordinate.kta[0],
      operationType: 'allAction',
      operationName: allActionKey,
      params: allActionParams || {},
      locations: locs as any
    };

    try {
      return await executeWithContext(
        async () => {
          const allActionMethod = allActions[allActionKey];
          const result = await allActionMethod(allActionParams || {}, locs);
          logger.debug('AllAction operation completed');
          return result;
        },
        context
      );
    } catch (error: any) {
      logger.error('AllAction failed');
      throw error;
    }
  };

  return allAction;
}
