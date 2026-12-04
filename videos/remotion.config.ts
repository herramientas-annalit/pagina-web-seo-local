/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// En el entorno cloud de Claude Code la red bloquea la descarga del navegador de Remotion.
// Si existe el Chromium preinstalado, se usa ese; en cualquier otra máquina Remotion usa el suyo.
import fs from "node:fs";
const PREINSTALLED_CHROME =
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
if (fs.existsSync(PREINSTALLED_CHROME)) {
  Config.setBrowserExecutable(PREINSTALLED_CHROME);
}
