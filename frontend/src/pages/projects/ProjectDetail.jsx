import { useEffect, useState, useCallback }   from "react";
import { useParams, useNavigate }              from "react-router-dom";
import MainLayout                              from "../../components/layout/MainLayout";
import Badge                                   from "../../components/ui/Badge";
import Spinner                                 from "../../components/ui/Spinner";
import API                                     from "../../api/axios";
import { getProjectAPI, getMembersAPI, addMemberAPI, removeMemberAPI } from "../../api/projectAPI";
import { getTasksAPI, createTaskAPI, updateTaskStatusAPI }             from "../../api/taskAPI";
import { getUsersAPI } from "../../api/usersAPI";

const statusColor = {
  "Planning":    "purple",
  "In Progress": "blue",
  "On Hold":     "orange",
  "Completed":   "green",
  "Cancelled":   "red",
};

const ProjectDetail = () => {

  const { id }   = useParams();
  const navigate = useNavigate();

  console.log('ProjectDetail component - ID from params:', id, typeof id);

  const [project,  setProject]  = useState(null);
  const [members,  setMembers]  = useState([]);
  const [tasks,    setTasks]    = useState([]);
  const [users,    setUsers]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const [success,  setSuccess]  = useState("");
  const [projectMissing, setProjectMissing] = useState(false);

  // Validate ID
  useEffect(() => {
    if (!id || isNaN(parseInt(id))) {
      setError("Invalid project ID");
      setLoading(false);
      return;
    }
  }, [id]);

  // Task form
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskForm,     setTaskForm]     = useState({
    task_name: "", description: "", priority: "Medium",
    status: "Pending", start_date: "", due_date: "", assigned_to: ""
  });
  const [savingTask, setSavingTask] = useState(false);

  // Member form
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [memberForm,     setMemberForm]     = useState({ userId: "", role: "Developer" });
  const [savingMember,   setSavingMember]   = useState(false);

  // Comment form
  const [selectedTask,   setSelectedTask]   = useState("");
  const [commentText,    setCommentText]    = useState("");
  const [savingComment,  setSavingComment]  = useState(false);
  const [taskComments,   setTaskComments]   = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);

  const fetchAll = useCallback(async () => {
    const projectId = parseInt(id);
    console.log('[DEBUG] ProjectDetail.fetchAll request id:', id, 'projectId:', projectId);
    setLoading(true);
    setError("");
    setProjectMissing(false);

    if (!id || isNaN(projectId)) {
      setError("Invalid project ID");
      setLoading(false);
      return;
    }

    try {
      const [projRes, membersRes, tasksRes, usersRes] = await Promise.all([
        getProjectAPI(projectId),
        getMembersAPI(projectId),
        getTasksAPI(projectId),
        getUsersAPI()
      ]);
      console.log('[DEBUG] ProjectDetail responses:', {
        project: projRes,
        members: membersRes,
        tasks: tasksRes,
        users: usersRes
      });

      const newProject = projRes.data?.[0] ?? projRes.data ?? null;
      if (!newProject) {
        setProjectMissing(true);
        setProject(null);
      } else {
        setProject(newProject);
        setProjectMissing(false);
      }

      setMembers(Array.isArray(membersRes.data) ? membersRes.data : []);
      setTasks(Array.isArray(tasksRes.data) ? tasksRes.data : []);
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
    } catch (err) {
      console.error("Failed to load project details:", err);

      if (err?.response?.status === 404) {
        setProjectMissing(true);
        setError("Project not found.");
      } else if (err?.response?.status === 401) {
        setError("Unauthorized: please log in again.");
      } else {
        setError(err?.response?.data?.message || "Failed to load project details.");
      }
      setProject(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchAll(); }, [id, fetchAll]);

  // Fetch comments when task is selected
  useEffect(() => {
    if (!selectedTask) { setTaskComments([]); return; }
    setLoadingComments(true);
    API.get(`/comments/task/${selectedTask}`)
      .then(res => setTaskComments(Array.isArray(res.data) ? res.data : []))
      .catch(() => setTaskComments([]))
      .finally(() => setLoadingComments(false));
  }, [selectedTask]);

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    setSavingTask(true);
    try {
      await createTaskAPI({ ...taskForm, project_id: id });
      setSuccess("Task created successfully.");
      setShowTaskForm(false);
      setTaskForm({ task_name: "", description: "", priority: "Medium", status: "Pending", start_date: "", due_date: "", assigned_to: "" });
      fetchAll();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task.");
    } finally {
      setSavingTask(false);
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await updateTaskStatusAPI(taskId, { status });
      setTasks(tasks.map(t => t.id === taskId ? { ...t, status } : t));
    } catch {
      setError("Failed to update task status.");
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    
    if (!memberForm.userId) {
      setError("Please select a user.");
      return;
    }

    if (!memberForm.role) {
      setError("Please select a role.");
      return;
    }

    setSavingMember(true);
    try {
      await addMemberAPI(id, {
        userId: parseInt(memberForm.userId),
        role: memberForm.role
      });
      setSuccess("Member added successfully.");
      setShowMemberForm(false);
      setMemberForm({ userId: "", role: "Developer" });
      fetchAll();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error("Add member error:", err?.response?.data || err);
      const errMsg = err?.response?.data?.message || "Failed to add member.";
      setError(errMsg);
    } finally {
      setSavingMember(false);
    }
  };

  const handleRemoveMember = async (userId) => {
    if (!window.confirm("Are you sure you want to remove this member?")) return;
    try {
      await removeMemberAPI(id, userId);
      setMembers(members.filter(m => m.user_id !== userId));
      setSuccess("Member removed successfully.");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error("Remove member error:", err?.response?.data || err);
      const errMsg = err?.response?.data?.message || "Failed to remove member.";
      setError(errMsg);
    }
  };

  const handleAddComment = async () => {
    if (!commentText.trim() || !selectedTask) return;
    setSavingComment(true);
    try {
      await API.post("/comments/create", {
        task_id: selectedTask,
        comment: commentText
      });
      setSuccess("Comment added successfully.");
      setCommentText("");
      // Refresh comments
      const res = await API.get(`/comments/task/${selectedTask}`);
      setTaskComments(Array.isArray(res.data) ? res.data : []);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add comment.");
    } finally {
      setSavingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await API.delete(`/comments/${commentId}`);
      setTaskComments(taskComments.filter(c => c.id !== commentId));
      setSuccess("Comment deleted.");
      setTimeout(() => setSuccess(""), 2000);
    } catch {
      setError("Failed to delete comment.");
    }
  };

  if (loading) return <MainLayout><Spinner /></MainLayout>;
  if (projectMissing) return <MainLayout><p style={{ color: "var(--accent-red)" }}>Project not found.</p></MainLayout>;
  if (!project) return <MainLayout><p style={{ color: "var(--accent-red)" }}>{error || "No project data available."}</p></MainLayout>;

  const taskStats = {
    Pending:       tasks.filter(t => t.status === "Pending").length,
    "In Progress": tasks.filter(t => t.status === "In Progress").length,
    Testing:       tasks.filter(t => t.status === "Testing").length,
    Completed:     tasks.filter(t => t.status === "Completed").length,
  };

  return (
    <MainLayout>

      {/* Back */}
      <button onClick={() => navigate("/projects")} style={s.backBtn}>
        ← Back to Projects
      </button>

      {/* Alerts */}
      {error   && <div style={s.errorBox}>⚠ {error}</div>}
      {success && <div style={s.successBox}>✓ {success}</div>}

      {/* Project Header */}
      <div style={s.projectHeader}>
        <div>
          <h2 style={s.title}>{project.name}</h2>
          <p style={s.sub}>{project.company_name || "No client assigned"}</p>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Badge label={project.priority || "Medium"} color="orange" />
          <Badge label={project.status} color={statusColor[project.status] || "muted"} />
        </div>
      </div>

      {/* Info Cards */}
      <div style={s.infoGrid}>
        {[
          { label: "Budget",     value: `₹${Number(project.budget || 0).toLocaleString()}` },
          { label: "Start Date", value: project.start_date?.slice(0, 10) || "—" },
          { label: "End Date",   value: project.end_date?.slice(0, 10)   || "—" },
          { label: "Progress",   value: `${project.completion_percent || 0}%` },
        ].map((item, i) => (
          <div key={i} style={s.infoCard}>
            <div style={s.infoLabel}>{item.label}</div>
            <div style={s.infoValue}>{item.value}</div>
          </div>
        ))}
      </div>

      {/* Two Column */}
      <div style={s.twoCol}>

        {/* Tasks Section */}
        <div style={s.section}>
          <div style={s.sectionHeader}>
            <h3 style={s.sectionTitle}>Tasks ({tasks.length})</h3>
            <button style={s.smBtn} onClick={() => setShowTaskForm(!showTaskForm)}>
              {showTaskForm ? "Cancel" : "+ Add Task"}
            </button>
          </div>

          {/* Task Stats */}
          <div style={s.taskStatRow}>
            {Object.entries(taskStats).map(([status, count]) => (
              <div key={status} style={s.taskStat}>
                <div style={s.taskStatNum}>{count}</div>
                <div style={s.taskStatLabel}>{status}</div>
              </div>
            ))}
          </div>

          {/* Task Form */}
          {showTaskForm && (
            <form onSubmit={handleTaskSubmit} style={s.miniForm}>
              <div style={s.miniGrid}>
                <div style={s.field}>
                  <label style={s.label}>Task Name *</label>
                  <input
                    value={taskForm.task_name}
                    onChange={e => setTaskForm({ ...taskForm, task_name: e.target.value })}
                    required placeholder="Task name" style={s.input}
                  />
                </div>
                <div style={s.field}>
                  <label style={s.label}>Priority</label>
                  <select
                    value={taskForm.priority}
                    onChange={e => setTaskForm({ ...taskForm, priority: e.target.value })}
                    style={s.input}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div style={s.field}>
                  <label style={s.label}>Start Date</label>
                  <input type="date" value={taskForm.start_date}
                    onChange={e => setTaskForm({ ...taskForm, start_date: e.target.value })}
                    style={s.input} />
                </div>
                <div style={s.field}>
                  <label style={s.label}>Due Date</label>
                  <input type="date" value={taskForm.due_date}
                    onChange={e => setTaskForm({ ...taskForm, due_date: e.target.value })}
                    style={s.input} />
                </div>
              </div>
              <div style={s.field}>
                <label style={s.label}>Description</label>
                <textarea
                  value={taskForm.description}
                  onChange={e => setTaskForm({ ...taskForm, description: e.target.value })}
                  placeholder="Task description..." rows={2}
                  style={{ ...s.input, resize: "vertical" }}
                />
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button type="submit" disabled={savingTask} style={s.submitBtn}>
                  {savingTask ? "Creating..." : "Create Task"}
                </button>
                <button type="button" onClick={() => setShowTaskForm(false)} style={s.cancelBtn}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Task List */}
          <div style={s.taskList}>
            {tasks.length === 0 ? (
              <div style={s.emptySmall}>No tasks yet. Add your first task.</div>
            ) : tasks.map(t => (
              <div key={t.id} style={s.taskItem}>
                <div style={{
                  ...s.taskDot,
                  background: t.priority === "High"   ? "#f2546a" :
                               t.priority === "Medium" ? "#f59e3f" : "#22d3a5"
                }} />
                <div style={{ flex: 1 }}>
                  <div style={s.taskName}>{t.task_name}</div>
                  {t.assigned_user_name && (
                    <div style={s.taskMeta}>Assigned: {t.assigned_user_name}</div>
                  )}
                </div>
                <select
                  value={t.status}
                  onChange={e => handleStatusChange(t.id, e.target.value)}
                  style={s.statusSelect}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Testing</option>
                  <option>Completed</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Members Section */}
        <div style={s.section}>
          <div style={s.sectionHeader}>
            <h3 style={s.sectionTitle}>Members ({members.length})</h3>
            <button style={s.smBtn} onClick={() => setShowMemberForm(!showMemberForm)}>
              {showMemberForm ? "Cancel" : "+ Add Member"}
            </button>
          </div>

          {/* Member Form */}
          {showMemberForm && (
            <form onSubmit={handleAddMember} style={s.miniForm}>
              <div style={s.field}>
                <label style={s.label}>User *</label>
                <select
                  value={memberForm.userId}
                  onChange={e => setMemberForm({ ...memberForm, userId: e.target.value })}
                  required
                  style={s.input}
                >
                  <option value="">— Select a user —</option>
                  {users
                    .filter(u => !members.some(m => m.user_id === u.id))
                    .map(u => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.email}) - {u.role}
                      </option>
                    ))}
                </select>
              </div>
              <div style={s.field}>
                <label style={s.label}>Role *</label>
                <select
                  value={memberForm.role}
                  onChange={e => setMemberForm({ ...memberForm, role: e.target.value })}
                  required
                  style={s.input}
                >
                  <option value="">— Select role —</option>
                  <option value="Project Head">Project Head</option>
                  <option value="Project Lead">Project Lead</option>
                  <option value="Team Member">Team Member</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="QA Engineer">QA Engineer</option>
                  <option value="Project Manager">Project Manager</option>
                  <option value="Team Lead">Team Lead</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button type="submit" disabled={savingMember} style={s.submitBtn}>
                  {savingMember ? "Adding..." : "Add Member"}
                </button>
                <button type="button" onClick={() => setShowMemberForm(false)} style={s.cancelBtn}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Member List */}
          <div style={s.memberList}>
            {members.length === 0 ? (
              <div style={s.emptySmall}>No members yet.</div>
            ) : members.map(m => (
              <div key={m.user_id} style={s.memberItem}>
                <div style={s.memberAvatar}>
                  {m.name?.slice(0, 2).toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={s.memberName}>{m.name}</div>
                  <div style={s.memberRole}>{m.role}</div>
                </div>
                <button onClick={() => handleRemoveMember(m.user_id)} style={s.removeBtn}>✕</button>
              </div>
            ))}
          </div>

          {/* Description */}
          {project.description && (
            <div style={{ marginTop: 20 }}>
              <h4 style={{ ...s.sectionTitle, fontSize: 13, marginBottom: 8 }}>Description</h4>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {project.description}
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Comments Section */}
      <div style={{ ...s.section, marginTop: 16 }}>
        <h3 style={{ ...s.sectionTitle, marginBottom: 16 }}>Task Comments</h3>

        {/* Task Selector */}
        <div style={s.field}>
          <label style={s.label}>Select Task</label>
          <select
            value={selectedTask}
            onChange={e => setSelectedTask(e.target.value)}
            style={s.input}
          >
            <option value="">— Select a task to view/add comments —</option>
            {tasks.map(t => (
              <option key={t.id} value={t.id}>{t.task_name}</option>
            ))}
          </select>
        </div>

        {/* Comment Input */}
        {selectedTask && (
          <div style={{ marginTop: 14 }}>
            <div style={s.field}>
              <label style={s.label}>Write a Comment</label>
              <textarea
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Write your comment here..."
                rows={3}
                style={{ ...s.input, resize: "vertical", marginBottom: 8 }}
              />
            </div>
            <button
              onClick={handleAddComment}
              disabled={savingComment || !commentText.trim()}
              style={{
                ...s.submitBtn,
                opacity: (savingComment || !commentText.trim()) ? 0.6 : 1,
                cursor:  (savingComment || !commentText.trim()) ? "not-allowed" : "pointer"
              }}
            >
              {savingComment ? "Adding..." : "Add Comment"}
            </button>
          </div>
        )}

        {/* Comments List */}
        {selectedTask && (
          <div style={{ marginTop: 20 }}>
            <h4 style={{ ...s.sectionTitle, fontSize: 13, marginBottom: 12 }}>
              Comments ({taskComments.length})
            </h4>
            {loadingComments ? (
              <Spinner />
            ) : taskComments.length === 0 ? (
              <div style={s.emptySmall}>No comments yet on this task.</div>
            ) : taskComments.map(c => (
              <div key={c.id} style={s.commentItem}>
                <div style={s.commentAvatar}>
                  {c.commenter_name?.slice(0, 2).toUpperCase() || "??"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={s.commentHeader}>
                    <span style={s.commentName}>{c.commenter_name}</span>
                    <span style={s.commentTime}>
                      {new Date(c.created_at).toLocaleString()}
                    </span>
                  </div>
                  <div style={s.commentText}>{c.comment}</div>
                </div>
                <button
                  onClick={() => handleDeleteComment(c.id)}
                  style={s.removeBtn}
                >✕</button>
              </div>
            ))}
          </div>
        )}

      </div>

    </MainLayout>
  );

};

const s = {
  backBtn:       { background: "none", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "8px 16px", color: "var(--text-secondary)", fontSize: 13, cursor: "pointer", marginBottom: 20 },
  errorBox:      { background: "#f2546a15", border: "1px solid #f2546a40", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-red)", fontSize: 13, marginBottom: 16 },
  successBox:    { background: "#22d3a515", border: "1px solid #22d3a540", borderRadius: "var(--radius-sm)", padding: "12px 16px", color: "var(--accent-green)", fontSize: 13, marginBottom: 16 },
  projectHeader: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 },
  title:         { fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800 },
  sub:           { fontSize: 13, color: "var(--text-muted)", marginTop: 4 },
  infoGrid:      { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 },
  infoCard:      { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "16px 20px" },
  infoLabel:     { fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 6 },
  infoValue:     { fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text-primary)" },
  twoCol:        { display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 },
  section:       { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 20 },
  sectionHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  sectionTitle:  { fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700 },
  smBtn:         { background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", border: "none", borderRadius: 6, padding: "6px 14px", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" },
  taskStatRow:   { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 16 },
  taskStat:      { background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", padding: "10px", textAlign: "center", border: "1px solid var(--border)" },
  taskStatNum:   { fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 800, color: "var(--accent-blue)" },
  taskStatLabel: { fontSize: 10, color: "var(--text-muted)", marginTop: 2 },
  miniForm:      { background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", padding: 16, marginBottom: 16, border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 12 },
  miniGrid:      { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  field:         { display: "flex", flexDirection: "column", gap: 6 },
  label:         { fontSize: 11, fontWeight: 600, color: "var(--text-secondary)" },
  input:         { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "8px 12px", color: "var(--text-primary)", fontSize: 13, outline: "none" },
  submitBtn:     { background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", border: "none", borderRadius: 6, padding: "8px 18px", color: "white", fontSize: 12, fontWeight: 700, cursor: "pointer" },
  cancelBtn:     { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 6, padding: "8px 18px", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer" },
  taskList:      { display: "flex", flexDirection: "column", gap: 8 },
  taskItem:      { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)" },
  taskDot:       { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  taskName:      { fontSize: 13, fontWeight: 500, color: "var(--text-primary)" },
  taskMeta:      { fontSize: 11, color: "var(--text-muted)", marginTop: 2 },
  statusSelect:  { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 6, padding: "4px 8px", color: "var(--text-secondary)", fontSize: 11, cursor: "pointer", outline: "none" },
  memberList:    { display: "flex", flexDirection: "column", gap: 8 },
  memberItem:    { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)" },
  memberAvatar:  { width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "white", flexShrink: 0 },
  memberName:    { fontSize: 13, fontWeight: 600, color: "var(--text-primary)" },
  memberRole:    { fontSize: 11, color: "var(--text-muted)" },
  removeBtn:     { background: "none", border: "none", color: "var(--accent-red)", cursor: "pointer", fontSize: 14, padding: 4 },
  emptySmall:    { fontSize: 13, color: "var(--text-muted)", padding: "20px 0", textAlign: "center" },
  commentItem:   { display: "flex", gap: 10, padding: "12px", background: "var(--bg-secondary)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", marginBottom: 8, alignItems: "flex-start" },
  commentAvatar: { width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#4f8ef7,#9b72f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white", flexShrink: 0 },
  commentHeader: { display: "flex", alignItems: "center", gap: 8, marginBottom: 4 },
  commentName:   { fontSize: 13, fontWeight: 600, color: "var(--text-primary)" },
  commentTime:   { fontSize: 11, color: "var(--text-muted)" },
  commentText:   { fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 },
};

export default ProjectDetail;