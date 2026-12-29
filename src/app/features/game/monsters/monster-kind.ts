export const MONSTER_KINDS = ['generic', 'skeleton', 'rat', 'spider', 'dragon'] as const;
export type MonsterKind = (typeof MONSTER_KINDS)[number];

export function monsterKindOf(type: string | null | undefined): MonsterKind
{
  return MONSTER_KINDS.find(kind => kind === type) ?? 'generic';
}
