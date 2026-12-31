#!/usr/bin/env bash
set -euo pipefail

readonly change_limit=10000

usage() {
  cat <<HELP
usage: ${0##*/} [options]

  -a, --alphabetical  Sort by subject from A to Z
  -r, --reverse       Invert the sort
  -u, --unlimited     Count all changes rather than the first
                      $change_limit in 'jj log' order
  -h, --help          Print help
HELP
}

alphabetical=false
reverse=false
unlimited=false
parse_option() {
  case "$1" in
  -a | --alphabetical) alphabetical=true ;;
  -r | --reverse) reverse=true ;;
  -u | --unlimited) unlimited=true ;;
  -h | --help)
    usage
    exit 0
    ;;
  *)
    usage >&2
    exit 2
    ;;
  esac
}

for option in "$@"; do
  case "$option" in
  -[!-]?*)
    for ((i = 1; i < ${#option}; i++)); do
      parse_option "-${option:i:1}"
    done
    ;;
  *) parse_option "$option" ;;
  esac
done

if $alphabetical; then
  if $reverse; then
    keys=("-k2,2r")
  else
    keys=("-k2,2")
  fi
elif $reverse; then
  keys=("-k1,1n" "-k2,2")
else
  keys=("-k1,1nr" "-k2,2")
fi

log_args=(--ignore-working-copy --color=never --no-graph --revision='all()')
if ! $unlimited; then
  log_args+=(--limit="$change_limit")
fi

jj log "${log_args[@]}" --template='description.first_line() ++ "\n"' |
  awk -F: '
    /^[^:[:space:]]+: .*[^[:space:]]/ {
      if (++counts[$1] > maximum)
        maximum = counts[$1]
    }
    END {
      for (subject in counts)
        printf "%*d  %s\n", length(maximum), counts[subject], subject
    }
  ' |
  LC_ALL=C sort "${keys[@]}"
