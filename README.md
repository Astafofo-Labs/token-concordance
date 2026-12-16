# token-concordance

Build a case-insensitive keyword index with source line numbers.

## Quick start

Use JavaScript on Node.js 24 on a Unix-like system. No third-party libraries are required.
Review the source before running locally.

```sh
node main.js < sample.txt
```

### Example input

```text
A cat. A dog!
Cat
```

### Expected JSON

```json
{
  "a": [
    1
  ],
  "cat": [
    1,
    2
  ],
  "dog": [
    1
  ]
}
```

## Input and output

ASCII text. LF or CRLF endings. Ignore the extra empty line after a final newline. Extract lowercase alphanumeric runs. Return object mapping each to distinct ascending line numbers starting at one. Read one dataset from standard input. Output one JSON value.
Object keys follow the example and cases.json. Positions are zero-based
unless stated otherwise. A zero-byte input must return exit code 2.

## Verification

Run `python3 -m unittest -v` with Python 3.11+ and the runtime above.
The tests use the 11 input/output pairs in cases.json and an empty input.


## Limits

For small in-memory examples. Input outside the format above is unsupported.
These examples check specific behaviors and cannot establish correctness for all data.
Generated with AI assistance through ASTAFOFO Forge.
