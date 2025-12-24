import { Eye, EyeOff } from "lucide-react"
import Header from "../components/Header"
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { format } from "date-fns";

function ItemPage() {

    const [logs, setLogs] = useState([]);
    const [item, setItem] = useState(null);
    const [content, setContent] = useState("**************");
    const [error, setError] = useState("");

    const { id } = useParams();

    useEffect(() => {
        async function getAuditLogs() {
            const response = await fetch(`https://safevault-backend.onrender.com/vault/${id}/logs`, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
            const { logs, item, success, message } = await response.json();

            if (!success) {
                setError(message);
                return;
            }

            if (!logs.length) {
                setError("No logs could be found.");
            }
            else setError("");
            setLogs(logs);
            setItem(item);
        }
        getAuditLogs();
    }, [id]);

    async function setItemContent() {
        setContent(content === "**************" ? item.content : "**************");
    }

    return (
        <div className="flex flex-col w-full text-(--color-text) flex-1 h-full overflow-y-auto gap-3 bg-(--color-bg) items-center">
            <Header />
            <div className="w-full border-b-1 border-dotted border-(--color-border)"></div>
            {
                item ?
                    <div className="flex w-full gap-5 p-6 justify-center">
                        <div className="flex w-5/10 gap-5 p-10 bg-(--color-bg-secondary) flex-col rounded-xl ">
                            <div className="flex w-full items-center justify-between">
                                <div className="flex basis-4/5 w-full font-bold text-[22px] ">{item.title}</div>
                                <div className="flex basis-1/5 text-[16px] ">{format(item.created_at, "PPpp")}</div>
                            </div>
                            <div className="flex w-min px-3 rounded-full text-(--color-bg) bg-(--color-accent) font-bold text-[16px] ">
                                {item.is_deleted ? "Archived" : "Active"}
                            </div>
                            <div className="flex gap-5 items-center">
                                <div className="flex text-[18px] ">
                                    {
                                        content
                                    }
                                </div>
                                <button className="hover:cursor-pointer" onClick={setItemContent}>
                                    {
                                        content === "**************" ?
                                            <Eye /> :
                                            <EyeOff />
                                    }
                                </button>
                            </div>
                        </div>
                    </div>
                    :
                    <div className="flex flex-1 justify-center w-full text-[20px] font-semibold">Loading vault item...</div>
            }
            <div className="w-full border-b-1 border-dotted border-(--color-border)"></div>
            <div className="flex flex-col gap-5 w-full items-center p-5">
                <div className="flex text-[20px] font-bold ">Audit Logs</div>
                {
                    (!error && logs.length) ?
                        (
                            <div className="flex w-full flex-1 flex-col">
                                <div className="grid grid-cols-7 w-full items-center justify-center font-semibold text-[18px]">
                                    <div className="flex justify-center p-3 basis-1/10 border-1 border-r-0 border-(--color-border) box-border grow-0 items-center">No.</div>
                                    <div className="flex justify-center p-3 col-start-2 col-end-4 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">Access Link</div>
                                    <div className="flex justify-center p-3 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">Accessed At</div>
                                    <div className="flex justify-center p-3 basis-1/5 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">Outcome</div>
                                    <div className="flex justify-center p-3 col-start-6 col-end-8 basis-1/4 border-1 shrink-0 grow-0 border-(--color-border) box-border items-center">Source IP</div>
                                </div>
                                {
                                    logs.map((log, idx) => (
                                        <div className="grid grid-cols-7 w-full items-center justify-center text-[16px]">
                                            <div className="flex justify-center p-3  border-1 border-r-0 border-(--color-border) box-border grow-0 items-center">{idx + 1}.</div>
                                            <div className="flex col-start-2 col-end-4 justify-center p-3 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">
                                                <Link to={log.link.link} target="blank">{log.link.link.length > 30 ? `${log.link.link.substr(0, 40)}...` : log.link.link}</Link>
                                            </div>
                                            <div className="flex justify-center p-3 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">{format(log.created_at, "Pp")}</div>
                                            <div className="flex justify-center grow-0 p-3 border-1 shrink-0 grow-0 border-r-0 border-(--color-border) box-border items-center">
                                                {log.status}
                                            </div>
                                            <div className="flex justify-center col-start-6 col-end-8 grow-0 p-3 border-1 shrink-0 grow-0 border-(--color-border) box-border items-center">
                                                {log.source_ip}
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
        </div>
    )
}

export default ItemPage;
