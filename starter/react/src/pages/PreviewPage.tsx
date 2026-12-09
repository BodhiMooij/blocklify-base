import { BlocklifyPreview, createStarterBlockMap } from "@blocklify/base";

const blockMap = createStarterBlockMap();

export function PreviewPage() {
    return (
        <BlocklifyPreview
            blockMap={blockMap}
            blocksFieldName="body"
            emptyMessage="Waiting for content from the Blocklify editor…"
        />
    );
}
