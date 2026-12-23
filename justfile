fmt:
    npx prettier --write --prose-wrap always --print-width 100 "**/*.md"
    shfmt -w -i 2 implementations/*.sh

check:
    shellcheck implementations/*.sh
