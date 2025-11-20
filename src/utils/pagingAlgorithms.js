/**
 * Runs FIFO Logic
 * @param {Array} frames - Current frames [p1, p2, null]
 * @param {number} page - Incoming page
 * @param {Array} queue - Queue of indices for FIFO order
 * @returns {Object} { frames, queue, status ('HIT'|'FAULT'), victim }
 */
export const runFIFO = (frames, page, queue) => {
    const existingIndex = frames.indexOf(page);
    
    if (existingIndex !== -1) {
        return { frames, queue, status: 'HIT', victim: null };
    }

    // It's a Fault
    const emptyIndex = frames.indexOf(null);
    let newFrames = [...frames];
    let newQueue = [...queue];
    let victim = null;

    if (emptyIndex !== -1) {
        // Fill empty slot
        newFrames[emptyIndex] = page;
        newQueue.push(emptyIndex);
    } else {
        // Evict
        const victimIndex = newQueue.shift(); // Dequeue oldest
        victim = newFrames[victimIndex];
        newFrames[victimIndex] = page;
        newQueue.push(victimIndex); // Enqueue new
    }

    return { frames: newFrames, queue: newQueue, status: 'FAULT', victim };
};

/**
 * Runs LRU Logic
 * @param {Array} frames - Current frames
 * @param {number} page - Incoming page
 * @param {Map} lastUsed - Map<page, timestamp>
 * @param {number} time - Current tick
 * @returns {Object} { frames, lastUsed, status, victim }
 */
export const runLRU = (frames, page, lastUsed, time) => {
    const existingIndex = frames.indexOf(page);
    const newLastUsed = new Map(lastUsed);
    newLastUsed.set(page, time);

    if (existingIndex !== -1) {
        return { frames, lastUsed: newLastUsed, status: 'HIT', victim: null };
    }

    // Fault
    const emptyIndex = frames.indexOf(null);
    let newFrames = [...frames];
    let victim = null;

    if (emptyIndex !== -1) {
        newFrames[emptyIndex] = page;
    } else {
        // Find LRU
        let lruPage = null;
        let minTime = Infinity;
        
        // Check only pages currently in frames
        frames.forEach(p => {
            const t = newLastUsed.get(p) || 0;
            if (t < minTime) {
                minTime = t;
                lruPage = p;
            }
        });

        const victimIndex = frames.indexOf(lruPage);
        victim = lruPage;
        newFrames[victimIndex] = page;
    }

    return { frames: newFrames, lastUsed: newLastUsed, status: 'FAULT', victim };
};