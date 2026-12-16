import { grade, GradeError, loadTasks } from "../lib/sandbox-grader.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ detail: "Chỉ nhận POST." });
  const { task_id: taskId, script, files } = req.body || {};
  const task = loadTasks().get(taskId);
  if (!task) return res.status(404).json({ detail: "Không có bài này." });
  try {
    return res.status(200).json(await grade(task, script, files));
  } catch (e) {
    if (e instanceof GradeError) return res.status(400).json({ detail: e.message });
    console.error("grade failed", e);
    return res.status(500).json({ detail: "Sandbox lỗi, thử lại sau ít giây." });
  }
}
