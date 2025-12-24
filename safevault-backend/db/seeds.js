import { faker } from '@faker-js/faker';
import { PrismaClient } from '../generated/index.js';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from "dotenv";

dotenv.config("../.env");

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

const id = () => faker.string.uuid()

function generateUsers(count = 10) {
    return Array.from({ length: count }).map(() => ({
        id: id(),
        username: faker.internet.username(),
        password: faker.internet.password(),
        created_at: faker.date.past()
    }))
}

function generateVaultItems(users, itemsPerUser = 5) {
    const items = []

    for (const user of users) {
        for (let i = 0; i < itemsPerUser; i++) {
            items.push({
                id: id(),
                user_id: user.id,
                title: faker.lorem.words(3),
                content: faker.lorem.paragraph(),
                created_at: faker.date.recent()
            })
        }
    }

    return items
}

function generateShareableLinks(vaultItems, maxPerItem = 3) {
    const links = []

    for (const item of vaultItems) {
        const count = faker.number.int({ min: 1, max: maxPerItem })

        for (let i = 0; i < count; i++) {
            links.push({
                id: id(),
                item_id: item.id,
                password: faker.datatype.boolean()
                    ? faker.internet.password()
                    : null,
                link: faker.internet.url(),
                expires_at: faker.date.future(),
                view_limit: faker.number.int({ min: 5, max: 100 }),
                view_count: faker.number.int({ min: 0, max: 5 })
            })
        }
    }

    return links
}

function generateAuditLogs(vaultItems, links, logsPerLink = 5) {
    const logs = []

    for (const link of links) {
        const item = vaultItems.find(i => i.id === link.item_id)

        for (let i = 0; i < logsPerLink; i++) {
            logs.push({
                id: id(),
                item_id: item.id,
                link_id: link.id,
                source_ip: faker.internet.ip(),
                status: faker.helpers.arrayElement([
                    'VIEWED',
                    'DENIED',
                ]),
                created_at: faker.date.past({ years: 2 })
            })
        }
    }

    return logs;
}

async function seed() {
    console.log('Seeding database...')

    const users = generateUsers(5);
    await prisma.user.createMany({ data: users })

    const vaultItems = generateVaultItems([{id: "655de3d1-7dbc-4e4b-bbf1-f1867961d6ab", username: "mathwhore"}, ...users], 4)
    await prisma.vaultItem.createMany({ data: vaultItems })

    const links = generateShareableLinks(vaultItems, 2)
    await prisma.shareableLink.createMany({ data: links })

    const auditLogs = generateAuditLogs(vaultItems, links, 3)
    await prisma.auditLogs.createMany({ data: auditLogs })

    console.log('Seeding complete')
}

seed()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })