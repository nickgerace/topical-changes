prepare: fmt check test

fmt:
    npx prettier --write --prose-wrap always --print-width 100 "**/*.md"
    shfmt -w -i 2 implementations/**/*.sh

check:
    shellcheck implementations/**/*.sh

test:
    npx -y -p @commitlint/cli node --test implementations/commitlint/commitlint.test.mjs

bump-version $NEW:
    #!/usr/bin/env bash
    set -euo pipefail
    CALVER='[0-9]{4}\.[0-9]{1,2}\.[0-9]{1,2}'
    if [[ ! $NEW =~ ^$CALVER$ ]]; then
      echo "expected version in CalVer format" >&2
      exit 1
    fi
    VERSION="UNRELEASED|$CALVER"
    PATTERN="\`($VERSION)\`"
    SED_ARGS=(-i)
    if ! sed --version >/dev/null 2>&1; then
      SED_ARGS=(-i '')
    fi
    rg --hidden -g '!.git' -g '!.jj' -l0 "$PATTERN" . |
      xargs -0 -r sed -E "${SED_ARGS[@]}" "s/$PATTERN/\`$NEW\`/g"
    sed -E "${SED_ARGS[@]}" "s/(secondaryLabel=)($VERSION)&/\1$NEW\&/" README.md docs/badge.md
