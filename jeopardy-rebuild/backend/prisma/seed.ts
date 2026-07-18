import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@jeopardy.com' },
    update: {},
    create: {
      email: 'admin@jeopardy.com',
      passwordHash: adminPassword,
      displayName: 'Admin',
      isAdmin: true,
      canPublishPublic: true,
    },
  });
  console.log('Created admin user:', admin.email);

  // Create demo user
  const demoPassword = await bcrypt.hash('demo123', 10);
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@jeopardy.com' },
    update: {},
    create: {
      email: 'demo@jeopardy.com',
      passwordHash: demoPassword,
      displayName: 'Demo User',
      canPublishPublic: true,
    },
  });
  console.log('Created demo user:', demoUser.email);

  // Create a sample game
  const sampleGame = await prisma.game.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: 'Sample Jeopardy Game',
      description: 'A sample game to demonstrate the application',
      ownerId: demoUser.id,
      isPublic: true,
      categories: {
        create: [
          {
            name: 'Science',
            displayOrder: 1,
            questions: {
              create: [
                { clueText: 'This planet is known as the Red Planet', answer: 'What is Mars?', pointValue: 100 },
                { clueText: 'The chemical symbol for water', answer: 'What is H2O?', pointValue: 200 },
                { clueText: 'The force that keeps us on the ground', answer: 'What is gravity?', pointValue: 300 },
                { clueText: 'The speed of light in a vacuum (approximately)', answer: 'What is 300,000 km/s?', pointValue: 400 },
                { clueText: 'The powerhouse of the cell', answer: 'What is the mitochondria?', pointValue: 500, isDailyDouble: true },
              ],
            },
          },
          {
            name: 'History',
            displayOrder: 2,
            questions: {
              create: [
                { clueText: 'Year the Declaration of Independence was signed', answer: 'What is 1776?', pointValue: 100 },
                { clueText: 'The first President of the United States', answer: 'Who is George Washington?', pointValue: 200 },
                { clueText: 'The ancient civilization that built the pyramids', answer: 'What is Egypt?', pointValue: 300 },
                { clueText: 'The war that lasted from 1939 to 1945', answer: 'What is World War II?', pointValue: 400 },
                { clueText: 'The ship that brought the Pilgrims to America', answer: 'What is the Mayflower?', pointValue: 500 },
              ],
            },
          },
          {
            name: 'Geography',
            displayOrder: 3,
            questions: {
              create: [
                { clueText: 'The largest ocean on Earth', answer: 'What is the Pacific Ocean?', pointValue: 100 },
                { clueText: 'The longest river in the world', answer: 'What is the Nile?', pointValue: 200 },
                { clueText: 'The capital of France', answer: 'What is Paris?', pointValue: 300 },
                { clueText: 'The smallest country in the world', answer: 'What is Vatican City?', pointValue: 400 },
                { clueText: 'The tallest mountain in the world', answer: 'What is Mount Everest?', pointValue: 500 },
              ],
            },
          },
          {
            name: 'Pop Culture',
            displayOrder: 4,
            questions: {
              create: [
                { clueText: 'The boy wizard created by J.K. Rowling', answer: 'Who is Harry Potter?', pointValue: 100 },
                { clueText: 'The streaming service that produced Stranger Things', answer: 'What is Netflix?', pointValue: 200 },
                { clueText: 'The superhero known as the Dark Knight', answer: 'Who is Batman?', pointValue: 300 },
                { clueText: 'The band that sang "Bohemian Rhapsody"', answer: 'Who is Queen?', pointValue: 400 },
                { clueText: 'The fictional continent in Game of Thrones', answer: 'What is Westeros?', pointValue: 500 },
              ],
            },
          },
          {
            name: 'Sports',
            displayOrder: 5,
            questions: {
              create: [
                { clueText: 'The number of players on a basketball team', answer: 'What is 5?', pointValue: 100 },
                { clueText: 'The sport where you can hit a home run', answer: 'What is baseball?', pointValue: 200 },
                { clueText: 'The country that hosted the 2016 Summer Olympics', answer: 'What is Brazil?', pointValue: 300 },
                { clueText: 'The most Grand Slam titles in tennis (male)', answer: 'Who is Novak Djokovic?', pointValue: 400 },
                { clueText: 'The only team to go 16-0 in NFL regular season', answer: 'Who are the New England Patriots?', pointValue: 500 },
              ],
            },
          },
          {
            name: 'Technology',
            displayOrder: 6,
            questions: {
              create: [
                { clueText: 'The company that created the iPhone', answer: 'What is Apple?', pointValue: 100 },
                { clueText: 'HTML stands for this', answer: 'What is HyperText Markup Language?', pointValue: 200 },
                { clueText: 'The founder of Microsoft', answer: 'Who is Bill Gates?', pointValue: 300 },
                { clueText: 'The programming language named after a coffee', answer: 'What is Java?', pointValue: 400 },
                { clueText: 'The year the World Wide Web was invented', answer: 'What is 1989?', pointValue: 500, isDailyDouble: true },
              ],
            },
          },
        ],
      },
    },
  });
  console.log('Created sample game:', sampleGame.title);

  // Make admin and demo users friends
  await prisma.friendship.upsert({
    where: {
      requesterId_addresseeId: {
        requesterId: admin.id,
        addresseeId: demoUser.id,
      },
    },
    update: {},
    create: {
      requesterId: admin.id,
      addresseeId: demoUser.id,
      status: 'ACCEPTED',
    },
  });
  console.log('Created friendship between admin and demo user');

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
