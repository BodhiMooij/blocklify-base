import type { ComponentType } from "react";
import type { BlocklifyBlockProps, BlockMap } from "./types.js";

export type CreateBlockMapOptions = {
    /**
     * Blocklify origin, no trailing slash.
     * Injected into every block as `assetBaseUrl` so theme components can resolve asset ids.
     */
    assetBaseUrl?: string;
    /** Also register `type_block` aliases for each key. Default true. */
    aliases?: boolean;
    /** Used when a block type is missing from the map. */
    fallback?: ComponentType<BlocklifyBlockProps>;
};

const NON_BLOCK_KEYS = new Set([
    "then",
    "constructor",
    "prototype",
    "toJSON",
    "toString",
    "valueOf",
]);

/** Invisible fallback so unknown types stay clickable in live preview. */
export function UnknownBlock({ block, BlocklifyEditable = {} }: BlocklifyBlockProps) {
    return <div {...BlocklifyEditable} data-block-type={block.type} />;
}

function withAssetBase(
    Component: ComponentType<BlocklifyBlockProps>,
    assetBaseUrl?: string
): ComponentType<BlocklifyBlockProps> {
    if (!assetBaseUrl) return Component;
    function BlockWithAssetBase(props: BlocklifyBlockProps) {
        return <Component {...props} assetBaseUrl={assetBaseUrl} />;
    }
    BlockWithAssetBase.displayName = Component.displayName ?? Component.name;
    return BlockWithAssetBase;
}

/**
 * Build a theme `blockMap` from your components.
 * Adds `*_block` aliases, injects `assetBaseUrl`, and falls back for unknown types.
 */
export function createBlockMap(
    blocks: BlockMap,
    options?: CreateBlockMapOptions
): BlockMap {
    const aliases = options?.aliases !== false;
    const fallback = options?.fallback ?? UnknownBlock;
    const assetBaseUrl = options?.assetBaseUrl;

    const registered: BlockMap = {};
    for (const [type, Component] of Object.entries(blocks)) {
        const wrapped = withAssetBase(Component, assetBaseUrl);
        registered[type] = wrapped;
        if (aliases && !type.endsWith("_block")) {
            registered[`${type}_block`] = wrapped;
        }
    }

    return new Proxy(registered, {
        get(target, prop, receiver) {
            if (typeof prop !== "string" || NON_BLOCK_KEYS.has(prop) || prop.startsWith("__")) {
                return Reflect.get(target, prop, receiver);
            }
            if (Object.prototype.hasOwnProperty.call(target, prop)) {
                return Reflect.get(target, prop, receiver);
            }
            if (aliases && prop.endsWith("_block")) {
                const base = prop.slice(0, -"_block".length);
                if (Object.prototype.hasOwnProperty.call(target, base)) {
                    return Reflect.get(target, base, receiver);
                }
            }
            return fallback;
        },
    });
}
