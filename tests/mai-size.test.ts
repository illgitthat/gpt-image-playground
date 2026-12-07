import { maiSizeForAspect } from '@/lib/mai-size';
import { describe, expect, test } from 'vitest';

describe('maiSizeForAspect', () => {
    test.each([
        [1000, 1000, 1024, 1024],
        [3000, 2000, 1536, 1024],
        [2000, 3000, 1024, 1536],
        [1920, 1080, 1536, 864],
        [1080, 1920, 864, 1536],
        [4000, 3000, 1360, 1024],
        [3000, 1000, 2048, 768],
        [100, 10000, 768, 2048]
    ])('%ix%i -> %ix%i', (sourceWidth, sourceHeight, width, height) => {
        expect(maiSizeForAspect(sourceWidth, sourceHeight)).toEqual({ width, height });
    });

    test('never goes below the 768 minimum and stays a multiple of 16', () => {
        for (let w = 100; w <= 5000; w += 137) {
            for (const h of [100, 777, 1234, 4321]) {
                const size = maiSizeForAspect(w, h);
                expect(Math.min(size.width, size.height)).toBeGreaterThanOrEqual(768);
                expect(size.width % 16).toBe(0);
                expect(size.height % 16).toBe(0);
            }
        }
    });
});
