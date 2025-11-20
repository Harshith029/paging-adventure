import { runFIFO, runLRU } from './pagingAlgorithms';

describe('Paging Algorithms', () => {
    
    test('FIFO: Should fault and fill empty slot', () => {
        const frames = [null, null];
        const result = runFIFO(frames, 1, []);
        expect(result.status).toBe('FAULT');
        expect(result.frames).toEqual([1, null]);
    });

    test('FIFO: Should hit existing page', () => {
        const frames = [1, 2];
        const result = runFIFO(frames, 1, [0, 1]);
        expect(result.status).toBe('HIT');
        expect(result.frames).toEqual([1, 2]);
    });

    test('FIFO: Should evict oldest', () => {
        const frames = [1, 2];
        // Queue [0, 1] implies frame 0 (val 1) is oldest
        const result = runFIFO(frames, 3, [0, 1]); 
        expect(result.status).toBe('FAULT');
        expect(result.victim).toBe(1);
        expect(result.frames).toEqual([3, 2]);
    });

    test('LRU: Should evict least recently used', () => {
        const frames = [1, 2];
        const lastUsed = new Map();
        lastUsed.set(1, 100);
        lastUsed.set(2, 200); // 2 is newer
        
        const result = runLRU(frames, 3, lastUsed, 300);
        expect(result.status).toBe('FAULT');
        expect(result.victim).toBe(1);
        expect(result.frames).toEqual([3, 2]);
    });
});