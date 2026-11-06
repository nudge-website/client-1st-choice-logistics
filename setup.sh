#!/usr/bin/env bash
# Put the studio in place, then hand over to its own setup.
#
# This repository holds one client. The pipeline that works on it lives in the
# studio repository, cloned into studio/ and reached through the symlinks at the
# root, so every path the stage skills use (clients/<slug>/..., vendor/..., 
# scripts/...) resolves from here exactly as it does in the studio itself.
#
# studio/ is not a submodule and is not tracked. A submodule would pin a version
# of the agent per client, which is the opposite of what is wanted: a change to
# the pipeline should reach every client with a pull.
set -eu
cd "$(dirname "$0")"
STUDIO_URL="${STUDIO_URL:-https://github.com/nudge-website/claude-website-builder.git}"

if [ -d studio/.git ]; then
  echo "studio: updating"
  git -C studio pull --ff-only
else
  echo "studio: cloning"
  git clone --quiet --recurse-submodules=no "$STUDIO_URL" studio
fi
# vendor is the knowledge every stage reads; brand renders the client report.
# No clients: this repository is the client.
git -C studio submodule update --init --recursive --quiet vendor brand

# node_modules belongs beside package.json, which is in studio/: node resolves a
# script's imports from its real path, not from the symlink it was reached by.
# studio's setup.sh works this out too; doing it here keeps the message honest
# when that script reports what it installed.

echo
exec bash scripts/setup.sh
