// "auto" with a reference keeps the first reference's shape. It uses the preset scale (short side 1024, long side
// at most 1536) and never goes below MAI's 768 minimum. Very elongated shapes are capped at 2048x768.
export function maiSizeForAspect(sourceWidth: number, sourceHeight: number): { width: number; height: number } {
    const MIN = 768;
    const MAX_RATIO = 2048 / MIN;
    const ratio = Math.min(Math.max(sourceWidth, sourceHeight) / Math.min(sourceWidth, sourceHeight), MAX_RATIO);
    let short = 1024;
    let long = short * ratio;
    if (long > 1536) {
        long = 1536;
        short = Math.max(MIN, long / ratio);
        long = short * ratio;
    }
    const round = (value: number) => Math.max(MIN, Math.round(value / 16) * 16);
    const [s, l] = [round(short), round(long)];
    return sourceWidth >= sourceHeight ? { width: l, height: s } : { width: s, height: l };
}
