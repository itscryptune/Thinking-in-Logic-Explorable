# Thinking in Logic
## Devlog

**Each Quotes below represent the work for one commit.**

> Set up the workspace. initialized git and set up the HTML and CSS, along with `.gitignore` and `.prettierrc`. Started with the question about how computers add numbers and made a simple page for it. 

> I added a small switch and a light. Clicking the switch changes the light and its On or Off label.

> I made the switch, wire, cell and bulb. Closing the switch completes the path and makes the wire and bulb light up. Use AI assistance for diagrams. 

> I moved the switch lesson into its own file. Added a reset button and saved the lesson state in local storage so the switch keeps its setting after a refresh.

> I added a second switch and two ways to connect them. In series both switches need to be closed. In parallel either one can complete the circuit. Used Ai to debug. 

> I added the AND gate and a truth table that fills in as the different switch combinations are tried. Added unit tests for the AND rule. Used AI assistance.

> I added OR, NOT, XOR and NAND. The gate lessons show how changing the same inputs can give different outputs. Extended the logic tests to cover the new gates.

> I added three mystery boxes. The reader can change the inputs, look at the output, and guess which gate is hidden inside each box. Used AI assistance. 

> I added puzzles where the reader chooses gates to make a circuit behave as expected. The table compares the circuit's output with the expected output for each input. Used AI assistance for puzzle.

> I added a binary counter and a half-adder lesson. XOR gives the sum bit and AND gives the carry bit, so adding 1 and 1 can be shown as 10 in binary.

> I added a calculator for two four-bit numbers. It shows how a carry moves from one column to the next. Added tests for the full adder and all 256 input pairs.

> I started the playground with a fixed circuit containing two switches, an XOR gate and a light. The circuit evaluator follows the connections to calculate the output.

> I added controls for placing and deleting parts and connecting wires. Added Undo and Redo for changes to the board. Used AI assistance.

> I added dragging so the parts can be moved around the board. Parts can also be moved with the arrow keys, and an entire drag can be undone in one step.

> I found a issue with the Reset button and fixed it. Reset now clears the undo and redo history as well as restoring the starting board. Old changes should no longer reappear after a reset.

> I added challenges with expected outputs. The playground checks the circuit against the goal for every input and lets the reader inspect the rows that do not match.

> I added a validator for board data. It checks the parts, positions, wires and input counts and rejects loops in the connections. Added tests for valid and invalid boards.

> I added Save and Load for circuits on the same device. Also added a share link that stores the circuit in the URL so another browser can open it. Also fixed the `package.json` missing dependency.

> I made the local and shared circuit loaders use the same validation. Invalid data leaves the current board unchanged. Movement and validation now use the same coordinate limits.

> I Moved circuit evaluation into board.js and the drawing code into editor-view.js. This leaves the main playground file to handle editing and user actions. Added a circuit evaluation test.

> I created `README.md`