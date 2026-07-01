// import React, { useEffect, useState } from 'react';
// import DashboardLayout from '../components/layouts/DashboardLayout';
// import { PRIORITY_DATA } from '../utils/data';
// import axisofInstance from '../utils/axisofInstance';
// import { APL_PATHS } from '../utils/apiPaths';
// import toast from "react-hot-toast";
// import { useLocation, useNavigate } from "react-router-dom";
// import moment from "moment";
// import { LufraaR2 } from "react-icons/lu";
// import SelectDropdown from '../../components/Inputs/SelectDropdown';
// import SelectUsers from '../../components/Inputs/SelectUsers';
// import TodoListInput from '../../components/Inputs/TodoListinput';
// import AddAttachmentsInput from '../../components/Inputs/AddAttachmentsInput';
// import axiosInstance from '../../utils/axiosInstance';
// import { API_PATHS } from '../../utils/apiPaths';
// import DeleteAlert from '../../components/DeleteAlert';
// import Modal from '../../components/Modal';



// const CreateTask = () => {
//     const location = useLocation();
//     const { taskId } = location.state || {};
//     const navigate = useNavigate();

//     const [taskData, setTaskData] = useState({
//         title: "",
//         description: "",
//         priority: "Low",
//         dueDate: null,
//         assignedTo: [],
//         todoChecklist: [],
//         attachments: [],
//     });
//     const [currentTask, setCurrentTask] = useState(null);
// const [error, setError] = useState("");
// const [loading, setLoading] = useState(false);
// const [openDeleteAlert, setOpenDeleteAlert] = useState(false);

// const handleValueChange = (key, value) => {
//     setTaskData((prevData) => ({ ...prevData, [key]: value }));
// };

// const clearData = () => {
//     //reset form
//     setTaskData({
//         title: "",
//         description: "",
//         priority: "Low",
//         dueDate: null,
//         assignedTo: [],
//         todoChecklist: [],
//         attachments: [],
//     });
// };
// //create task
// const createTask = async()=>{
//   setLoading(true);
//   try{
//     const todoList=taskData.todoChecklist?.map((item)=>({
//       text:item,
//       completed:fasle,
//     }));
//     const response=await axiosInstance.post(API_PATHS.TASKS.CREATE_TASK,{
//       ...taskData,dueDate:new Date(taskData.dueDate).toISOString(),
//       todoChecklist:todoList,
//     });
//     toast.success("Task Created successfully");
//     clearData();


//   }catch(error){
//     console.log("error creating task",error);
//     setLoading(false);
//   }finally{
//     setLoading(false);
//   }
// };

// //update task
// const updateTask = async()=>{
//   setLoading(true);
//   try{
//      const todolist=taskData.todoChecklist?.map((item)=> {
//     const prevTodoChecklist = currentTask?.todoChecklist || [];
//     const matchedTask = prevTodoChecklist.find((task) => task.text == item);

//     return {
//         text: item,
//         completed: matchedTask ? matchedTask.completed : false,
//     };
// });

// const response = await axiosInstance.put(
//     API_PATHS.TASKS.UPDATE_TASK(taskId),
//     {
//         ...taskData,
//         dueDate: new Date(taskData.dueDate).toISOString(),
//         todoChecklist: todolist,
//     }
// );

// toast.success("Task Updated Successfully");
// } catch (error) {
//     console.error("ERROR creating TASK",error);
//     setLoading(false);
//   }finally{
//     setLoading(false);
//   }
// };

// const handleSubmit = async()=>{
//   setError(null);
//   //input validation
//   if(!taskData.title.trim()){
//     setError("Title is required");
//     return;
//   }
//   if(!taskData.description.trim()){
//     setError("Description is required");
//     return;

//   }
//   if(!taskData.dueDate){
//     setError("Due Date is required")
//     return;
//   }
//   if(!taskData.assignedTo?.length ===0){
//     setError("Task not assigned to any member");
//     return;
//   }
//   if(!taskData.todoChecklist?.length ===0){
//     setError("Add Atleast one todo task")
//     return;
//   }
//   if(taskId){
//     updateTask();
//     return;
//   }
//   createTask();
// };

// //get task by ID
// const getTaskDetailsByID = async () => {
//     try {
//         const response = await axiosInstance.get(
//             API_PATHS.TASKS.GET_TASK_BY_ID(taskId)
//         );
//         if (response.data) {
//             const taskInfo = response.data;
//             setCurrentTask(taskInfo);
//             setTaskData((prevState) => ({
//                 title: taskInfo.title,
//                 description: taskInfo.description,
//                 priority: taskInfo.priority,
//                 dueDate: taskInfo.dueDate
//                     ? moment(taskInfo.dueDate).format("YYYY-MM-DD")
//                     : null,
//                 assignedTo: taskInfo?.assignedTo?.map((item) => item?._id) || [],
//                 todoChecklist: taskInfo?.todoChecklist?.map((item) => item?.text) || [],
//                 attachments:taskInfo?.attachments || [],
//             }));
//           }
//         }catch(error){
//           console.log("Error fetching users",error);
//         }
//       };

// //Delete task
// const deleteTask = async()=>{
//   try{
//     await axiosInstance.delete(API_PATHS.TASKS.DELETE_TASK(taskId)
//     );
//     setOpenDeleteAlert(false);
//     toast.success("Expense details deleted succesfully");
//     navigate('/admin/tasks')
//   }catch{
//     console.error(
//       "Error deleting expense:",
//       error.response?.data?.message || error.message
//     );
//   }
// };

// useEffect(()=>{
//   if(taskId){
//     getTaskDetailsByID(taskId)
//   }
//   return ()=>{};
// },[taskId])
//     return (
//         <DashboardLayout activeMenu="Create Task">
//           <div className="mt-5">
//             <div className="grid grid-cols-1 md:grid-cols-4 mt-4">
//               <div className="form-card col-span-3">
//                 <div className="flex items-center justify-between">
                 
//                     <h2 className='text-xl md:text-xl font-medium'>
//                       {taskId ? "Update Task":"Create Task"}
//                     </h2>
//                     {taskId && (
//                       <button 
//                       className='flex items-center gap-1.5 text-[13px] font-medium text-rose-500 bg-rose-50 rounded px-2 py-1 border border-rose-100 hover:border-rose-300 cursor-pointer'
//                       onClick={()=>setOpenDeleteAlert(true)}
//                       >
//                         <LuTrash2 className="text-base" />Delete
//                       </button>
//                     )}
//                   </div>
//                   <div className="mt-4">
//                     <label className='text-xs font-medium text-slate-600'>
//                       Task Title
//                     </label>
//                     <input placeholder='Create App UI'
//                     className='form-input'
//                     value={taskData.title}
//                     onChange={({target})=>
//                     handleValueChange("title",target.value)}
//                      />
//                   </div>
//                  <div className="mt-3">
//   <label className="text-ms font-medium text-slate-600">
//     Description
//   </label>
//   <textarea
//     placeholder="Describe task"
//     className="form-input"
//     rows={4}
//     value={taskData.description}
//     onChange={({ target }) =>
//       handleValueChange("description", target.value)
//     }
//   />
// </div>
//           <div className="grid grid-cols-12 gap-4 mt-2">
//   <div className="col-span-6 md:col-span-4">
//     <label className="text-xs font-medium text-slate-600">
//       Priority
//     </label>
//     <SelectDropdown
//       options={PRIORITY_DATA}
//       value={taskData.priority}
//       onChange={(value) => handleValueChange("priority", value)}
//       placeholder="Select Priority"
//     />
//   </div>
//   <div className="col-span-6 md:col-span-4">
//   <label className="text-xs font-medium text-slate-600">
//     Due Date
//   </label>
//   <input
//     placeholder="Create App UI"
//     className="form-input"
//     value={taskData.dueDate}
//     onChange={({ target }) =>
//       handleValueChange("dueDate", target.value)
//     }
//     type="date"
//   />
// </div>

// <div className="col-span-12 md:col-span-3">
//   <label className="text-xs font-medium text-slate-600">
//     Assign To
//   </label>
//   <SelectUsers selectedUsers={taskData.assignedTo}
//   setSelectedUsers={(value)=>{
//     handleValueChange("assignedTo",value);
//   }}
//   />
// </div>

// </div>
//           <div className="mt-3">
//             <label className='text-xs font-medium text-slate-600'>
//               TODO Checklist
//             </label>
//             <TodoListInput
//             todoList={taskData?.todoChecklist} setTodoList={(value)=>handleValueChange("todoCheckList",value)

//             }
//             />
//           </div>
//           <div className="mt-3">
//             <label className="text-xs font-medium text-slate-600">
//               Add Attachments
//             </label>
//             <AddAttachmentsInput attachments={taskData?.attachments}
//             setAttachments={(value)=> handleValueChange("attachments",value)

//             }
//             />
//           </div>

//             {error &&(<p className='text-xs font-medium text-red-500 mt-5'>{error}</p>)}
//             <div className="flex justify-end mt-7">
//               <button className='add-btn' onClick={handleSubmit} disabled={loading}>
//                 {taskId ? "UPDATE TASK" : "CREATE TASK"}
//               </button>
//             </div>

//                 </div>
              
//             </div>
//           </div>
//           <Modal isOpen={openDeleteAlert}
//           onClose={()=>setOpenDeleteAlert(fasle)}
//           title="Delete Task"
//           >
//             <DeleteAlert content="Are you sure you want to delete this task?"
//             onDelete={()=>deleteTask()}
//             />
//           </Modal>
//         </DashboardLayout>
//     );
// }

// import React, { useState ,useEffect} from "react";
// import Modal from '../../components/Modal';
// import SelectUsers from '../../components/Inputs/SelectUsers';
// import SelectDropdown from "@/components/SelectDropdown";
// import { LuTrash2 } from "react-icons/lu";
// import { toast } from "react-toastify";

// import React, { useEffect, useState } from 'react';
// import DashboardLayout from "../../components/layouts/DashboardLayout";

// import { PRIORITY_DATA } from '../utils/data';
// import axisofInstance from '../utils/axisofInstance';
// import { APL_PATHS } from '../utils/apiPaths';
// import toast from "react-hot-toast";
// import { useLocation, useNavigate } from "react-router-dom";
// import moment from "moment";
// import { LufraaR2 } from "react-icons/lu";
// import SelectDropdown from '../../components/Inputs/SelectDropdown';
// import SelectUsers from '../../components/Inputs/SelectUsers';
// import TodoListInput from '../../components/Inputs/TodoListinput';
// import AddAttachmentsInput from '../../components/Inputs/AddAttachmentsInput';
// import axiosInstance from '../../utils/axiosInstance';
// import { API_PATHS } from '../../utils/apiPaths';
// import DeleteAlert from '../../components/DeleteAlert';
// import Modal from '../../components/Modal';

import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";

import { PRIORITY_DATA } from "../../utils/data";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import { LuFolder } from "react-icons/lu"; // example icon, replace with the one you want

import SelectDropdown from "../../components/Inputs/SelectDropdown";
import SelectUsers from "../../components/Inputs/SelectUsers";
import TodoListInput from "../../components/Inputs/TodoListInput";
import AddAttachmentsInput from "../../components/Inputs/AddAttachmentsInput";
import DeleteAlert from "../../components/DeleteAlert";
import Modal from "../../components/Modal";

const CreateTask = ({ isOpen, onClose, onSave }) => {
  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    assignedTo: [],
    todoChecklist: [],
    completed: false,
  });

  const [openDeleteAlert, setOpenDeleteAlert] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const handleValueChange = (key, value) => {
    setTaskData((prev) => ({ ...prev, [key]: value }));
  };

  const handleAddChecklistItem = () => {
    if (taskData.todoChecklist.length >= 10) {
      toast.warning("You can only add up to 10 checklist items.");
      return;
    }
    handleValueChange("todoChecklist", [
      ...taskData.todoChecklist,
      { text: "", done: false },
    ]);
  };

  const handleDeleteChecklistItem = () => {
    if (deleteIndex !== null) {
      const updated = [...taskData.todoChecklist];
      updated.splice(deleteIndex, 1);
      handleValueChange("todoChecklist", updated);
      toast.success("Checklist item deleted successfully");
    }
    setOpenDeleteAlert(false);
    setDeleteIndex(null);
  };

  const handleSave = () => {
    if (!taskData.title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (taskData.assignedTo.length === 0) {
      toast.error("Please assign at least one user");
      return;
    }
    if (taskData.todoChecklist.length === 0) {
      toast.error("Please add at least one checklist item");
      return;
    }

    onSave(taskData);
    onClose();
    toast.success("Task created successfully");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-lg font-semibold mb-4">Create Task</h2>

      <div className="space-y-4">
        {/* Title */}
        <input
          type="text"
          placeholder="Title"
          value={taskData.title}
          onChange={(e) => handleValueChange("title", e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />

        {/* Description */}
        <textarea
          placeholder="Description"
          value={taskData.description}
          onChange={(e) => handleValueChange("description", e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />

        {/* Due Date */}
        <input
          type="date"
          value={taskData.dueDate}
          onChange={(e) => handleValueChange("dueDate", e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />

        {/* Priority */}
        <SelectDropdown
          options={["High", "Medium", "Low"]}
          selected={taskData.priority}
          setSelected={(val) => handleValueChange("priority", val)}
        />

        {/* Assign Users */}
        <SelectUsers
          users={["Alice", "Bob", "Charlie"]}
          onAssign={(user) =>
            handleValueChange("assignedTo", [...taskData.assignedTo, user])
          }
        />

        {/* Checklist */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-medium">Checklist</h3>
            <button
              onClick={handleAddChecklistItem}
              className="bg-green-600 text-white px-2 py-1 rounded text-sm"
            >
              Add
            </button>
          </div>
          <ul className="space-y-2">
            {taskData.todoChecklist.map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={(e) => {
                    const updated = [...taskData.todoChecklist];
                    updated[i].done = e.target.checked;
                    handleValueChange("todoChecklist", updated);
                  }}
                />
                <input
                  type="text"
                  value={item.text}
                  onChange={(e) => {
                    const updated = [...taskData.todoChecklist];
                    updated[i].text = e.target.value;
                    handleValueChange("todoChecklist", updated);
                  }}
                  className="flex-1 border px-2 py-1 rounded"
                />
                <button
                  onClick={() => {
                    setDeleteIndex(i);
                    setOpenDeleteAlert(true);
                  }}
                  className="text-red-600 hover:text-red-800"
                >
                  <LuTrash2 />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-3 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>

      {/* Delete Checklist Modal */}
      <Modal isOpen={openDeleteAlert} onClose={() => setOpenDeleteAlert(false)}>
        <p className="mb-4">Are you sure you want to delete this item?</p>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setOpenDeleteAlert(false)}
            className="px-3 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleDeleteChecklistItem}
            className="px-3 py-2 bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      </Modal>
    </Modal>
  );
};

export default CreateTask;
