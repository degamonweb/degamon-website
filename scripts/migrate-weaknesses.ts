// scripts/migrate-weaknesses.ts
import "dotenv/config";
import prisma from "@/lib/prisma";
import { degamonData } from "../lib/degamonData";

async function main() {
  console.log("Starting script to migrate weaknesses data...");

  // 1. Get all element names and their IDs
  const elements = await prisma.elements.findMany();
  const elementNameToIdMap = new Map<string, number>();
  elements.forEach((element) => {
    elementNameToIdMap.set(element.name.toLowerCase(), element.id);
  });

  console.log(`Found ${elementNameToIdMap.size} elements in the database.`);

  // 2. Iterate through the source data
  for (const monsterData of degamonData) {
    // Find the monster in the database
    const monsterInDb = await prisma.monsters.findFirst({
      where: { number: monsterData.number },
    });

    if (!monsterInDb) {
      console.warn(
        `- Monster with number ${monsterData.number} (${monsterData.name}) not found in DB. Skipping.`
      );
      continue;
    }

    if (
      !monsterData.weaknessElement ||
      monsterData.weaknessElement.length === 0
    ) {
      console.log(
        `- Monster ${monsterData.name} has no weaknesses to migrate. Skipping.`
      );
      continue;
    }

    // 3. Find the IDs of the weakness elements
    const weaknessElementIds = monsterData.weaknessElement
      .map((weaknessName) => {
        const id = elementNameToIdMap.get(weaknessName.toLowerCase());
        if (!id) {
          console.warn(
            `  - Weakness element '${weaknessName}' for monster '${monsterData.name}' not found in elements map. Skipping this weakness.`
          );
          return null;
        }
        return { id };
      })
      .filter((item): item is { id: number } => item !== null);

    if (weaknessElementIds.length === 0) {
      console.log(`- Could not map any weakness for ${monsterData.name}.`);
      continue;
    }

    // 4. Connect the weaknesses to the monster
    try {
      await prisma.monsters.update({
        where: { id: monsterInDb.id },
        data: {
          weaknesses: {
            connect: weaknessElementIds,
          },
        },
      });
      console.log(
        `✅ Successfully migrated weaknesses for ${monsterData.name}`
      );
    } catch (error) {
      console.error(
        `❌ Failed to update weaknesses for ${monsterData.name}`,
        error
      );
    }
  }

  console.log("Finished migration script.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
