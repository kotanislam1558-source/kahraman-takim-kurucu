// Kişisel kural: öğrenci numarasının son hanesi 2 -> kapasite 3, ağırlıklı stat defense.
export const TEAM_CAPACITY = 3;
export const WEIGHTED_STAT = 'defense';

// Takım Puanı = takımın dört stat toplamı + ağırlıklı statın toplamı
export function calculateScore(team) {
  let statTotal = 0;
  let bonus = 0;

  team.forEach((character) => {
    const { power, defense, magic, speed } = character.stats;
    statTotal += power + defense + magic + speed;
    bonus += character.stats[WEIGHTED_STAT];
  });

  return { statTotal, bonus, total: statTotal + bonus };
}
