/**
 * Translates a 32-bit Virtual Address based on 10-10-12 architecture
 * @param {string} hexAddress - e.g., "0x1A2B3C4D"
 * @returns {Object} breakdown of components
 */
export const translateAddress = (hexAddress) => {
    // Clean input
    let cleanHex = hexAddress.toLowerCase().replace('0x', '');
    // Pad or truncate to 8 chars (32 bits)
    cleanHex = cleanHex.padStart(8, '0').slice(-8);
    
    const intVal = parseInt(cleanHex, 16);
    
    // Convert to binary string for visualization (32 chars)
    const binary = (intVal >>> 0).toString(2).padStart(32, '0');

    // 10 - 10 - 12 Split
    // Directory: Bits 31-22 (First 10)
    // Table: Bits 21-12 (Middle 10)
    // Offset: Bits 11-0 (Last 12)

    const dirBin = binary.substring(0, 10);
    const tableBin = binary.substring(10, 20);
    const offsetBin = binary.substring(20, 32);

    return {
        original: "0x" + cleanHex.toUpperCase(),
        binary: binary,
        directory: {
            binary: dirBin,
            decimal: parseInt(dirBin, 2),
            hex: "0x" + parseInt(dirBin, 2).toString(16).toUpperCase()
        },
        table: {
            binary: tableBin,
            decimal: parseInt(tableBin, 2),
            hex: "0x" + parseInt(tableBin, 2).toString(16).toUpperCase()
        },
        offset: {
            binary: offsetBin,
            decimal: parseInt(offsetBin, 2),
            hex: "0x" + parseInt(offsetBin, 2).toString(16).toUpperCase()
        }
    };
};