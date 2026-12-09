import { BLOCKLIFY_API_URL } from "./config.js";
import type { BlocklifyBlock } from "./types.js";

/** Coerce a block field to a string; anything else becomes `""`. */
export function asString(value: unknown): string {
    return typeof value === "string" ? value : "";
}

export function isBlock(value: unknown): value is BlocklifyBlock {
    return (
        value != null &&
        typeof value === "object" &&
        typeof (value as BlocklifyBlock).type === "string"
    );
}

/** Filter an unknown field down to an array of blocks. */
export function blocksOf(value: unknown): BlocklifyBlock[] {
    if (!Array.isArray(value)) return [];
    return value.filter(isBlock);
}

export type ResolvedLink = {
    href: string;
    label: string;
};

/** Plain strings and Blocklify `{ kind: "url" | "internal" }` link fields. */
export function resolveLink(value: unknown): ResolvedLink | null {
    if (typeof value === "string") {
        const href = value.trim();
        if (!href) return null;
        return { href, label: href };
    }
    if (value == null || typeof value !== "object") return null;

    const record = value as Record<string, unknown>;
    if (record.kind === "url" && typeof record.url === "string") {
        const href = record.url.trim();
        if (!href) return null;
        return { href, label: href };
    }
    if (record.kind === "internal" && typeof record.slug === "string") {
        const slug = record.slug.trim();
        if (!slug) return null;
        const href = slug.startsWith("/") ? slug : `/${slug}`;
        const label =
            typeof record.name === "string" && record.name.trim() !== "" ? record.name : href;
        return { href, label };
    }
    if (typeof record.url === "string" && record.url.trim() !== "") {
        const href = record.url.trim();
        return { href, label: href };
    }
    if (typeof record.href === "string" && record.href.trim() !== "") {
        const href = record.href.trim();
        return { href, label: href };
    }
    return null;
}

function absolutize(url: string, assetBaseUrl?: string): string {
    if (/^https?:\/\//i.test(url) || url.startsWith("data:")) return url;
    if (url.startsWith("/") && assetBaseUrl) {
        return `${assetBaseUrl.replace(/\/+$/, "")}${url}`;
    }
    return url;
}

/** URL for an asset field: expanded `{ url }`, an absolute/path string, or a bare asset id. */
export function blocklifyAssetUrl(value: unknown, assetBaseUrl: string = BLOCKLIFY_API_URL): string | null {
    const origin = assetBaseUrl.trim() || BLOCKLIFY_API_URL;
    if (value == null || value === "") return null;
    if (typeof value === "object") {
        const record = value as { url?: unknown; id?: unknown };
        if (typeof record.url === "string" && record.url !== "") {
            return absolutize(record.url, origin);
        }
        if (typeof record.id === "string" && record.id !== "") {
            return blocklifyAssetUrl(record.id, origin);
        }
        return null;
    }
    if (typeof value !== "string") return null;
    if (/^https?:\/\//i.test(value) || value.startsWith("/") || value.startsWith("data:")) {
        return absolutize(value, origin);
    }
    return `${origin.replace(/\/+$/, "")}/api/assets/${encodeURIComponent(value)}/file`;
}

/** Alt text from an expanded asset object, otherwise `fallback`. */
export function blocklifyAssetAlt(value: unknown, fallback: string): string {
    if (value != null && typeof value === "object" && "alt" in value) {
        const alt = (value as { alt?: unknown }).alt;
        if (typeof alt === "string" && alt.trim() !== "") return alt.trim();
    }
    return fallback;
}
