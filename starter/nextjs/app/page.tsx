import {
    BlocklifyEntryView,
    createBlocklifyClient,
    createStarterBlockMap,
} from "@blocklify/base";

const blockMap = createStarterBlockMap();

const client = createBlocklifyClient({
    accessToken: process.env.BLOCKLIFY_ACCESS_TOKEN!,
});

export default async function HomePage() {
    const entry = await client.getEntry("home");
    const body = entry?.content.body ?? [];

    return (
        <main>
            <BlocklifyEntryView blocks={body} blockMap={blockMap} />
        </main>
    );
}
