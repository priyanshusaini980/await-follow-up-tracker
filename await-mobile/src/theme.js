// The welcome screen keeps its warm cream finish.
export const welcomePalette = {
    bg: '#F3EDDF', card: '#FFFAF0', ink: '#193D2C', muted: '#526451',
    line: '#D6CFBC', accent: '#2B5E41', accentSoft: '#DFE8D7',
    green: '#286344', greenSoft: '#DDEAD7', amber: '#815018', amberSoft: '#F3E3C6',
    red: '#A13D32', redSoft: '#F3DCD3', navy: '#214D35', subCard: '#EAE4D5',
    button: '#24543A', buttonInk: '#FFF8E9',
    heroInk: '#F8F1DF', heroMuted: '#C5D4B9', heroAccent: '#A8CE97',
};

// The workspace uses brighter surfaces so records and controls stay distinct.
export const palettes = {
  light: {
    ...welcomePalette,
    bg: '#F3F7F1', card: '#FFFFFF', ink: '#173C29', muted: '#506657',
    line: '#D0DDD0', accent: '#276343', accentSoft: '#DDECDD',
    green: '#276343', greenSoft: '#DCECDD', subCard: '#E8F1E6',
    button: '#23583A', buttonInk: '#FFFFFF',
  },
  dark: {
    bg: '#14251C', card: '#1B3024', ink: '#F5EEDC', muted: '#B5C4AB',
    line: '#38523F', accent: '#A7CB93', accentSoft: '#2A4432',
    green: '#B2D6A1', greenSoft: '#284635', amber: '#E8B77D', amberSoft: '#493923',
    red: '#F1A496', redSoft: '#4D3029', navy: '#B5D4A3', subCard: '#233A2B',
    button: '#A7CB93', buttonInk: '#17291D',
    heroInk: '#F8F1DF', heroMuted: '#C5D4B9', heroAccent: '#A8CE97',
  },
};
