import { useEffect, useState } from "react";
import {
    BlocklifyEntryView,
    createBlocklifyClient,
    createStarterBlockMap,
} from "@blocklify/base";
import type { BlocklifyBlock } from "@blocklify/base";

const blockMap = createStarterBlockMap();

const client = createBlocklifyClient({
    accessToken: import.meta.env.VITE_BLOCKLIFY_ACCESS_TOKEN,
});

export default function App() {
    const [blocks, setBlocks] = useState<BlocklifyBlock[]>([]);

    useEffect(() => {
        let cancelled = false;
        client.getEntry("home").then((entry) => {
            if (!cancelled) setBlocks(entry?.content.body ?? []);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <main>
            <BlocklifyEntryView blocks={blocks} blockMap={blockMap} />
        </main>
    );
}
