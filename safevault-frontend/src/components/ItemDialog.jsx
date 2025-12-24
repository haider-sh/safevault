import { X } from "lucide-react";
import { useState } from "react";

function ItemDialog({ setShowPopup, setItems }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    async function createItem(e) {
        e.preventDefault();
        const response = await fetch("https://safevault-backend.onrender.com/vault", {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            method: "POST",
            body: JSON.stringify({ title, content })
        });

        const { item, success, message } = await response.json();

        if (!success) {
            console.log(message);
            return;
        }
        setItems(items => [item, ...items]);
        setShowPopup(false);
    }

    return (
        <div className="fixed inset-0 bg-white/30 z-40 w-full">
            <form className="flex flex-col gap-2 w-full">
                <div className="flex flex-col items-start gap-5 p-4 w-2/5 flex-1 h-min absolute inset-1 bg-(--color-bg) z-50 text-(--color-text) rounded-[20px] m-auto shadow-[0_0_10px_1px_#5D5D5D]">
                    <div className="flex w-full justify-between items-center">
                        <div className="flex basis-1/2 shrink-0 gap-2 items-center">
                            <button onClick={() => setShowPopup(false)} className="text-[20px] p-2 mr-2 justify-center flex rounded-full cursor-pointer hover:bg-(--color-accent-hover)">
                                <X />
                            </button>
                            <div className="font-semibold text-[18px]">Create Vault Item</div>
                        </div>
                        <div className="flex basis-1/2 w-full grow-0 justify-end">
                            <button onClick={createItem} className="text-[16px] text-(--color-bg) p-1 px-3 bg-[#fff] justify-center flex rounded-[30px] cursor-pointer hover:bg-(--color-text)">
                                Create
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) ">
                        <label htmlFor="username">Title:</label>
                        <input
                            className="text-[16px] text-(--color-text) outline-none"
                            name="name"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            type="text"
                        />
                    </div>
                    <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) ">
                        <label htmlFor="username">Content:</label>
                        <textarea
                            className="text-[16px] text-(--color-text) outline-none resize-none"
                            name="name"
                            value={content}
                            onChange={e => setContent(e.target.value)}
                            type="text"
                        />
                    </div>
                </div>
            </form>
        </div>
    );
}

export default ItemDialog
