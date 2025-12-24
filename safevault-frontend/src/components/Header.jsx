function Header() {
    return (
        <div className="w-full flex font-bold text-[30px] p-3">
            <div className="flex items-center justify-end gap-5 basis-1/2 grow-0">
                SafeVault
                <img className="w-[40px] h-min flex" src="/icon.png" alt="SafeVault icon" />
            </div>
            <div className="flex box-border justify-end basis-1/2">
                <img className="w-[40px] h-min flex" src="/user.png" alt="Profile icon" />
            </div>
        </div>
    );
}

export default Header
