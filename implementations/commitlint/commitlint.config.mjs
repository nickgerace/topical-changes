// Notice: tested with version `UNRELEASED`
// https://github.com/nickgerace/topical-changes

const actionLabels = new Set(["fix", "feat", "chore"]);
const headerPattern = /^([^:\s]+): [^\r\n]*\S[^\r\n]*$/u;
const trailerPattern = /^[ \t]*(?:[a-z0-9-]+|breaking change)[ \t]*:/i;
const coAuthorTrailerPattern = /^[ \t]*co-authored-by[ \t]*:/i;

function hasCoAuthorTrailer(description) {
  const lastContent = description.findLastIndex((line) => /\S/u.test(line));
  const trailerStart = description
    .slice(0, lastContent)
    .findLastIndex((line) => !/\S/u.test(line)) + 1;
  const trailers = description.slice(trailerStart, lastContent + 1);

  return (
    trailerPattern.test(trailers[0] ?? "") &&
    trailers.every((line) => trailerPattern.test(line) || /^[ \t]/.test(line)) &&
    trailers.some((line) => coAuthorTrailerPattern.test(line))
  );
}

function validateDescription({ raw }) {
  const [header = "", separator, ...description] = raw.split(/\r?\n/);
  const match = header.match(headerPattern);
  if (!match) {
    return [false, "header must have the format '<subject>: <title>'"];
  }

  const [, subject] = match;
  if (actionLabels.has(subject.toLowerCase())) {
    return [false, "subject must name a domain or topic"];
  }

  if ([...header].length > 50) {
    return [false, "header must be 50 characters or fewer"];
  }

  if (separator !== "") {
    return [false, "a blank line must separate the header and description"];
  }

  if (!description.some((line) => /\S/u.test(line))) {
    return [false, "the description must be non-empty"];
  }

  const longLine = description.findIndex((line) => [...line].length > 72);
  if (longLine !== -1) {
    return [false, `line ${longLine + 3} must be 72 characters or fewer`];
  }

  if (hasCoAuthorTrailer(description)) {
    return [false, "commit message must not contain co-author trailers"];
  }

  return [true];
}

export default {
  defaultIgnores: false,
  plugins: [{ rules: { "topical-changes": validateDescription } }],
  rules: { "topical-changes": [2, "always"] },
};
