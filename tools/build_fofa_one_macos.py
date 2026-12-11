#!/usr/bin/env python3
"""Build the FOFA One UI Mac app alongside the official Zwai installation."""

import argparse
import os
from pathlib import Path
import plistlib
import subprocess
import sys
import tempfile


ROOT = Path(__file__).resolve().parents[1]
BUNDLE_ID = "app.zwai.fofa-one-ui"


def run(*args, env=None):
    subprocess.run(args, cwd=ROOT, env=env, check=True)


def build(version):
    output = ROOT / "bin"
    destination = output / "FOFA One UI.app"
    profile = Path.home() / "Library/Application Support/FOFA One UI"
    output.mkdir(exist_ok=True)
    if destination.exists():
        with (destination / "Contents/Info.plist").open("rb") as stream:
            if plistlib.load(stream)["CFBundleIdentifier"] != BUNDLE_ID:
                raise SystemExit(f"The existing app at {destination} has a different identifier.")

    run("make", "frontend")
    with tempfile.TemporaryDirectory(prefix=".fofa-ui-", dir=output) as name:
        stage = Path(name)
        env = os.environ.copy()
        env["GOFLAGS"] = (env.get("GOFLAGS", "") + " -trimpath").strip()
        run("go", "run", "./internal/desktop/pack", "-version", version, "-o", str(stage), env=env)
        archive, = stage.glob("zwai-*-darwin-*.zip")
        run("ditto", "-xk", str(archive), str(stage))
        candidate = stage / "zwai.app"
        contents = candidate / "Contents"
        info = contents / "Info.plist"
        with info.open("rb") as stream:
            plist = plistlib.load(stream)
        plist.update(CFBundleIdentifier=BUNDLE_ID, CFBundleName="FOFA One UI", CFBundleDisplayName="FOFA One UI")
        plist.setdefault("LSEnvironment", {})["ZWAI_HOME"] = str(profile)
        with info.open("wb") as stream:
            plistlib.dump(plist, stream, sort_keys=False)
        # Use the reference app mark for the Finder icon as well as the home screen.
        iconset = stage / "FOFAOne.iconset"
        iconset.mkdir()
        mark = ROOT / "frontend/src/assets/fofa-one/mark.png"
        for size in (16, 32, 128, 256, 512):
            for factor, suffix in ((1, ""), (2, "@2x")):
                pixels = str(size * factor)
                path = iconset / f"icon_{size}x{size}{suffix}.png"
                run("sips", "-z", pixels, pixels, str(mark), "--out", str(path))
        run("iconutil", "-c", "icns", str(iconset), "-o", str(contents / "Resources/AppIcon.icns"))
        run("codesign", "--force", "--sign", "-", "--identifier", BUNDLE_ID, str(candidate))
        run("codesign", "--verify", "--strict", "--deep", str(candidate))
        profile.mkdir(parents=True, exist_ok=True, mode=0o700)
        # Only seed the new, independent UI profile. Rebuilds preserve settings.
        try:
            with (profile / "config.yaml").open("x") as stream:
                stream.write("ui:\n  palette: fofa\n  locale: zh\n")
        except FileExistsError:
            pass
        previous = stage / "previous.app"
        if destination.exists():
            destination.rename(previous)
        try:
            candidate.rename(destination)
        except OSError:
            if previous.exists():
                previous.rename(destination)
            raise
    print(destination)


if __name__ == "__main__":
    if sys.platform != "darwin":
        raise SystemExit("This packaging command requires macOS.")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--version", help="Upstream release tag, for example v0.2.9.")
    options = parser.parse_args()
    tag = options.version or subprocess.check_output(
        ["git", "describe", "--tags", "--abbrev=0", "--match", "v[0-9]*"], cwd=ROOT, text=True,
    ).strip()
    build(tag.removeprefix("v"))
