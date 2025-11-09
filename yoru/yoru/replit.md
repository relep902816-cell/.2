# RealmShatter - Discord Dark Fantasy RPG Bot

## Overview

RealmShatter is a Discord bot that combines 44 anime-themed social interactions with a comprehensive dark fantasy RPG system. Players explore seven corrupted realms, collect legendary loot, upgrade equipment, and face the Eclipsed Monarch in an epic dark fantasy adventure.

The core experience revolves around exploring corrupted realms, collecting loot, upgrading equipment, and interacting with other players through both social anime actions and turn-based RPG mechanics.

## Recent Changes (November 9, 2025)

**Major RPG System Implementation:**
- Replaced simple game mechanics with full RealmShatter RPG system per GDD v5
- Implemented SQLite persistent database for player data, weapons, armor, companions, and crafting materials
- Created 7 progressive realms (Whispering Woods → Eclipse Nexus)
- Built 5 Legacy classes with unique bonuses and passive abilities
- Implemented expedition system with combat simulation and dynamic loot generation
- Added forage system for resource gathering
- Created dark fantasy embed system matching the game's aesthetic
- Kept all 44 social anime GIF commands intact
- Dual command support: both `/slash` and `yoru` prefix work for all commands

## System Architecture

### Core Technologies
- **Runtime**: Node.js with ES modules
- **Discord Framework**: Discord.js v14
- **Database**: Better-sqlite3 for persistent SQLite storage (WAL mode)
- **API Integration**: node-fetch v3 for anime GIF APIs (nekos.best and waifu.pics)

### Command System Architecture

**Dual Command Support**:
- Slash commands (`/command`) - Modern Discord interaction system
- Text commands (`yoru command`) - Classic prefix-based commands
- Mock message adapter pattern to unify slash and text command handling
- 53 total commands: 10 RPG commands + 44 social actions - 1 removed = 53

**Command Categories**:
1. **Social Actions** (44 commands) - Anime GIF interactions with 5-second cooldowns
2. **RPG Core** - Start, profile, legacy selection, realms, story
3. **RPG Exploration** - Expeditions and resource foraging with stamina costs
4. **RPG Inventory** - Equipment management and viewing

### Data Storage - SQLite Database

**Persistent Storage** (survives bot restarts):
- Database file: `yoru/data/realmshatter.db`
- WAL (Write-Ahead Logging) mode for performance
- Tables: users, weapons, armor, companions, crafting_materials, cooldowns

**User Data Structure**:
```javascript
{
  userId, legacy, level, xp, emotionXP,
  luminite, astralShards, fractureKeys,
  stamina, lastStaminaRegen,
  currentRealm,
  pvpElo, pvpWins, pvpLosses,
  storyChapter,
  weapons[], armor[], companions[],
  equippedWeapon, equippedArmor, activeCompanion,
  craftingMaterials{}
}
```

### Game Systems

**RPG Mechanics**:
- **Legacies (Classes)**: 
  - Void Reaver (shadow assassin - +10% atk, +8% break, +5% phase)
  - Aethermancer (magic burst - +12% break dmg, +10% fortune flux)
  - Dread Sentinel (tank - +20% HP, +15% def)
  - Starborn Ranger (precision - +8% break, +10% expedition loot)
  - Chrono Guardian (support - +5% HP/break/phase, heal after combat)

- **Realms**: 7 progressive zones with level requirements
  1. Whispering Woods (Lv 1-5)
  2. Ashen Peaks (Lv 6-15)
  3. Void Marsh (Lv 16-25)
  4. Crystal Depths (Lv 26-35)
  5. Frozen Vale (Lv 36-50)
  6. Skybreak Ruins (Lv 51-70)
  7. Eclipse Nexus (Lv 71-100)

- **Combat Stats**: HP, Attack, Defense, Break Chance, Break Damage, Phase Chance, Fortune Flux
  - HP = 100 + Level × 20
  - Attack = 10 + Level × 3 + weapon bonuses
  - Defense = 10 + Level × 3 + armor bonuses
  - Break Chance capped at 60%, Phase Chance capped at 30%

- **Stamina System**: 
  - Regenerates 1 per minute, max 100
  - Expedition costs 10 stamina
  - Forage costs 5 stamina

- **Loot Generation**: 
  - Dynamic weapon/armor with 7 rarity tiers (Common → Celestial)
  - Rarity multipliers: Common 1.0x, Uncommon 1.15x, Rare 1.30x, Epic 1.50x, Legendary 1.80x, Mythic 2.10x, Celestial 2.40x
  - Weapon categories: Shadowblade, Aether Staff, Rift Dagger, Astral Bow, Celestial Cleaver, Dark Grimoire, Sigil Spear
  - Higher level players and higher realm IDs increase legendary+ drop rates

**Economy**:
- **Luminite**: Primary currency for purchases and upgrades
- **Astral Shards**: Rare crafting material (5% drop chance on expeditions)
- **Fracture Keys**: Special dungeon access (not yet implemented)
- **Stamina**: Action resource that regenerates over time

**Progression**:
- XP-based leveling (formula: level × 100 per level)
- Emotion XP from social interactions
- Equipment with level scaling and stat bonuses
- Realm progression unlocked by player level
- New realms unlock at levels 6, 16, 26, 36, 51, 71

### GIF Integration (Social Commands)

**API Strategy**:
- Primary: nekos.best API
- Fallback: waifu.pics API
- Two-tier fallback ensures high availability
- Generic cyber-themed text messages if both APIs fail
- No caching to avoid stale data

### Modular File Organization

**RPG Command Modules**:
- `rpg-core.js` - Start, profile, legacy, realms, story
- `rpg-expedition.js` - Exploration with combat and loot
- `rpg-inventory.js` - Equipment viewing and management
- `rpg-help.js` - Comprehensive help documentation
- `slashHandlers.js` - Slash command routing and mock message creation

**Social Command Module**:
- `social.js` - All 44 anime interaction commands (preserved from original)

**Utility Modules**:
- `rpg-database.js` - SQLite persistent storage with user management
- `realmshatter-embeds.js` - Dark fantasy Discord embed templates
- `loot-generator.js` - Dynamic equipment generation with rarity scaling
- `getGif.js` - Anime GIF API client with fallback
- `cooldowns.js` - Command cooldown tracking (original system)

**Configuration**:
- `config.js` - Original colors, emojis, cooldowns (for social commands)
- `data/realmshatter-config.js` - Realms, legacies, resources, rarities, weapon categories, companion families, fracture tiers, PvP ranks

### Color Scheme

**Dark Fantasy Aesthetic (RPG Commands)**:
- Primary: Purple (#9D4EDD)
- Secondary: Cyan (#00D9FF)
- Crimson: Pink (#FF006E)
- Success: Bright green (#06FFA5)
- Error: Hot pink (#FF0054)
- Dark: Deep blue-black (#1a1a2e)
- Void: Navy (#16213e)
- Ether: Deep blue (#0f3460)

**Social commands maintain the original cyberpunk neon aesthetic**

## External Dependencies

**npm Packages**:
- `discord.js` ^14.14.1 - Discord bot framework
- `better-sqlite3` ^12.4.1 - SQLite database for persistent storage
- `node-fetch` ^3.3.2 - HTTP client for GIF APIs

**External APIs**:
- nekos.best API v2 (https://nekos.best/api/v2/) - Primary anime GIF source
- waifu.pics API (https://api.waifu.pics/sfw/) - Fallback anime GIF source

**No Authentication Required**: Both GIF APIs are free and public, no API keys needed

## Environment Setup

**Required Environment Variable**:
- `DISCORD_BOT_TOKEN` - Your Discord bot token from Discord Developer Portal

**Required Intents** (in Discord Developer Portal):
- Message Content Intent (for reading `yoru` prefix commands)
- Server Members Intent (optional, for better user interactions)

## Command List

### RPG Commands
- `/start` - Begin your journey in RealmShatter
- `/profile` - View stats, level, equipment, and resources
- `/legacy` - Choose your Legacy (class) for unique bonuses
- `/realms` - View the seven shattered realms
- `/story` - Learn the lore of the Shattering
- `/expedition` - Explore realms for loot and combat (10 stamina)
- `/forage` - Gather crafting resources (5 stamina)
- `/inventory [weapons/armor/resources]` - View your items
- `/equip <weapon/armor> <number>` - Equip gear from inventory
- `/help` - Show all available commands

### Social Commands (44 total)
All work with both `/slash` and `yoru` prefix:
- **Affection**: kiss, hug, cuddle, pat, peck, feed, handhold, handshake, tickle, wink
- **Physical**: slap, punch, kick, bonk, bite, poke, shoot, yeet, dance, highfive
- **Solo Emotions**: blush, smile, happy, laugh, cry, pout, angry, smug, bored, yawn
- **Solo Reactions**: think, nod, nope, shrug, facepalm, lurk, nom, sleep, run
- **Other**: stare, wave, baka, thumbsup

## Features Not Yet Implemented

Based on GDD v5, these systems are configured but not yet implemented:
- **Companions**: Summon, train, and bond with powerful companions
- **Fractures (Dungeons)**: 7-tier dungeon system (F1-F7) with guaranteed loot
- **PvP System**: Competitive duels with 7 rank tiers (Bronze → Eternal)
- **Rift Trials**: Casino-style games (Rift Flip, Ether Roll, Shadow Slots)
- **Weapon/Armor Upgrades**: Level up equipment (Lv 1-20)
- **Crafting System**: Use resources to create items
- **Boss Encounters**: Special enemies including Eclipsed Monarch final boss
- **Market/Shop**: Buy and sell equipment
- **Advanced Combat**: Full damage calculation with Break mechanics

These systems have database tables and config data ready for future implementation.

## User Preferences

- Wants dark fantasy aesthetic for RPG content
- Prefers both male and female character GIFs for social commands
- Likes OwO-style social interactions combined with deep RPG mechanics
- Wants both slash commands and prefix commands for accessibility
