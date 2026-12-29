/**
 * Rob's official F1 Fantasy columns on formula1.com, newest first. The site
 * only ever links to them: no text or pictures are copied here. To add one,
 * put a new line at the top.
 */
export interface Formula1Article {
  /** The race or races it covers. */
  title: string
  flags: string[]
  /** The date Formula 1 published it. */
  date: string
  url: string
}

const A = 'https://www.formula1.com/en/latest/article/f1-fantasy-strategist-'

const row = (date: string, flags: string, title: string, path: string): Formula1Article =>
  ({ date, flags: flags.split(' '), title, url: A + path })

export const FORMULA1_ARTICLES: Formula1Article[] = [
  row('2026-11-19', 'us qa', 'Las Vegas and Qatar Grands Prix', 'preview-the-williams-mini-league-and-what-you-need-to-know-for-las-vegas-and-qatar.6hHYy6ckLb4oqMNCVPbRul'),
  row('2026-10-21', 'us mx br', 'United States, Mexico City and São Paulo Grands Prix', 'preview-the-alpine-mini-league-and-what-you-need-to-know-for-the-us-mexico-and-brazil.5PalKAaeXaGqR6yYGvubuO'),
  row('2026-09-22', 'az my sg', 'Azerbaijan, Bahrain and Singapore Grands Prix', 'preview-your-guide-to-the-azerbaijan-bahrain-and-singapore-triple-header.NwohuVqzxV2nIP8cnVqy2'),
  row('2026-09-02', 'it es', 'Italian and Spanish Grands Prix', 'preview-what-you-need-to-know-for-the-italian-and-spanish-grands-prix.1BrDMFVfHdjo1Ty4oriX8D'),
  row('2026-08-19', 'nl', 'Dutch Grand Prix', 'preview-what-you-need-to-know-for-the-dutch-grand-prix.2bBlmguc36rYcXurzQcz2O'),
  row('2026-07-15', 'be hu', 'Belgian and Hungarian Grands Prix', 'preview-what-you-need-to-know-for-the-belgian-and-hungarian-grands-prix.6KUph3KadF4Ml3gczCnxB'),
  row('2026-06-24', 'at gb', 'Austrian and British Grands Prix', 'preview-what-you-need-to-know-for-the-austrian-and-british-grands-prix.7yYgbG8H68QiUuaLs02QKs'),
  row('2026-06-03', 'mc es', 'Monaco and Barcelona-Catalunya Grands Prix', 'preview-what-you-need-to-know-for-the-monaco-and-barcelona-catalunya-grands-prix.2Q1j6PTR4f1hxUnpayeRBN'),
  row('2026-04-29', 'us ca', 'Miami and Canadian Grands Prix', 'preview-kimi-antonellis-league-and-what-you-need-to-know-for-miami-and-canada.1QBfWcUFoYXr0pHNgLA5Z2'),
  row('2026-03-12', 'cn jp', 'Chinese and Japanese Grands Prix', 'preview-the-mclaren-mini-league-and-what-you-need-to.6ZavXlTg6eT3GQOsvJ8Dax'),
  row('2026-03-04', 'au', 'Australian Grand Prix', 'preview-what-you-need-to-know-ahead-of-the-australian.2jUBPzbfbMUyXzxxLETJus'),
  row('2025-12-04', 'ae', 'Abu Dhabi Grand Prix', 'selection-whats-the-best-line-up-for-the-abu-dhabi.7fpt25Zd9ZTbZnOBYTIlvf'),
  row('2025-11-26', 'qa', 'Qatar Grand Prix', 'selection-whats-the-best-line-up-for-the-qatar-grand.1oWiQJ75GGZn4BZQBvZrKx'),
  row('2025-11-19', 'us', 'Las Vegas Grand Prix', 'selection-whats-the-best-line-up-for-the-las-vegas.grYcyp91KINIIr9q3nR4p'),
  row('2025-11-05', 'br', 'São Paulo Grand Prix', 'selection-whats-the-best-line-up-for-the-sao-paulo.5iBaOioKVUJso06B2tvwkz'),
  row('2025-10-22', 'mx', 'Mexico City Grand Prix', 'selection-whats-the-best-line-up-for-the-mexico-city.1XYKDN97QBHxLjQEeFxJ1n'),
  row('2025-10-15', 'us', 'United States Grand Prix', 'selection-whats-the-best-line-up-for-the-united-states.2mZcKkB9pimvQDXYCR2Jt4'),
  row('2025-10-01', 'sg', 'Singapore Grand Prix', 'selection-whats-the-best-line-up-for-the-singapore.5apHP8b81BDHsNpurxkYDL'),
  row('2025-09-17', 'az', 'Azerbaijan Grand Prix', 'selection-whats-the-best-line-up-for-the-azerbaijan.6ekqxCwGUqBv5mCtJitXiM'),
  row('2025-09-03', 'it', 'Italian Grand Prix', 'selection-whats-the-best-line-up-for-the-italian-grand.2kx9oDl5tZK3IK99DQQMR3'),
  row('2025-08-27', 'nl', 'Dutch Grand Prix', 'selection-whats-the-best-line-up-for-the-dutch-grand.4ILrhLxHVzGZhR3IY4S7rJ'),
  row('2025-07-30', 'hu', 'Hungarian Grand Prix', 'selection-whats-the-best-line-up-for-the-hungarian.4MQk6GP7Ya2TPplltDpO0k'),
  row('2025-07-23', 'be', 'Belgian Grand Prix', 'selection-whats-the-best-line-up-for-the-belgian-grand.1AQq04FkOwJnN13qhlqJyp'),
  row('2025-07-02', 'gb', 'British Grand Prix', 'selection-whats-the-best-line-up-for-the-british-grand.alBKMPSXk54fQyiKdv6tt'),
  row('2025-06-25', 'at', 'Austrian Grand Prix', 'selection-whats-the-best-line-up-for-the-austrian.14VkX0Sv1zrEQoAHMwni65'),
  row('2025-06-11', 'ca', 'Canadian Grand Prix', 'selection-whats-the-best-line-up-for-the-canadian.inHruelw40ik1QCjEatnt'),
  row('2025-05-28', 'es', 'Spanish Grand Prix', 'selection-whats-the-best-line-up-for-the-2025-spanish.1iibj0MhfA8U76gyDWAmwq'),
  row('2025-05-22', 'mc', 'Monaco Grand Prix', 'selection-whats-the-best-line-up-for-the-2025-monaco.61uN8oj0CKXKUr0e26Jet0'),
  row('2025-05-15', 'it', 'Emilia-Romagna Grand Prix', 'selection-whats-the-best-line-up-for-the-emilia.7Gg1gPL2NcP4QhhiKahOBP'),
  row('2025-05-01', 'us', 'Miami Grand Prix', 'selection-whats-the-best-line-up-for-the-miami-grand.1kUwX64kVy4DfHEVABHEqD'),
  row('2025-04-17', 'sa', 'Saudi Arabian Grand Prix', 'selection-whats-the-best-line-up-for-the-saudi-arabian.4SSyid745gJ9PxVOIYXK5J'),
  row('2025-04-10', 'bh', 'Bahrain Grand Prix', 'selection-whats-the-best-line-up-for-the-bahrain-grand.2xHzG7Tar2YXyCsJDYH3p7'),
  row('2025-04-03', 'jp', 'Japanese Grand Prix', 'selection-whats-the-best-line-up-for-the-japanese.1X3cZPCvHo2jRZY1RfPksl'),
  row('2025-03-21', 'cn', 'Chinese Grand Prix', 'selection-whats-the-best-line-up-for-the-chinese-grand.7d6p6DMdGQ7MRX6vwBlN8s'),
  row('2025-03-13', 'au', 'Australian Grand Prix', 'selection-what-are-the-best-picks-for-the-australian.69YVqFO1PL9E5wSO3LfdxQ'),
]
