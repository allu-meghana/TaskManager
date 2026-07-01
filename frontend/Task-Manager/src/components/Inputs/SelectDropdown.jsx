// import React, { useState } from "react";
// import { LuChevronDown } from "react-icons/lu";

// const SelectDropdown = ({ options, value, onChange, placeholder }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   const handleSelect = (option) => {
//     onChange(option);
//     setIsOpen(false);
//   };

//   return (
//     <div className="relative w-full">
//       {/* Dropdown Button */}
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full text-sm text-black outline-none bg-white border border-slate-100 px-2.5 py-3 rounded-md mt-2 flex justify-between items-center"
//       >
//         {value
//           ? options.find((opt) => opt.value === value)?.label
//           : placeholder}
//         <span className="ml-2">
//           {isOpen ? <LuChevronDown classNarotate-180me="" /> : <LuChevronDown className="" />}
//         </span>
//       </button>

//       {/* Dropdown Menu */}
//       {isOpen && (
//         <div className="absolute w-full bg-white border border-slate-100 rounded-md mt-1 shadow-md z-10">
//           {options.map((option) => (
//             <div
//               key={option.value}
//               onClick={() => handleSelect(option.value)}
//               className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100"
//             >
//               {option.label}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SelectDropdown;
import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const SelectDropdown = ({ options, selected, setSelected }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block w-48">
      <div
        className="flex justify-between items-center border rounded px-3 py-2 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selected || "Select option"}</span>
        {isOpen ? (
          <LuChevronDown className="rotate-180 transition-transform" />
        ) : (
          <LuChevronDown className="transition-transform" />
        )}
      </div>
      {isOpen && (
        <ul className="absolute left-0 w-full mt-1 border bg-white rounded shadow-lg z-10">
          {options.map((opt, i) => (
            <li
              key={i}
              onClick={() => {
                setSelected(opt);
                setIsOpen(false);
              }}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SelectDropdown;
