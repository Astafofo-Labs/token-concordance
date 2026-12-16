import { readFileSync } from 'node:fs';

/**
 * Builds a case-insensitive keyword index from stdin.
 * Reads full input, processes lines, and returns a sorted line-number map.
 */
function buildIndex() {
  let input;
  try {
    input = readFileSync(0, 'utf8');
  } catch (err) {
    process.exit(1);
  }

  if (input.length === 0) {
    process.exit(2);
  }

  const lines = input.split(/\r?\n/);
  // Ignore extra empty line after final newline if it's just the EOF split
  if (lines.length > 0 && lines[lines.length - 1] === '') {
    lines.pop();
  }

  // Treat every token, including "constructor", as a data key.
  const index = Object.create(null);

  lines.forEach((line, indexZero) => {
    const lineNum = indexZero + 1;
    // Extract alphanumeric sequences (case-insensitive)
    const matches = line.toLowerCase().match(/[a-z0-9]+/g);

    if (matches) {
      const uniqueWords = new Set(matches);
      for (const word of uniqueWords) {
        if (!index[word]) {
          index[word] = [];
        }
        index[word].push(lineNum);
      }
    }
  });

  process.stdout.write(JSON.stringify(index));
}

buildIndex();
