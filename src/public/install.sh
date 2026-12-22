#!/bin/sh
set -eu

main() {
  releases="${NULLSCRIPT_RELEASES:-https://github.com/nullscript-lang/nullscript/releases}"
  system="$(uname -s)"
  processor="$(uname -m)"

  case "$system" in
    Darwin) system=darwin ;;
    Linux) system=linux ;;
    *) stop "This script supports macOS and Linux. On Windows, run in PowerShell: irm https://nullscript.js.org/install.ps1 | iex" ;;
  esac
  case "$processor" in
    arm64 | aarch64) processor=arm64 ;;
    x86_64 | amd64) processor=x64 ;;
    *) stop "There is no ready-made file for $processor. Build it: https://nullscript.js.org/guide/installation#build-from-source" ;;
  esac
  if [ "$system" = darwin ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null || true)" = 1 ]; then
    processor=arm64
  fi

  file="nullscript-setup-$system-$processor"
  folder="$(mktemp -d)"
  trap 'rm -rf "$folder"' EXIT
  trap 'exit 1' HUP INT TERM

  fetch "$releases/latest/download/VERSION" "$folder/VERSION" ||
    stop "Could not reach the release server. Check your internet connection and try again."
  version="$(cat "$folder/VERSION")"
  case "$version" in
    *[!0-9.]* | "") stop "The release server gave an unexpected answer. Try again later." ;;
  esac

  echo "Downloading NullScript $version"
  fetch "$releases/download/v$version/SHA256SUMS" "$folder/SHA256SUMS" ||
    stop "Could not download the checksums."
  fetch "$releases/download/v$version/$file" "$folder/$file" ||
    stop "Could not download $file."

  expected="$(awk -v name="$file" '$2 == name { print $1 }' "$folder/SHA256SUMS")"
  if [ -z "$expected" ] || [ "$(checksum "$folder/$file")" != "$expected" ]; then
    stop "The download does not match its checksum, so nothing was installed. Try again."
  fi

  chmod +x "$folder/$file"
  "$folder/$file" setup "$@"
}

stop() {
  echo "$1" >&2
  exit 1
}

fetch() {
  if command -v curl >/dev/null 2>&1; then
    case "$1" in
      https://*) curl --proto '=https' --tlsv1.2 -fsSL --retry 3 -o "$2" "$1" ;;
      *) curl -fsSL -o "$2" "$1" ;;
    esac
  elif command -v wget >/dev/null 2>&1; then
    wget -q -O "$2" "$1"
  else
    stop "This needs curl or wget. Install one of them first."
  fi
}

checksum() {
  if command -v sha256sum >/dev/null 2>&1; then
    sha256sum "$1" | cut -d ' ' -f 1
  else
    shasum -a 256 "$1" | cut -d ' ' -f 1
  fi
}

main "$@"
