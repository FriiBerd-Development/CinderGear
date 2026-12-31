# Source this file: gives `retry <command...>` (5 tries, growing pause) and `upload_assets <tag> <files...>`.
# GitHub's release API now and then answers HTTP 500/502 for no reason; one hiccup must not fail a whole release.
retry() {
  local n=1 max=5
  until "$@"; do
    if [ "$n" -ge "$max" ]; then echo "::error::failed after $max tries: $*"; return 1; fi
    echo "Try $n failed, waiting $((n*15))s: $*"; sleep $((n*15)); n=$((n+1))
  done
}
# Uploads one file at a time; if replacing in place keeps failing, removes the old asset and uploads fresh.
upload_one() {
  local tag="$1" f="$2" name
  name=$(basename "$f")
  gh release upload "$tag" "$f" --clobber && return 0
  sleep 10
  gh release delete-asset "$tag" "$name" --yes 2>/dev/null || true
  gh release upload "$tag" "$f" --clobber
}
upload_assets() {
  local tag="$1"; shift
  local f
  for f in "$@"; do retry upload_one "$tag" "$f" || return 1; done
}
