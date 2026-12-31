#!/usr/bin/env bash
set -euo pipefail

# Notice: tested with version `UNRELEASED`
# https://github.com/nickgerace/topical-changes

PREFIX="[topical-changes]"

fail() {
  printf '%s %s\n' "$PREFIX" "$1" >&2
  exit 1
}

if [[ $# -gt 1 ]]; then
  printf '%s usage: %s <optional-revision>\n' "$PREFIX" "$0" >&2
  exit 2
fi

if [[ $(locale charmap) != UTF-8 ]]; then
  for utf8_locale in C.UTF-8 C.utf8 en_US.UTF-8 en_US.utf8 UTF-8; do
    if [[ $(LC_ALL="$utf8_locale" locale charmap 2>/dev/null) == UTF-8 ]]; then
      export LC_ALL="$utf8_locale"
      break
    fi
  done
fi

revision=${1:-@}
if command -v jj >/dev/null 2>&1 && jj root >/dev/null 2>&1; then
  revision_id=$(jj log --color=never --no-graph --revision="$revision" --template='commit_id ++ "\n"')
  if [[ -z $revision_id || $revision_id == *$'\n'* ]]; then
    fail "must select exactly one revision"
  fi
  message=$(jj log --color=never --no-graph --revision="$revision_id" --template='description')
elif command -v git >/dev/null 2>&1 && git rev-parse --git-dir >/dev/null 2>&1; then
  revision_id=$(git rev-parse --verify --end-of-options "${revision}^{commit}")
  message=$(git show --no-patch --no-show-signature --format=%B "$revision_id" --)
else
  fail "run this script inside a jj or git repository"
fi

header_pattern='^[^:[:space:]]+: .*[^[:space:]].*$'
{
  IFS= read -r header
  if [[ ! $header =~ $header_pattern ]]; then
    fail "header must have the format '<subject>: <title>'"
  fi
  if [[ ${#header} -gt 50 ]]; then
    fail "header must be 50 characters or fewer"
  fi

  if ! IFS= read -r separator || [[ -n $separator ]]; then
    fail "a blank line must separate the header and description"
  fi

  line_number=2
  has_description=false
  while IFS= read -r line; do
    line_number=$((line_number + 1))
    if [[ ${#line} -gt 72 ]]; then
      fail "line $line_number of the change description must be 72 characters or fewer"
    fi
    if [[ $line =~ [^[:space:]] ]]; then
      has_description=true
    fi
  done

  if [[ $has_description == false ]]; then
    fail "the description must be non-empty"
  fi
} <<<"$message"

printf '%s the change description passes the specification\n' "$PREFIX"
