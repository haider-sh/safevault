import { v4 as uuidv4 } from "uuid";
import { changeItemStatus, createAuditLog, createNewItem, createNewLink, getItemAuditLogs, getItemById, getItems, getLinkById, updateLinkViewCount } from "../db/queries.js";
import { compareAsc } from "date-fns";

function convertToLocalTime(timestamp) {
    const date = new Date(timestamp);

    const options = {
        timeZone: 'Asia/Karachi',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    };

    const formatted = new Intl.DateTimeFormat('en-US', options).format(date);
    console.log(formatted);
    return formatted;

}

async function getVaultItems(req, res) {
    try {
        const { id } = req.user;
        const items = await getItems(id);

        if (!items.length) {
            return res.status(400).json({
                success: false,
                message: "No items could be found."
            });
        }

        return res.status(200).json({
            success: true,
            items
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

async function createVaultItem(req, res) {
    try {
        const { id } = req.user;
        const { title, content } = req.body;

        const item = await createNewItem(uuidv4(), title, content, id);

        if (!item) {
            return res.status(400).json({
                success: false,
                message: "Couldn't create item."
            });
        }

        return res.status(200).json({
            success: true,
            item
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

async function createShareableLink(req, res) {
    try {
        const { id } = req.params;
        const { date, views, password } = req.body;

        const linkId = uuidv4();
        const link = await createNewLink(linkId, new Date(date).toISOString(), `https://safevault-backend.onrender.com/vault/share/${linkId}`, +views, password || null, id);

        if (!link) {
            return res.status(400).json({
                success: false,
                message: "Couldn't create link."
            });
        }

        return res.status(200).json({
            success: true,
            link
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

async function restoreItem(req, res) {
    try {
        const { id } = req.params;

        const item = await changeItemStatus(id, 0);

        if (!item) {
            return res.status(400).json({
                success: false,
                message: "Couldn't restore item."
            });
        }

        return res.status(200).json({
            success: true,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

async function archiveItem(req, res) {
    try {
        const { id } = req.params;

        const item = await changeItemStatus(id, 1);

        if (!item) {
            return res.status(400).json({
                success: false,
                message: "Couldn't archive item."
            });
        }

        return res.status(200).json({
            success: true,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

async function getAuditLogs(req, res) {
    try {
        const { id } = req.params;
        const item = await getItemById(id);
        const logs = await getItemAuditLogs(id);

        if (!item) {
            return res.status(400).json({
                success: false,
                message: "Couldn't get item details."
            });
        }

        return res.status(200).json({
            success: true,
            logs,
            item
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

async function getSharedItem(req, res) {
    try {
        const { id } = req.params;
        const link = await getLinkById(id);

        if (!link) {
            return res.status(400).json({
                success: false,
                message: "Invalid link."
            });
        }

        const validity = convertToLocalTime(link.expires_at);
        const currentDate = convertToLocalTime(new Date());

        if (compareAsc(currentDate, validity) === 1 || (link.view_count + 1) === link.view_limit ) {
            await createAuditLog(uuidv4(), link.id, link.item_id, "DENIED", req.ip);
            await updateLinkViewCount(link.id, link.view_count + 1);
            return res.status(400).json({
                success: false,
                message: "This link has expired."
            });
        }

        await updateLinkViewCount(link.id, link.view_count + 1);
        await createAuditLog(uuidv4(), link.id, link.item_id, "VIEWED", req.ip);

        console.log("redirecting...");
        return res.redirect(`https://safevault-frontend.onrender.com/items/${link.item_id}`);
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

export {
    getVaultItems,
    createVaultItem,
    createShareableLink,
    restoreItem,
    archiveItem,
    getAuditLogs,
    getSharedItem
}