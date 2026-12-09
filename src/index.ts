/**
 * @blocklify/base — install in your frontend / theme to fetch content and enable live preview.
 *
 * @example
 * import {
 *   BlocklifyPreview,
 *   createBlocklifyClient,
 *   type BlocklifyBlockProps,
 * } from "@blocklify/base";
 */

export { BLOCKLIFY_API_URL } from "./config.js";

export {
    createBlocklifyClient,
    type BlocklifyClientConfig,
    type BlocklifyComponent,
    type BlocklifyEntry,
    type BlocklifySiteAsset,
    type BlocklifySiteSettings,
} from "./client.js";

export {
    BlocklifyEditable,
    BlocklifyPreview,
    BlocklifyPreviewRenderer,
    BLOCKLIFY_PEER_FOCUS,
    BLOCKLIFY_PREVIEW_STYLES,
    BLOCKLIFY_SCROLL_TO_BLOCK,
    getDataBlokC,
    isPreviewEditable,
    PREVIEW_EDITABLE_CSS,
    useBlocklifyPreview,
    type BlocklifyBlock,
    type BlocklifyBlockProps,
    type BlocklifyPreviewProps,
    type BlockMap,
    type BlockPath,
    type BlockPathSegment,
    type BlockReorderPayload,
    type DataBlokCPayload,
    type RenderNestedBlocks,
} from "./preview.js";

export { default } from "./preview.js";

export {
    asString,
    blocklifyAssetAlt,
    blocklifyAssetUrl,
    blocksOf,
    isBlock,
    resolveLink,
    type ResolvedLink,
} from "./fields.js";

export {
    createBlockMap,
    UnknownBlock,
    type CreateBlockMapOptions,
} from "./block-map.js";

export {
    BlocklifyEntryView,
    createStarterBlockMap,
    starterBlockMap,
    type StarterBlockMapOptions,
} from "./starter.js";
