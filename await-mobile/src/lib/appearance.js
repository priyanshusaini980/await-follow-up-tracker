// Version 4 adopts the white-and-green workspace once for existing installs.
const THEME_VERSION = 4;

function resolveDarkAppearance(preferences = {}) {
  return preferences?.themeVersion === THEME_VERSION && Boolean(preferences.dark);
}

module.exports = { THEME_VERSION, resolveDarkAppearance };
