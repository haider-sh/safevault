import { X } from "lucide-react";
import { useState } from "react";

function ShareDialog({ id, setShowPopup }) {

    const [date, setDate] = useState("");
    const [views, setViews] = useState(0);
    const [password, setPassword] = useState("");
    const [accessLink, setAccessLink] = useState("");
    const [isShared, setIsShared] = useState(false);

    async function shareItem(e) {
        e.preventDefault();
        const response = await fetch(`https://safevault-backend.onrender.com/vault/${id}/share`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            method: "POST",
            body: JSON.stringify({ date, views, password })
        });

        const { link, success, message } = await response.json();

        if (!success) {
            console.log(message);
            return;
        }

        setIsShared(true);
        setAccessLink(link.link);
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
                            <div className="font-semibold text-[18px]">Share Vault Item</div>
                        </div>
                        <div className="flex basis-1/2 w-full grow-0 justify-end">
                            {
                                !isShared && 
                                <button onClick={shareItem} className="text-[16px] text-(--color-bg) p-1 px-3 bg-[#fff] justify-center flex rounded-[30px] cursor-pointer hover:bg-(--color-text)">
                                Share
                            </button>
                            }
                        </div>
                    </div>
                    {
                        !isShared ?
                            <>
                                <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) ">
                                    <label htmlFor="username">Expires At:</label>
                                    <input
                                        className="text-[16px] text-(--color-text) outline-none"
                                        name="name"
                                        value={date}
                                        onChange={e => setDate(e.target.value)}
                                        type="date"
                                    />
                                </div>
                                <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) ">
                                    <label htmlFor="username">Views Limit:</label>
                                    <input
                                        className="text-[16px] text-(--color-text) outline-none resize-none"
                                        name="name"
                                        value={views}
                                        onChange={e => setViews(e.target.value)}
                                        type="number"
                                    />
                                </div>
                                <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) ">
                                    <label htmlFor="username">Access Password (optional):</label>
                                    <input
                                        className="text-[16px] text-(--color-text) outline-none resize-none"
                                        name="name"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        type="text"
                                    />
                                </div>
                            </> :
                            <div className="flex flex-col border-1 border-dotted border-(--color-border) w-full p-2 rounded-[5px] text-[16px] text-(--color-text) ">
                                <div>Access Link:</div>
                                <div className="text-[16px] text-(--color-text) outline-none resize-none"
                                >{accessLink}</div>
                            </div>
                    }
                </div>
            </form>
        </div>
    )
}

export default ShareDialog;
