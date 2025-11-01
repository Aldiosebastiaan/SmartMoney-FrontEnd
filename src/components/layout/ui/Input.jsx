import React from "react";


const Input = ({ label, type = "text", value, onChange, placeholder }) => {
return (
<div className="flex flex-col gap-1 w-full">
{label && <label className="text-darkText font-medium">{label}</label>}
<input
type={type}
value={value}
onChange={onChange}
placeholder={placeholder}
className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
/>
</div>
);
};


export default Input;