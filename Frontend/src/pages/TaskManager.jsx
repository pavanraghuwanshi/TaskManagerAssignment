import { useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import { FiEdit, FiTrash } from "react-icons/fi";
import { FaTasks, FaHourglassHalf, FaSpinner, FaCheckCircle } from "react-icons/fa";

import TaskModal from "../components/TaskModal";


export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks/get");
      setTasks(data);
    } catch {
      toast.error("Failed to fetch tasks");
    }
  };

  const filteredTasks =
    filter === "All" ? tasks : tasks.filter((t) => t.status === filter);

  const openAddModal = () => {
    setEditingTask(null);
    setModalVisible(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/delete/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success("Task deleted");
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const confirmDelete = (taskId) => {
  const toastId = toast(
    ({ closeToast }) => (
      <div className="flex flex-col space-y-2">
        <span>Are you sure you want to delete this task?</span>
        <div className="flex justify-end space-x-2 mt-1">
          <button
            className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
            onClick={() => {
              handleDelete(taskId); // call your delete function
              toast.dismiss(toastId);
            }}
          >
            Yes
          </button>
          <button
            className="bg-gray-300 hover:bg-gray-400 text-black px-3 py-1 rounded text-sm"
            onClick={() => toast.dismiss(toastId)}
          >
            No
          </button>
        </div>
      </div>
    ),
    { autoClose: false, closeOnClick: false }
  );
};

  const handleModalSubmit = async (formData) => {
    try {
      if (editingTask) {
        const { data } = await api.put(`/tasks/update/${editingTask.id}`, formData);
        setTasks(tasks.map((t) => (t.id === editingTask.id ? data : t)));
        toast.success("Task updated");
      } else {
        const { data } = await api.post("/tasks/add", formData);
        setTasks([...tasks, data]);
        toast.success("Task added");
      }
      setModalVisible(false);
    } catch {
      toast.error("Failed to save task");
    }
  };

const statusIcons = {
  All: <FaTasks className="inline-block mr-2" />,
  Pending: <FaHourglassHalf className="inline-block mr-2" />,
  "In Progress": <FaSpinner className="inline-block mr-2 " />,
  Completed: <FaCheckCircle className="inline-block mr-2 text-green-500" />,
};

return (
  <>
    <div className="min-h-screen flex flex-col items-start bg-gray-200 p-6">
      {/* Dashboard Container */}
      <div className="w-full max-w-6xl bg-gray-100 shadow-xl rounded-2xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Dashboard</h2>
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 bg-gray-800 text-white px-5 py-2 rounded-full shadow-md hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-gray-600"
          >
            + Add Task
          </button>
        </div>

        {/* Filter */}
        <div className="mb-6 flex gap-2 flex-wrap">
          {["All", "Pending", "In Progress", "Completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-1.5 rounded-full text-sm border flex items-center transition ${
                filter === status
                  ? "bg-gray-800 text-white border-gray-800"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              {statusIcons[status]}
              {status}
            </button>
          ))}
        </div>

        {/* Task List */}
        <ul
          className="grid gap-6 justify-items-start"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            alignItems: "start",
          }}
        >
          {filteredTasks.length === 0 && (
            <div className="text-gray-500 col-span-full text-center">
              No tasks found.
            </div>
          )}
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all border-l-4 border-gray-600 p-5 flex flex-col justify-between w-full max-w-xs"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{task.description}</p>
              </div>

              <div className="flex justify-between items-center mt-4 text-sm">
                <div className="flex flex-col space-y-1 text-gray-500">
                  <span>Date: {task.dueDate?.slice(0, 10) || "N/A"}</span>
                  <span>
                    Status:{" "}
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        task.status === "Pending"
                          ? "bg-gray-200 text-gray-800"
                          : task.status === "In Progress"
                          ? "bg-gray-300 text-gray-800"
                          : "bg-gray-400 text-gray-900"
                      }`}
                    >
                      {task.status}
                    </span>
                  </span>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => openEditModal(task)}
                    className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition"
                  >
                    <FiEdit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => confirmDelete(task.id)}
                    className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition"
                  >
                    <FiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Task Modal */}
      <TaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleModalSubmit}
        initialData={editingTask}
        mode={editingTask ? "Edit" : "Add"}
      />
    </div>
  </>
);








}
