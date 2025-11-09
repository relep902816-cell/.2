import { EmbedBuilder } from 'discord.js';
import { REALMSHATTER_COLORS, EMOJIS } from '../data/realmshatter-config.js';

export async function handleHelp(message) {
  const embed = new EmbedBuilder()
    .setColor(REALMSHATTER_COLORS.primary)
    .setTitle(`${EMOJIS.realm} RealmShatter - Command Guide`)
    .setDescription(
      `**Welcome to RealmShatter!**\n` +
      `A dark fantasy RPG where corrupted Fractures tear reality apart.\n\n` +
      `All commands work with both \`/slash\` and \`yoru\` prefix!`
    )
    .addFields(
      {
        name: '🎮 Core RPG Commands',
        value: 
          '`/start` - Begin your journey\n' +
          '`/profile` - View your stats and equipment\n' +
          '`/legacy` - Choose your class (Void Reaver, Aethermancer, etc.)\n' +
          '`/realms` - View all seven shattered realms\n' +
          '`/story` - Learn the lore of the Shattering',
        inline: false
      },
      {
        name: `${EMOJIS.realm} Exploration & Combat`,
        value:
          '`/expedition` - Explore realms for loot and combat (10 stamina)\n' +
          '`/forage` - Gather crafting resources (5 stamina)\n' +
          '`/inventory [weapons/armor/resources]` - View your items\n' +
          '`/equip <weapon/armor> <number>` - Equip gear',
        inline: false
      },
      {
        name: '📊 Resources & Currencies',
        value:
          `${EMOJIS.luminite} **Luminite** - Main currency\n` +
          `${EMOJIS.shard} **Astral Shards** - Rare crafting material\n` +
          `${EMOJIS.energy} **Stamina** - Regenerates 1 per minute (max 100)`,
        inline: false
      },
      {
        name: '💞 Social Actions',
        value: '**Interact with friends using anime GIFs!**',
        inline: false
      },
      {
        name: '💕 Affection (with @user)',
        value: '`kiss` `hug` `cuddle` `pat` `peck` `feed` `handhold` `handshake` `tickle` `wink`',
        inline: false
      },
      {
        name: '👊 Physical (with @user)',
        value: '`slap` `punch` `kick` `bonk` `bite` `poke` `shoot` `yeet` `dance` `highfive`',
        inline: false
      },
      {
        name: '😊 Solo Emotions',
        value: '`blush` `smile` `happy` `laugh` `cry` `pout` `angry` `smug` `bored` `yawn`',
        inline: false
      },
      {
        name: '🤔 Solo Reactions',
        value: '`think` `nod` `nope` `shrug` `facepalm` `lurk` `nom` `sleep` `run`',
        inline: false
      },
      {
        name: '👀 Other Actions',
        value: '`stare` `wave` `baka` `thumbsup`',
        inline: false
      },
      {
        name: '🌑 The Seven Realms',
        value:
          '**Progress through corrupted realms:**\n' +
          '🌲 **Whispering Woods** (Lv 1-5)\n' +
          '🌋 **Ashen Peaks** (Lv 6-15)\n' +
          '🌫️ **Void Marsh** (Lv 16-25)\n' +
          '💎 **Crystal Depths** (Lv 26-35)\n' +
          '❄️ **Frozen Vale** (Lv 36-50)\n' +
          '☁️ **Skybreak Ruins** (Lv 51-70)\n' +
          '🌑 **Eclipse Nexus** (Lv 71-100)\n' +
          '*Face the Eclipsed Monarch at the final realm...*',
        inline: false
      }
    )
    .setFooter({ text: 'RealmShatter v1.0 — Venture into the Fractures 🌑' })
    .setTimestamp();

  await message.channel.send({ embeds: [embed] });
}
