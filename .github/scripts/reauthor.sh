#!/usr/bin/env bash
# Rewrites every commit on the current branch that isn't authored by OWNER_EMAIL.
# The original author is kept as a Co-authored-by trailer. Other commits keep their hash
# unless one of their ancestors was rewritten.
set -euo pipefail

export OWNER_NAME="albertoZurini"
export OWNER_EMAIL="alberto.zurini@gmail.com"
export FILTER_BRANCH_SQUELCH_WARNING=1

git filter-branch -f \
  --env-filter '
    ORIGINAL_AUTHOR=""
    if [ "$GIT_AUTHOR_EMAIL" != "$OWNER_EMAIL" ]; then
      ORIGINAL_AUTHOR="$GIT_AUTHOR_NAME <$GIT_AUTHOR_EMAIL>"
      export GIT_AUTHOR_NAME="$OWNER_NAME" GIT_AUTHOR_EMAIL="$OWNER_EMAIL"
      export GIT_COMMITTER_NAME="$OWNER_NAME" GIT_COMMITTER_EMAIL="$OWNER_EMAIL"
    fi
  ' \
  --msg-filter '
    if [ -n "$ORIGINAL_AUTHOR" ]; then
      git interpret-trailers --trailer "Co-authored-by: $ORIGINAL_AUTHOR"
    else
      cat
    fi
  ' \
  HEAD
