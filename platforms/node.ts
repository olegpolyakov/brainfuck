import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output, exit } from 'node:process';

import type { System } from '../src/brainfuck.ts';

const rl = readline.createInterface({ input, output });
const read = rl.question.bind(rl);
const write = rl.write.bind(rl);

export default {
    read,
    write,
    exit
} satisfies System;