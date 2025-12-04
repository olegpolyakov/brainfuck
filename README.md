# Brainfuck

A simple Brainfuck interpreter implemented in TypeScript. It reads Brainfuck
code and executes it, allowing for input and output operations.

Example program:

```bf
,>,[<.>-] -
```

## Instructions

| Instruction | Description                                                       |
| ----------- | ----------------------------------------------------------------- |
| >           | Move one cell to the right                                        |
| <           | Move one cell to the left                                         |
| +           | Increment current cell                                            |
| -           | Decrement current cell                                            |
| .           | Print ASCII value of the current cell                             |
| ,           | Read value for current cell                                       |
| [           | If the cell is zero, move to the corresponding closing bracket    |
| ]           | If the cell is nonzero, move to the corresponding opening bracket |

## Usage

```typescript
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import Brainfuck from "./src/brainfuck.ts";
import Node from "./platforms/node.ts";

await new Brainfuck(Node).run(",>,[<.>-]");
```
