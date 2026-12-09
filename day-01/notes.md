# 📒 Day 01 · Notes

**Lessons:** Section 1 (Welcome) + Section 2 (JavaScript Fundamentals – Part 1), up to *Strings and Template Literals*

## 🧠 Key ideas

### What is JavaScript?
- A high-level, dynamic language that runs in the browser and on the server (Node.js).
- HTML = content, CSS = style, JS = behavior.
- Linked to HTML with `<script src="script.js"></script>` at the end of `<body>`.

### Values and variables
- A **value** is a piece of data; a **variable** is a named box that stores it.
- Names: `camelCase`, can't start with a number, no reserved words.
- Constants that never change are often written in UPPER_CASE (`PI`).

### let, const and var
| Keyword | Reassign? | Scope    | When to use              |
| ------- | :-------: | -------- | ------------------------ |
| `const` |    ❌     | block    | default choice           |
| `let`   |    ✅     | block    | value changes later      |
| `var`   |    ✅     | function | old code only — avoid it |

### Data types
- 7 primitives: `number`, `string`, `boolean`, `undefined`, `null`, `symbol`, `bigint`.
- Arrays, objects and functions are **objects**.
- `typeof null` returns `'object'` — a historical bug in JS.
- **Dynamic typing:** the type belongs to the value, so a variable can hold a number now and a string later.

### Operators
- Math: `+ - * / ** %` (`%` gives the remainder).
- Assignment: `= += -= *= /= ++ --`.
- Comparison: `> < >= <=` → always return `true` or `false`.
- `+` also joins strings.

### Operator precedence
- Order: `( )` → `**` → `* / %` → `+ -` → comparisons → `=`.
- Math runs left → right; assignment runs right → left (`a = b = 10`).
- When in doubt, use parentheses — or check the MDN precedence table.

### Strings and template literals
- Template literals use backticks: `` `I'm ${firstName}` ``.
- Any expression can go inside `${}`.
- Multi-line strings work without `\n`.
- Use normal quotes for plain text, backticks when you need `${}`.

## 🔧 Mistakes I made → how I fixed them
- **CHALLENGE #1:** I mixed the two test data sets (John's height 1.76 m instead of 1.95 m), so the result was the wrong way round. Fixed by checking the test data again.
- **BONUS:** I forgot `markHigherBMI`. A comparison like `a > b` already gives a boolean, so I just stored it in a variable.
- **Exercise:** I created the variables but didn't log them or explain the `const`/`let` choice.
