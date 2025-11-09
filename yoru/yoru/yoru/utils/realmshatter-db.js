const users = new Map();

export function getUser(userId) {
  if (!users.has(userId)) {
    users.set(userId, createNewUser(userId));
  }
  return users.get(userId);
}

export function createNewUser(userId) {
  return {
    userId,
    legacy: null,
    level: 1,
    xp: 0,
    emotionXP: 0,
    
    luminite: 500,
    astralShards: 0,
    fractureKeys: 3,
    
    stamina: 100,
    lastStaminaRegen: Date.now(),
    
    hp: 100,
    maxHp: 100,
    attack: 10,
    defense: 10,
    breakChance: 0,
    breakDamage: 1.2,
    phaseChance: 0,
    fortuneFlux: 1.0,
    
    currentRealm: 1,
    
    weapons: [],
    armor: [],
    companions: [],
    equippedWeapon: null,
    equippedArmor: null,
    activeCompanion: null,
    
    inventory: {
      resources: {},
      relics: [],
      misc: []
    },
    
    craftingMaterials: {},
    
    pvp: {
      elo: 1000,
      wins: 0,
      losses: 0,
      rank: 'bronze'
    },
    
    fractureProgress: {
      highestCleared: 0,
      currentRun: null
    },
    
    cooldowns: {},
    
    story: {
      currentChapter: 1,
      completedQuests: []
    }
  };
}

export function updateUser(userId, updates) {
  const user = getUser(userId);
  Object.assign(user, updates);
  users.set(userId, user);
  return user;
}

export function regenStamina(userId) {
  const user = getUser(userId);
  const now = Date.now();
  const timePassed = now - user.lastStaminaRegen;
  const minutesPassed = timePassed / 60000;
  const staminaToRegen = Math.floor(minutesPassed);
  
  if (staminaToRegen > 0) {
    user.stamina = Math.min(user.stamina + staminaToRegen, 100);
    user.lastStaminaRegen = now;
    updateUser(userId, user);
  }
  
  return user.stamina;
}

export function calculateStats(userId) {
  const user = getUser(userId);
  let stats = {
    hp: 100 + (user.level * 20),
    attack: 10 + (user.level * 3),
    defense: 10 + (user.level * 3),
    breakChance: 0,
    breakDamage: 1.2,
    phaseChance: 0,
    fortuneFlux: 1.0
  };
  
  if (user.equippedWeapon) {
    stats.attack += user.equippedWeapon.attack;
    stats.breakChance += user.equippedWeapon.breakBonus || 0;
  }
  
  if (user.equippedArmor) {
    stats.defense += user.equippedArmor.defense;
    stats.hp += user.equippedArmor.hpBonus || 0;
    stats.phaseChance += user.equippedArmor.phaseBonus || 0;
  }
  
  if (user.activeCompanion) {
    const comp = user.activeCompanion;
    if (comp.passive.includes('Attack')) {
      const bonus = parseFloat(comp.passive.match(/\d+/)[0]) / 100;
      stats.attack *= (1 + bonus);
    }
    if (comp.passive.includes('Defense')) {
      const bonus = parseFloat(comp.passive.match(/\d+/)[0]) / 100;
      stats.defense *= (1 + bonus);
    }
    if (comp.passive.includes('HP')) {
      const bonus = parseFloat(comp.passive.match(/\d+/)[0]) / 100;
      stats.hp *= (1 + bonus);
    }
    if (comp.passive.includes('Phase')) {
      const bonus = parseFloat(comp.passive.match(/\d+/)[0]) / 100;
      stats.phaseChance += bonus;
    }
    if (comp.passive.includes('Break')) {
      const bonus = parseFloat(comp.passive.match(/\d+/)[0]) / 100;
      stats.breakChance += bonus;
    }
  }
  
  stats.breakChance = Math.min(stats.breakChance, 0.60);
  stats.phaseChance = Math.min(stats.phaseChance, 0.30);
  
  return stats;
}

export function addXP(userId, amount) {
  const user = getUser(userId);
  user.xp += amount;
  
  const xpNeeded = user.level * 100;
  if (user.xp >= xpNeeded) {
    user.level += 1;
    user.xp -= xpNeeded;
    updateUser(userId, user);
    return { leveledUp: true, newLevel: user.level };
  }
  
  updateUser(userId, user);
  return { leveledUp: false };
}

export function addEmotionXP(userId, amount) {
  const user = getUser(userId);
  user.emotionXP += amount;
  updateUser(userId, user);
}

export function addLuminite(userId, amount) {
  const user = getUser(userId);
  user.luminite += amount;
  updateUser(userId, user);
}

export function addAstralShards(userId, amount) {
  const user = getUser(userId);
  user.astralShards += amount;
  updateUser(userId, user);
}

export function addResource(userId, resourceId, amount) {
  const user = getUser(userId);
  if (!user.craftingMaterials[resourceId]) {
    user.craftingMaterials[resourceId] = 0;
  }
  user.craftingMaterials[resourceId] += amount;
  updateUser(userId, user);
}

export function addWeapon(userId, weapon) {
  const user = getUser(userId);
  user.weapons.push(weapon);
  updateUser(userId, user);
}

export function addArmor(userId, armor) {
  const user = getUser(userId);
  user.armor.push(armor);
  updateUser(userId, user);
}

export function addCompanion(userId, companion) {
  const user = getUser(userId);
  user.companions.push(companion);
  updateUser(userId, user);
}

export function getAllUsers() {
  return Array.from(users.values());
}
