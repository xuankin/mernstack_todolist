import AddTask from "@/components/AddTask";
import StartsAndFilter from "@/components/StartsAndFilters";
import Header from "@/components/Header";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import { use, useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/axios";
import { visibleTaskLimit } from "@/lib/data";
function HomePage() {
  const [taskBuffer, setTaskBuffer] = useState([]);
  const [activeTaskCount, setActiveTaskCount] = useState(0);
  const [completeTaskCount, setCompleteTaskCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [dateQuerry, setDateQuerry] = useState("today");
  const fetchTasks = async () => {
    try {
      const res = await api.get(`tasks?filter=${dateQuerry}`);
      setTaskBuffer(res.data.tasks);
      setActiveTaskCount(res.data.activeCount);
      setCompleteTaskCount(res.data.completeCount);
    } catch (error) {
      console.error("Lỗi xảy ra khi truy xuất tasks :", error);
      toast.error("Lỗi xảy ra khi truy xuất tasks.");
    }
  };
  useEffect(() => {
    setPage(1);
  }, [filter, dateQuerry]);
  useEffect(() => {
    fetchTasks();
  }, [dateQuerry]);

  const filterTasks = taskBuffer.filter((task) => {
    switch (filter) {
      case "active":
        return task.status === "active";
      case "completed":
        return task.status === "complete";
      default:
        return true;
    }
  });
  const handleTaskChanged = () => {
    fetchTasks();
  };
  const visibleTasks = filterTasks.slice(
    (page - 1) * visibleTaskLimit,
    page * visibleTaskLimit
  );

  const totalPages = Math.ceil(filterTasks.length / visibleTaskLimit);
  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };
  const handlePrev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };
  if (visibleTasks.length === 0) {
    handlePrev();
  }
  return (
    <div className="min-h-screen w-full relative">
      {/* Radial Gradient Background from Bottom */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 90%, #fff 40%, #7c3aed 100%)",
        }}
      />
      <div className="container pt-8 mx-auto relative z-10">
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
          <Header />
          <AddTask handleNewTaskAdded={handleTaskChanged} />
          <StartsAndFilter
            filter={filter}
            setFilter={setFilter}
            activeTasksCount={activeTaskCount}
            completedTaskCount={completeTaskCount}
          />
          <TaskList
            filterTasks={visibleTasks}
            filter={filter}
            handleTaskChange={handleTaskChanged}
          />
          <div className="flex flex-col items-center justify-between gap6 sm:flex-row">
            <TaskListPagination
              handleNext={handleNext}
              handlePrev={handlePrev}
              handlePageChange={handlePageChange}
              totalPages={totalPages}
              page={page}
            />
            <DateTimeFilter
              dateQuerry={dateQuerry}
              setDateQuerry={setDateQuerry}
            />
          </div>
          <Footer
            activeTasksCount={activeTaskCount}
            completedTaskCount={completeTaskCount}
          />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
