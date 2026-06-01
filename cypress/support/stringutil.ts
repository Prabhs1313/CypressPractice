export class StringUtil {
    /**
     * Generates a random string with "Auto" at the start, based on a format pattern or specific length/range.
     * @param pattern Examples: "8", "6-8", "FirstName*8", or "FirstName*6-8"
     * @param prefixText The text to put at the very beginning (default: 'Auto')
     */
    static generateDynamicName(pattern: string, prefixText: string = 'Auto'): string {
        let internalText = '';
        let lengthStr = '6'; // Default fallback string representation

        // 1. Separate custom label text from the length pattern
        if (pattern.includes('*')) {
            const parts = pattern.split('*');
            internalText = parts[0];
            lengthStr = parts[1];
        } else {
            lengthStr = pattern;
        }

        // 2. Parse out the dynamic length (handles specific numbers OR ranges like 6-8)
        let finalLength = 6;
        if (lengthStr.includes('-')) {
            const rangeParts = lengthStr.split('-');
            const min = parseInt(rangeParts[0], 10) || 6;
            const max = parseInt(rangeParts[1], 10) || 8;

            // Calculate a random integer between min and max (inclusive)
            finalLength = Math.floor(Math.random() * (max - min + 1)) + min;
        } else {
            finalLength = parseInt(lengthStr, 10) || 6;
        }

        // 3. Generate random characters based on calculated dynamic length
        const characters = 'abcdefghijklmnopqrstuvwxyz';
        let randomString = '';
        for (let i = 0; i < finalLength; i++) {
            randomString += characters.charAt(Math.floor(Math.random() * characters.length));
        }

        // Capitalize the random string segment for neat name structural styling
        if (randomString.length > 0) {
            randomString = randomString.charAt(0).toUpperCase() + randomString.slice(1);
        }

        //  FIXED: Changed single quotes to backticks for proper string interpolation
        return `${prefixText}${internalText}${randomString}`;
    }

    /**
     * Generates a random numeric string of a specific length or within a specific min-max range.
     * Useful for phone numbers, license numbers, ZIP codes, etc.
     * @param range Or specific length. Examples: 5 (for exactly 5 digits), or "10000-99999" (for a explicit range)
     */
    static generateRandomNumber(range: number | string): string {
        // Handle if it's a specific length (e.g., passing the number 5 -> generates 5 random digits)
        if (typeof range === 'number') {
            let result = '';
            for (let i = 0; i < range; i++) {
                result += Math.floor(Math.random() * 10).toString();
            }
            return result;
        }

        // Handle if it's a string range (e.g., passing "100-999" -> picks a number between 100 and 999)
        if (range.includes('-')) {
            const parts = range.split('-');
            const min = parseInt(parts[0], 10);
            const max = parseInt(parts[1], 10);
            
            const num = Math.floor(Math.random() * (max - min + 1)) + min;
            return num.toString();
        }

        // Fallback: If it's a string digit (e.g., passing "6")
        const length = parseInt(range, 10) || 6;
        return this.generateRandomNumber(length);
    }
}