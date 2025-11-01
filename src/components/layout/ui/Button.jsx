import React from "react";


const Button = ({ children, type = "button", onClick, className = "" }) => {
return (
<button
type={type}
onClick={onClick}
className={`bg-primary hover:bg-accent transition text-softWhite font-semibold py-2 px-4 rounded-md ${className}`}
>
{children}
</button>
);
};


export default Button;