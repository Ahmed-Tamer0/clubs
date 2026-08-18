import { Club, Team } from '../types';

/**
 * Normalizes text for robust Arabic and English string comparison
 */
export function normalizeText(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    // Normalize Arabic diacritics and letters
    .replace(/[\u064B-\u065F]/g, '') // remove Arabic vowels/tashkeel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/^نادي\s+/, '')
    .replace(/\s+fc$/i, '')
    .replace(/\s+sc$/i, '')
    .replace(/^al[-_\s]+/i, '') // remove "Al-" or "Al " prefix
    .replace(/^ال/, '') // remove Arabic "ال" prefix
    .replace(/[^a-z0-9\u0600-\u06FF]/gi, '') // remove punctuation & symbols
    .trim();
}

/**
 * Calculates string similarity ratio between 0 and 1
 */
export function stringSimilarity(str1: string, str2: string): number {
  const s1 = normalizeText(str1);
  const s2 = normalizeText(str2);
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 1.0;
  if (s1.includes(s2) || s2.includes(s1)) return 0.85;

  // Simple Levenshtein distance check
  const track = Array(s2.length + 1)
    .fill(null)
    .map(() => Array(s1.length + 1).fill(null));

  for (let i = 0; i <= s1.length; i += 1) track[0][i] = i;
  for (let j = 0; j <= s2.length; j += 1) track[j][0] = j;

  for (let j = 1; j <= s2.length; j += 1) {
    for (let i = 1; i <= s1.length; i += 1) {
      const indicator = s1[i - 1] === s2[j - 1] ? 0 : 1;
      track[j][i] = Math.min(
        track[j][i - 1] + 1, // deletion
        track[j - 1][i] + 1, // insertion
        track[j - 1][i - 1] + indicator // substitution
      );
    }
  }

  const distance = track[s2.length][s1.length];
  const maxLength = Math.max(s1.length, s2.length);
  return 1 - distance / maxLength;
}

export interface MatchClubResult {
  club: Club | null;
  confidence: number;
}

/**
 * Searches given string against managed clubs and their configured aliases
 */
export function matchClub(text: string, clubs: Club[]): MatchClubResult {
  const normInput = normalizeText(text);
  if (!normInput) return { club: null, confidence: 0 };

  let bestMatch: Club | null = null;
  let highestScore = 0;

  for (const club of clubs) {
    if (!club.active) continue;

    // Check main club name
    const mainScore = stringSimilarity(text, club.name);
    if (mainScore > highestScore) {
      highestScore = mainScore;
      bestMatch = club;
    }

    // Check aliases
    for (const alias of club.aliases || []) {
      const aliasScore = stringSimilarity(text, alias);
      if (aliasScore > highestScore) {
        highestScore = aliasScore;
        bestMatch = club;
      }
    }
  }

  // Threshold check
  if (highestScore >= 0.6) {
    return { club: bestMatch, confidence: highestScore };
  }

  return { club: null, confidence: 0 };
}

export interface MatchTeamResult {
  team: Team | null;
  categoryName: string;
  confidence: boolean;
}

/**
 * Analyzes text/row to detect team category (First Team vs U16, U17, U19, U21, etc.)
 */
export function matchTeam(rowText: string, clubTeams: Team[]): MatchTeamResult {
  const text = rowText.toLowerCase();

  // Check youth patterns
  const youthMatch = text.match(/(u-?16|u-?17|u-?18|u-?19|u-?21|u16|u17|u18|u19|u21|تحت\s*16|تحت\s*17|تحت\s*18|تحت\s*19|تحت\s*21|الناشئين|الشباب|البراعم)/i);
  
  if (youthMatch) {
    const rawCategory = youthMatch[0].toUpperCase().replace('-', '');
    let matchedName = rawCategory;
    if (rawCategory.includes('16')) matchedName = 'U16';
    else if (rawCategory.includes('17')) matchedName = 'U17';
    else if (rawCategory.includes('18')) matchedName = 'U18';
    else if (rawCategory.includes('19')) matchedName = 'U19';
    else if (rawCategory.includes('21')) matchedName = 'U21';

    const foundTeam = clubTeams.find((t) => t.name.toLowerCase() === matchedName.toLowerCase());
    return {
      team: foundTeam || null,
      categoryName: matchedName,
      confidence: !!foundTeam,
    };
  }

  // Check First Team patterns
  if (
    text.includes('first') ||
    text.includes('senior') ||
    text.includes('الأول') ||
    text.includes('1st') ||
    text.includes('spl') ||
    text.includes('pro league')
  ) {
    const firstTeam = clubTeams.find((t) => t.name.toLowerCase().includes('first') || t.category === 'first_team');
    return {
      team: firstTeam || null,
      categoryName: 'First Team',
      confidence: !!firstTeam,
    };
  }

  // Fallback: If club has only 1 team, assume that team
  if (clubTeams.length === 1) {
    return {
      team: clubTeams[0],
      categoryName: clubTeams[0].name,
      confidence: true,
    };
  }

  // Default to First Team if available, but mark confidence false so confirmation prompt triggers!
  const defaultFirst = clubTeams.find((t) => t.category === 'first_team');
  return {
    team: defaultFirst || null,
    categoryName: defaultFirst?.name || 'First Team',
    confidence: false,
  };
}
