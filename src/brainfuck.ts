export interface System {
    read(query?: string): Promise<string>;
    write(char: string): void;
    exit(code?: number): void;
};

export default class Brainfuck {
    private memory = new Uint8ClampedArray(1000); // Using Clamped array for values between 0-255
    private memoryIndex = 0;
    private instructionIndex = 0;
    private code = '';
    private system: System;
    
    constructor(system: System) {
        this.system = system;
    }

    async run(code: string) {
        this.code = code;
        this.instructionIndex = 0;
        this.memoryIndex = 0;
        this.memory.fill(0);

        while (this.instructionIndex < this.code.length) {
            const instruction = this.code[this.instructionIndex];

            switch (instruction) {
                case '>':
                    if (this.memoryIndex < this.memory.length) {
                        this.memoryIndex += 1;
                    }
                    break;
                case '<':
                    if (this.memoryIndex > 0) {
                        this.memoryIndex -= 1;
                    }
                    break;
                case '+':
                    this.memory[this.memoryIndex] += 1;
                    break;
                case '-':
                    this.memory[this.memoryIndex] -= 1;
                    break;
                case '.':
                    this.system.write(String.fromCharCode(this.memory[this.memoryIndex]));
                    break;
                case ',':
                    const input = await this.system.read('> ');
                    this.memory[this.memoryIndex] = parseInt(input, 10) || 0;
                    break;
                case '[':
                    if (this.memory[this.memoryIndex] === 0)
                        this.instructionIndex = this.findBracketMatch(this.instructionIndex, true);
                    break;
                case ']':
                    if (this.memory[this.memoryIndex] !== 0)
                        this.instructionIndex = this.findBracketMatch(this.instructionIndex, false);
                    break;
            }

            this.instructionIndex += 1;
        }

        this.system.exit(0);
    }

    /**
     * Find the location of the corresponding bracket to the one at `start`.
     * If `forward` is true go the the right looking for a matching `]`.
     * Otherwise go to the left looking for a matching `[`.
     */
    private findBracketMatch(start: number, forward: boolean): number {
        let depth = 0;
        let direction = forward ? 1 : -1;
        let location = start + direction;
        let startBracket = forward ? '[' : ']';
        let endBracket = forward ? ']' : '[';
        
        while (location >= 0 && location < this.code.length) {
            if (this.code[location] === endBracket) {
                if (depth === 0) {
                    return location;
                }

                depth -= 1;
            } else if (this.code[location] === startBracket) {
                depth += 1;
            }

            location += direction;
        }

        return start; // No match found
    }
}