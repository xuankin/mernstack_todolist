import Task from "../models/Task.js";

export const getAllTask = async (req, res) => {
  const { filter = "today" } = req.query;
  const now = new Date();

  let startDate = null;

  switch (filter) {
    case "today":
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;

    case "week": {
      const day = now.getDay(); // 0:Sun → 6:Sat
      const diff = day === 0 ? -6 : 1 - day; // nếu Chủ Nhật thì lùi 6 ngày
      startDate = new Date(now);
      startDate.setDate(now.getDate() + diff);
      startDate.setHours(0, 0, 0, 0);
      break;
    }

    case "month":
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;

    case "all":
    default:
      startDate = null;
  }

  const query = startDate ? { createdAt: { $gte: startDate } } : {};

  try {
    const result = await Task.aggregate([
      { $match: query },
      {
        $facet: {
          tasks: [{ $sort: { createdAt: -1 } }],
          activeCount: [{ $match: { status: "active" } }, { $count: "count" }],
          completeCount: [
            { $match: { status: "complete" } },
            { $count: "count" },
          ],
        },
      },
    ]);

    res.status(200).json({
      tasks: result[0].tasks,
      activeCount: result[0].activeCount[0]?.count || 0,
      completeCount: result[0].completeCount[0]?.count || 0,
    });
  } catch (error) {
    console.error("Loi khi goi getAllTask", error);
    res.status(500).json({ message: "Loi he thong" });
  }
};
export const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    const task = new Task({ title });
    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Loi khi goi createTask", error);
    res.status(500).json({ message: "Loi he thong" });
  }
};
export const updateTask = async (req, res) => {
  try {
    const { title, status, completedAt } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        status,
        completedAt,
      },
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Nhiem vu khong ton tai" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Loi khi goi updateTask", error);
    res.status(500).json({ message: "Loi he thong" });
  }
};
export const deleteTask = async (req, res) => {
  try {
    const deleteTask = await Task.findByIdAndDelete(req.params.id);
    if (!deleteTask) {
      return res.status(401).json({ message: "Nhiem vu khong ton tai" });
    }
    res.status(200).json(deleteTask);
  } catch (error) {
    console.error("Loi khi goi deleteTask", error);
    res.status(500).json({ message: "Loi he thong" });
  }
};
