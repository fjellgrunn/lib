import { ComKey, Item, LocKey, LocKeyArray } from "@fjell/types";
import { ikToLKA, isComKey } from "@fjell/core";
import type { Registry } from "../Registry.js";
import { contextManager, createOperationContext, OperationContext, serializeKey } from "./OperationContext.js";
import LibLogger from "../logger.js";

const logger = LibLogger.get('lib', 'processing', 'AggregationBuilder');

/**
 * Definition for an aggregation relationship.
 * Aggregations are location-based queries that populate properties with related items.
 */
export interface AggregationDefinition {
  /** Key type array of the items to aggregate */
  kta: string[];
  /** Property name to populate with the aggregated result */
  property: string;
  /** Whether to return one item or many */
  cardinality: 'one' | 'many';
}

/**
 * Build an aggregation by querying for related items at the same location.
 *
 * @param item - The item to populate with aggregated data
 * @param aggregationDefinition - Definition of what to aggregate
 * @param registry - Registry to look up library instances
 * @param context - Optional operation context for caching and cycle detection
 * @returns The item with the aggregation property populated
 */
export const buildAggregation = async (
  item: Item,
  aggregationDefinition: AggregationDefinition,
  registry: Registry,
  context?: OperationContext
) => {

  logger.debug('🔍 AggregationBuilder START');

  // Construct the location array for aggregation queries.
  // There are two types of aggregations:
  //
  // 1. SIBLING AGGREGATIONS: Finding items at the same parent location
  //    Example: User (in Org) finding Profile (in Org) - both siblings under Org
  //    Target coordinate: ['profile'] or ['profile', 'org']
  //    Current item: User with coordinate ['user', 'org']
  //    Location to pass: [org] (parent location only)
  //
  // 2. CHILD AGGREGATIONS: Finding items contained in the current item
  //    Example: OrderForm finding OrderNoseShape contained in it
  //    Target coordinate: ['orderNoseShape', 'orderForm', 'order']
  //    Current item: OrderForm with coordinate ['orderForm', 'order']
  //    Location to pass: [orderForm, order] (current item + parents)
  //
  // We detect child aggregations by checking if the target coordinate includes
  // the current item's type in its hierarchy (after the first element).
  
  const currentItemType = item.key.kt;
  const targetKta = aggregationDefinition.kta;
  const targetKtaSliced = targetKta.slice(1);
  const isChildAggregation = targetKta.length > 1 && targetKtaSliced.includes(currentItemType);

  logger.debug('🔍 AggregationBuilder DETECTION');

  let location: LocKeyArray;
  if (isComKey(item.key)) {
    // TypeScript type narrowing: explicitly cast to ComKey to access .loc property
    const comKey = item.key as ComKey<string, string, string, string, string, string>;

    logger.debug('🔍 AggregationBuilder COMKEY');
    
    if (isChildAggregation) {
      // Child aggregation: include current item as location key
      const currentItemLocKey: LocKey<string> = {
        kt: comKey.kt,
        lk: comKey.pk
      };
      location = [currentItemLocKey, ...comKey.loc] as unknown as LocKeyArray;

      logger.debug('🔍 AggregationBuilder CHILD AGGREGATION');
    } else {
      // Sibling aggregation: use parent locations only
      location = ikToLKA(comKey) as unknown as LocKeyArray;

      logger.debug('🔍 AggregationBuilder SIBLING AGGREGATION');
    }
  } else {
    // For primary keys, ikToLKA already returns the item as a location
    location = ikToLKA(item.key) as unknown as LocKeyArray;

    logger.debug('🔍 AggregationBuilder PRIMARY KEY');
  }

  logger.debug('🔍 AggregationBuilder FINAL LOCATION');

  // Get the library instance from the registry using the key type array
  const libraryInstance = registry.get(aggregationDefinition.kta as any);
  if (!libraryInstance) {
    throw new Error(`Library instance not found for key type array: ${aggregationDefinition.kta.join(', ')}`);
  }

  // Create a cache key for this aggregation query
  // This helps avoid running the same aggregation multiple times
  const aggregationCacheKey = `${aggregationDefinition.kta.join('.')}_${aggregationDefinition.cardinality}_${serializeKey(item.key)}`;

  if (context) {
    // Check if this aggregation is already cached
    if (context.cache.has(aggregationCacheKey)) {
      const cachedResult = context.cache.get(aggregationCacheKey);
      logger.debug('Using cached aggregation result');
      item[aggregationDefinition.property] = cachedResult;
      return item;
    }

    // Note: We don't check for circular dependencies here because:
    // 1. Aggregations are location-based queries, not key-based references
    // 2. They should be allowed to run during normal item processing
    // 3. The main circular dependency concern is with references, not aggregations
  }

  // Execute aggregation within the provided context, current context, or create a new one
  // This allows aggregations within reference loading to share context for proper circular reference detection
  return contextManager.withContext(context || contextManager.getCurrentContext() || createOperationContext(), async () => {
    // Based on cardinality, use either one or all operation
    if (aggregationDefinition.cardinality === 'one') {
      // For one-to-one relationship, use the one operation
      return (libraryInstance as any).operations.one({}, location)
        .then((result: any) => {
          if (context) {
            context.cache.set(aggregationCacheKey, result);
          }
          item[aggregationDefinition.property] = result;
          return item;
        });
    } else {
      // For one-to-many relationship, use the all operation
      return (libraryInstance as any).operations.all({}, location)
        .then((results: any) => {
          if (context) {
            context.cache.set(aggregationCacheKey, results);
          }
          item[aggregationDefinition.property] = results;
          return item;
        });
    }
  });
}

