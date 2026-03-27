const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const planets = [
  { name: 'Mars', color: '#ff4d4d', icon: 'mars' },
  { name: 'Saturn', color: '#f0c040', icon: 'saturn' },
  { name: 'Neptune', color: '#4d94ff', icon: 'neptune' },
  { name: 'Jupiter', color: '#ff9f43', icon: 'jupiter' },
  { name: 'Andromeda', color: '#a855f7', icon: 'galaxy' },
  { name: 'Nebula', color: '#00d4ff', icon: 'nebula' },
];

async function main() {
  console.log('🌍 Seeding planets...');

  for (const planet of planets) {
    await prisma.planet.upsert({
      where: { name: planet.name },
      update: {},
      create: planet,
    });
  }

  console.log('✅ Seed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
