export default function linear_search(
    haystack: number[],
    needle: number,
): boolean {
    for (const haystackValue of haystack) {
        if (needle === haystackValue) return true;
    }

    return false;
}
