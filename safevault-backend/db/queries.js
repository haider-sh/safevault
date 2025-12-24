import { PrismaClient } from "../generated/index.js";
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from "dotenv";

dotenv.config("../.env");

const adapter = new PrismaPg({
    connectionString: process.env.CLOUD_DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

async function getUserById(id) {
    const user = await prisma.user.findFirst({
        where: {
            id: id
        },
        select: {
            id: true,
            username: true,
        }
    });

    return user;
}

async function getUserByUsername(username) {
    const user = await prisma.user.findFirst({
        where: {
            username: username
        },
        select: {
            id: true,
            username: true,
            password: true
        }
    });

    return user;
}

async function createNewUser(id, username, password) {
    const user = await prisma.user.create({
        data: {
            id: id,
            username: username,
            password: password,
        }
    });

    return user;
}

async function getItems(user_id) {
    const items = await prisma.vaultItem.findMany({
        where: {
            user_id
        },
        omit: {
            content: true
        }
    });

    return items;
}

async function getItemById(id) {
    const item = await prisma.vaultItem.findFirst({
        where: {
            id
        }
    });

    return item;
}

async function createNewItem(id, title, content, user_id) {
    const item = await prisma.vaultItem.create({
        data: {
            id,
            title,
            content,
            user_id
        }
    });

    return item;
}

async function createNewLink(id, expires_at, link, view_limit, password, item_id) {
    const shareLink = await prisma.shareableLink.create({
        data: {
            id,
            expires_at,
            link,
            view_limit,
            view_count: 0,
            password,
            item_id
        }
    });

    return shareLink;
}

async function getLinkById(id) {
    const item = await prisma.shareableLink.findFirst({
        where: {
            id
        }
    });

    return item;
}

async function updateLinkViewCount(id, count) {
    const result = await prisma.shareableLink.update({
        data: {
            view_count: count
        },
        where: {
            id
        }
    });

    return result;
}

async function changeItemStatus(id, is_deleted) {
    const item = await prisma.vaultItem.update({
        data: {
            is_deleted
        },
        where: {
            id
        }
    });

    return item;
}

async function getItemAuditLogs(item_id) {
    const logs = await prisma.auditLogs.findMany({
        where: {
            item_id
        },
        include: {
            link: true
        }
    });

    return logs;
}

async function createAuditLog(id, link_id, item_id, status, source_ip) {
    const auditLog = await prisma.auditLogs.create({
        data: {
            id,
            link_id,
            item_id,
            status,
            source_ip
        }
    });

    return auditLog;
}

export {
    getUserByUsername,
    getUserById,
    createNewUser,
    getItems,
    getItemById,
    createNewItem,
    changeItemStatus,
    createNewLink,
    getLinkById,
    getItemAuditLogs,
    createAuditLog,
    updateLinkViewCount
}