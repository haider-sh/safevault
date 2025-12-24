import { useEffect, useState } from "react";
import "../index.css";
import { ArchiveRestore, Share2, Trash } from "lucide-react";
import { format } from "date-fns";
import ItemDialog from "../components/ItemDialog";
import ShareDialog from "../components/ShareDialog";
import { Link } from "react-router-dom";
import Header from "../components/Header";

function Dashboard() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState("");
    const [selectedId, setSelectedId] = useState("");
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [showShareDialog, setShowShareDialog] = useState(false);

    useEffect(() => {
        async function getVaultItems() {
            const response = await fetch("https://safevault-backend.onrender.com/vault", {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
            const { items, success, message } = await response.json();

            if (!success) {
                setError(message);
                return;
            }
            setError("");
            setItems(items);
        }
        getVaultItems();
    }, []);

    async function archiveItem(id) {
        const response = await fetch(`https://safevault-backend.onrender.com/vault/${id}/archive`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        const { success, message } = await response.json();

        if (!success) {
            console.log(message);
            return;
        }

        setItems(items => items.map(item => {
            if (item.id === id) {
                return { ...item, is_deleted: 1 };
            }
            return item;
        }));
    }

    async function restoreItem(id) {
        const response = await fetch(`https://safevault-backend.onrender.com/vault/${id}/restore`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        const { success, message } = await response.json();

        if (!success) {
            console.log(message);
            return;
        }

        setItems(items => items.map(item => {
            if (item.id === id) {
                return { ...item, is_deleted: 0 };
            }
            return item;
        }));
    }

    function showSharePopup(id) {
        setSelectedId(id);
        setShowShareDialog(true);
    }

    return (
        <div className="flex flex-col w-full flex-1 overflow-y-auto text-(--color-text) gap-2 bg-(--color-bg) items-center">
            <Header />
            <div className="w-full border-b-1 border-dotted border-(--color-border)"></div>
            <div className="flex w-full gap-5 p-6 justify-between">
                <div className="flex basis-1/2 justify-end text-[24px] font-semibold">Dashboard</div>
                <div className="flex basis-1/2 justify-end">
                    <button onClick={() => setShowCreateDialog(!showCreateDialog)} className="bg-(--color-button) font-semibold text-(--color-button-text) rounded-full px-5 hover:cursor-pointer hover:bg-(--color-text-secondary)">New Vault Item</button>
                </div>
            </div>
            {
                showCreateDialog &&
                <ItemDialog setShowPopup={setShowCreateDialog} setItems={setItems} />
            }
            {
                showShareDialog &&
                <ShareDialog id={selectedId} setShowPopup={setShowShareDialog} />
            }
            {
                (!error && items.length) ?
                    (
                        <div className="flex w-full flex-1 flex-col">
                            <div className="flex w-full items-center justify-center font-semibold text-[18px]">
                                <div className="flex justify-center p-3 basis-1/10 border-1 border-r-0 border-(--color-border) box-border grow-0 items-center">No.</div>
                                <div className="flex justify-center p-3 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">Title</div>
                                <div className="flex justify-center p-3 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">Created At</div>
                                <div className="flex justify-center p-3 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">Status</div>
                                <div className="flex justify-center p-3 basis-1/5 border-1 border-(--color-border) box-border items-center">Actions</div>
                            </div>
                            {
                                items.map((item, idx) => (
                                    <div className="flex w-full items-center justify-center text-[16px]">
                                        <div className="flex justify-center p-3 basis-1/10 border-1 border-r-0 border-(--color-border) box-border grow-0 items-center">{idx + 1}.</div>
                                        <div className="flex justify-center p-3 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">
                                            <Link to={`/items/${item.id}`}>{item.title}</Link>
                                        </div>
                                        <div className="flex justify-center p-3 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">{format(item.created_at, "PPpp")}</div>
                                        <div className="flex justify-center basis-1/5 grow-0 p-3 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">
                                            {item.is_deleted ? "Archived" : "Active"}
                                        </div>
                                        <div className="flex justify-center gap-5 p-3 basis-1/5 border-1 border-(--color-border) box-border items-center">
                                            {
                                                !item.is_deleted &&
                                                <button onClick={() => showSharePopup(item.id)} className="hover:cursor-pointer">
                                                    <Share2 />
                                                </button>
                                            }
                                            <button onClick={() => item.is_deleted ? restoreItem(item.id) : archiveItem(item.id)} className="hover:cursor-pointer">
                                                {
                                                    !item.is_deleted ?
                                                        <Trash /> :
                                                        <ArchiveRestore />
                                                }
                                            </button>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    ) : error ?
                        <div className="flex flex-1 justify-center w-full text-[20px] font-semibold">{error}</div> :
                        <div className="flex flex-1 justify-center w-full text-[20px] font-semibold">Loading...</div>
            }
        </div>
    )
}

export default Dashboard;
