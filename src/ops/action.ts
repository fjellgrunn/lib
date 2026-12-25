import {
  ActionOperationMethod,
  ComKey,
  Coordinate,
  Item,
  PriKey,
} from "@fjell/types";
import {
  executeWithContext,
  OperationContext,
  ValidationError
} from "@fjell/core";
import { Operations } from "../Operations.js";
import { Options } from "../Options.js";
import LibLogger from "../logger.js";

const logger = LibLogger.get("library", "ops", "action");

export const wrapActionOperation = <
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
  ): ActionOperationMethod<V, S, L1, L2, L3, L4, L5> => {
  const { actions } = options || {};

  const action = async (
    key: PriKey<S> | ComKey<S, L1, L2, L3, L4, L5>,
    actionKey: string,
    actionParams?: Record<string, any>
  ) => {
    logger.debug('Action operation started');

    if (!actions?.[actionKey]) {
      const availableActions = actions ? Object.keys(actions) : [];
      logger.error('Action not found');
      throw new ValidationError(
        `Action "${actionKey}" not found`,
        availableActions,
        availableActions.length > 0
          ? `Use one of the available actions: ${availableActions.join(', ')}`
          : 'Define actions in your library configuration'
      );
    }

    const context: OperationContext = {
      itemType: coordinate.kta[0],
      operationType: 'action',
      operationName: actionKey,
      params: actionParams || {},
      key
    };

    try {
      return await executeWithContext(
        async () => {
          const actionMethod = actions[actionKey];
          const item = await toWrap.get(key);
          if (!item) {
            logger.error('Item not found for action');
            throw new Error(`Item not found for action "${actionKey}" with key: ${JSON.stringify(key)}`);
          }
          const result = await actionMethod(item, actionParams || {});
          logger.debug('Action operation completed');
          return result;
        },
        context
      );
    } catch (error: any) {
      logger.error('Action failed');
      throw error;
    }
  };

  return action;
}
