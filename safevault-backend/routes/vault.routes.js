import { Router } from "express";
import { getVaultItems, createVaultItem, createShareableLink, restoreItem, archiveItem, getAuditLogs, getSharedItem } from "../controllers/vault.controller.js";
import passport from "../config/auth.config.js";

const router = Router();

router.post("/", passport.authenticate("jwt", {session: false}), createVaultItem);
router.post("/:id/share", passport.authenticate("jwt", {session: false}), createShareableLink);
router.post("/:id/restore", passport.authenticate("jwt", {session: false}), restoreItem);
router.post("/:id/archive", passport.authenticate("jwt", {session: false}), archiveItem);

router.get("/", passport.authenticate("jwt", {session: false}), getVaultItems);
router.get("/:id/logs", passport.authenticate("jwt", {session: false}), getAuditLogs);
router.get("/share/:id", getSharedItem);

export default router;  