import { strict as assert } from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { beforeEach, describe, mock, test, type Mock } from 'node:test';

import Brainfuck, { type System } from '../src/brainfuck.ts';

const system = {
    read: mock.fn(async (query = '') => ''),
    write: mock.fn(async (output: string) => {}),
    exit: mock.fn((code?: number) => {}),
} satisfies System;

const bf = new Brainfuck(system);

describe('Brainfuck Interpreter Tests', async () => {
    beforeEach(() => {
        system.read.mock.restore();
        system.read.mock.resetCalls();

        system.write.mock.restore();
        system.write.mock.resetCalls();

        system.exit.mock.restore();
        system.exit.mock.resetCalls();
    });

    test('Simple output', async () => {
        await bf.run('++++++++++.');

        const output = getOutputFromWrites(system.write);

        assert.equal(output, '\n');
    });

    test('Hello World', async () => {
        await bf.run('++++++++++[>+++++++>++++++++++>+++>+<<<<-]>++.>+.+++++++..+++.>++.<<+++++++++++++++.>.+++.------.--------.>+.>.');

        const output = getOutputFromWrites(system.write);

        assert.equal(output, 'Hello World!\n');
    });

    test('Echo Input', async () => {
        let inputValues = ['88', '10'];
        let inputIndex = 0;

        system.read.mock.mockImplementation(async () => inputValues[inputIndex++]);

        await bf.run(',>,[<.>-]');

        const output = getOutputFromWrites(system.write);
        
        assert.equal(output, 'XXXXXXXXXX');
    });

    test('Looping', async () => {
        await bf.run('+++++[>++++++++++<-]>.[-]++++++++++.');

        const output = getOutputFromWrites(system.write);

        assert.equal(output, '2\n');
    });

    test('99 Bottles of Beer', async () => {
        const code = await readFile('./programs/99-bottles.bf', 'utf-8');
        const result = await readFile('./tests/fixtures/99-bottles.txt', 'utf-8');

        await bf.run(code);

        const output = getOutputFromWrites(system.write);

        assert.equal(output, result);
    });
});

function getOutputFromWrites(write: Mock<(output: string) => Promise<void>>): string {
    return write.mock.calls.flatMap(call => call.arguments).join('');
}