import type { Volunteer, MatchResult, Need } from '../types';

/**
 * Match volunteers to a need based on skill overlap.
 * Returns top N matches sorted by match score (descending).
 */
export function matchVolunteers(
  need: Need,
  volunteers: Volunteer[],
  topN: number = 2
): MatchResult[] {
  const availableVolunteers = volunteers.filter(v => v.status === 'Available');

  const results: MatchResult[] = availableVolunteers.map(volunteer => {
    const matchedSkills = volunteer.skills.filter(skill =>
      need.required_skills.some(
        reqSkill => reqSkill.toLowerCase() === skill.toLowerCase()
      )
    );

    const matchScore =
      need.required_skills.length > 0
        ? Math.round((matchedSkills.length / need.required_skills.length) * 100)
        : 0;

    return { volunteer, matchedSkills, matchScore };
  });

  return results
    .filter(r => r.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, topN);
}
