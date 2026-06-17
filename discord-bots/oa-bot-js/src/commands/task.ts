import { SlashCommandBuilder } from "discord.js";
import { getUserLang } from "../modules/ethoculus/user.js";
import { getTranlation } from "../modules/ethoculus/langs.js";
import {
  langInteraction,
  initInteraction,
} from "../modules/ethoculus/interactions.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ethoculus")
    .setDescription("Help in the data collection of ethoculus"),
  async execute(interaction, client, commands, commandType) {
    var lang = await getUserLang(interaction.user.id);
    await interaction.deferReply();

    if (!lang) {
      await langInteraction(interaction);
    } else {
      var translation = await getTranlation(lang);
      await initInteraction(interaction, translation, lang);
      return;
    }
  },
};
