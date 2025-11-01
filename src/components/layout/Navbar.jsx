import React from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";


const Navbar = () => {
return (
<div className="bg-softWhite shadow-sm h-14 flex items-center justify-end px-6 text-darkText">
<div className="flex items-center gap-2 cursor-pointer">
<AccountCircleIcon />
<span className="font-medium">Akun Saya</span>
</div>
</div>
);
};


export default Navbar;