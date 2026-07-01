// import React from 'react'
// import Progress from '../Progress';
// import AvatarGroup from '../AvatarGroup';
// import { LuPaperclip } from 'react-icons/lu';
// import moment from 'moment';
// const TaskCard = ({
//     title,
//     description,
//     priority,
//     status,
//     progress,
//     createdAt,
//     dueDate,
//     assignedTo,
//     attachmentCount,
//     completedTodoCount,
//     todoCheckList,
//     onClick})=> {

//     const getStatusTagColor = () => {
//         switch (status) {
//             case "In Progress":
//                 return "text-cyan-500 bg-cyan-50 border border-cyan-500/10";
//             case "Completed":
//                 return "text-lime-500 bg-lime-50 border border-lime-500/20";
//             default:
//                 return "text-voilet-500 bg-voilet-50 border border-voilet-500/10";
//         }
//     };

//      const getPriorityTagColor = () => {
//         switch (priority) {
//             case "low":
//                 return "text-emerald-500 bg-emerald-50 border border-emerald-500/10";
//             case "Medium":
//                 return "text-amber-500 bg-amber-50 border border-amber-500/10";
//             default:
//                 return "text-rose-500 bg-rose-50 border border-rose-500/10";
//         }
//     };

//     return <div className="bg-white rounded-xl py-4 shadow-md shadow-gray-100 border border-gray-200/50 cursor-pointer;" onClick={onClick}>
// <div className="flex items-end gap-3 px-4">
//     <div className={`text-[11px] font-medium ${getStatusTagColor()} px-4 py-0.5 rounded`}>
//         {status}
//     </div>
//     <div className={`text-[11px] font-medium ${getPriorityTagColor()} px-4 py-0.5 rounded`}>
//         {priority}Priority
//     </div>

// </div>
// <div className={`px-4 border-l-[3px] ${
//     status === "In Progress"
//     ? "border-cyan-500"
//     :status === "Completed"
//     ?"border-indigo-500"
//     :"border-voilet-500"
// }`}>
//     <p className="text-sm font-medium text-gray-800 mt-4 line-clamp-2">
//         {title}
//     </p>
//     <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-[18px]">
//         {description}
//     </p>
//     <p className="text-[13px] text-gray-700/80 font-medium mt-2 mb-2 leading-[18px]">
//         Task Done:{" "}
//         <span className='font-semibold text-gray-700'>
//             {completedTodoCount}/{todoChecklist.length ||0}
//         </span>
//     </p>

//     <Progress progress={progress} status={status} />
    
// </div>
// <div className="px-4">
//     <div className="flex items-center justify-between my-1">
//         <div>
//             <label className="text-xs text-gray-500">Start Date</label>
//             <p className="text-[13px] font-medium text-gray-900">
//                 {moment(createdAt).format("Do MMM YYYY")}
//             </p>
//         </div>
//         <div>
//             <label className="text-ls text-gray-500">
//                 Due Date
//             </label>
//             <p className="text-[13px] font-medium text-gray-900"> {moment(dueDate).format("Do MMM YYYY")}</p>
//         </div>
//     </div>
//     <div className="flex items-center justify-between mt-3">
//         <AvatarGroup avatars={assignedTo || []} />
//         {attachmentCount >0 && (
//                 <div className="flex items-center gap-2 bg-blue-50 px-2.5 py-1.5 rounded-lg">
//                     <LuPaperclip className='text-primary' />{" "}
//                     <span className="text-xs text-gray-900"> {attachmentCount}</span>
//                 </div>

//         )}
//     </div>
// </div>
//     </div>;
// };

// export default TaskCard;
import React from "react";

const TaskCard = ({ title, description, dueDate, priority, completedTodoCount, todoCheckList = [] }) => {
  return (
    <div
      className={`border rounded-lg p-4 shadow-sm ${
        priority === "high" ? "border-violet-500" : "border-gray-300"
      }`}
    >
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xs text-gray-500">Due: {dueDate}</span>
        <span className="text-xs font-semibold">
          {completedTodoCount}/{todoCheckList?.length || 0}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
