import { PrismaClient, Prisma } from '../src/generated/prisma';

const prisma = new PrismaClient();
const userData: Prisma.UserCreateInput[] = [
  {
    name: 'Alice',
    email: 'alice@prisma.io',
    posts: {
      create: [
        {
          title: 'Join the prisma discord',
          content: 'https://pros.ly/discord',
          published: true,
        },
        {
          title: 'Join on Youtube',
          content: 'https://pros.ly/youtube',
        },
      ],
    },
  },
  {
    name: 'Bob',
    email: 'bob@prisma.io',
    posts: {
      create: [
        {
          title: 'Follow prisma on twitter',
          content: ' https://www.twitter.com/prisma',
          published: true,
        },
      ],
    },
  },
];

async function main() {
  console.log('Insertando usuarios en Neon...');
  for (const u of userData) {
    await prisma.user.create({ data: u });
  }
}

main()
  .then(async () => {
    console.log('Seed completado');
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
