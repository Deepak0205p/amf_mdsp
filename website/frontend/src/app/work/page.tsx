'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Clock,
  ExternalLink,
  FolderGit2,
  Kanban,
  LayoutList,
  LogOut,
  MessageSquare,
  PlayCircle,
  Plus,
  Shield,
  Timer,
  X,
} from 'lucide-react';
import type { Project, StudioTask, TaskStatus } from '@amberflow/core/projects/types';
import { daysUntil, formatDate, timeAgo } from '@amberflow/core/projects/types';

type ViewMode = 'kanban' | 'list';
type FilterTab = 'all' | 'urgent' | 'upcoming' | 'done';

const COLUMNS: { id: TaskStatus; label: string; badgeCls: string }[] = [
  { id: 'todo', label: 'To Do', badgeCls: 'bg-[#F8EEE8] text-[#333333] border-[#171717]/[0.24]' },
  { id: 'in_progress', label: 'In Progress', badgeCls: 'bg-[#E7F1FB] text-[#1D63B8] border-[#1D63B8]/30' },
  { id: 'blocked', label: 'Blocked', badgeCls: 'bg-[#FDECEB] text-[#C92A2A] border-[#C92A2A]/30' },
  { id: 'done', label: 'Completed', badgeCls: 'bg-[#E6F4EC] text-[#1A7F4B] border-[#1A7F4B]/30' },
];

export default function WorkWorkbenchPage() {
  const router = useRouter();
  const [viewer, setViewer] = useState<{ id: string; name: string; email: string; role: string } | null>(null);
  const [tasks, setTasks] = useState<StudioTask[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('kanban');
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [selectedTask, setSelectedTask] = useState<StudioTask | null>(null);
  const [commentText, setCommentText] = useState('');
  const [minutesInput, setMinutesInput] = useState('');
  const [logNote, setLogNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const meRes = await fetch('/api/auth/me', { cache: 'no-store' });
      if (!meRes.ok) {
        router.push('/portal/login?next=/work');
        return;
      }
      const meData = await meRes.json();
      if (!meData.user || (meData.user.role !== 'employee' && meData.user.role !== 'admin')) {
        router.push('/portal/login?next=/work');
        return;
      }
      setViewer(meData.user);

      const [taskRes, projRes] = await Promise.all([
        fetch('/api/tasks', { cache: 'no-store' }),
        fetch('/api/projects', { cache: 'no-store' }),
      ]);

      if (taskRes.ok) {
        const taskData = await taskRes.json();
        setTasks(Array.isArray(taskData.tasks) ? taskData.tasks : []);
      }
      if (projRes.ok) {
        const projData = await projRes.json();
        setProjects(Array.isArray(projData.projects) ? projData.projects : []);
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUpdateTask = async (
    taskId: string,
    payload: { status?: TaskStatus; loggedMinutes?: number; logNote?: string; commentText?: string }
  ) => {
    setBusy(true);
    setBanner(null);
    try {
      const res = await fetch('/api/tasks', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: taskId, ...payload }),
      });
      const data = await res.json();
      if (res.ok && data.task) {
        setTasks((prev) => prev.map((t) => (t.id === data.task.id ? data.task : t)));
        if (selectedTask?.id === data.task.id) {
          setSelectedTask(data.task);
        }
        setCommentText('');
        setMinutesInput('');
        setLogNote('');
        setBanner('Task updated.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/portal/login');
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filterTab === 'done') return task.status === 'done';
      if (filterTab === 'urgent') {
        const due = daysUntil(task.dueDate);
        return task.status !== 'done' && (task.priority === 'urgent' || task.priority === 'high' || (due !== null && due <= 3));
      }
      if (filterTab === 'upcoming') {
        return task.status !== 'done';
      }
      return true;
    });
  }, [tasks, filterTab]);

  const totalLoggedMinutes = useMemo(
    () => tasks.reduce((sum, t) => sum + (t.loggedMinutes || 0), 0),
    [tasks]
  );

  if (loading || !viewer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8EEE8] text-[#333333]">
        <div className="flex items-center gap-3 font-mono text-sm">
          <span className="w-5 h-5 border-2 border-[#171717]/[0.24] border-t-[#FF5400] rounded-full animate-spin" />
          <span>LOADING DELIVERY WORKBENCH...</span>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8EEE8] text-[#333333] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        {/* Workbench Header */}
        <header className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="two26-tag">Employee Delivery Workbench</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F4EC] border border-[#1A7F4B]/30 text-[#1A7F4B] font-mono text-xs font-bold uppercase tracking-wider">
                Financials Redacted · Delivery Mode
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#333333]">
              Workbench · {viewer.name}
            </h1>
            <p className="text-xs font-mono text-[#333333]/70 mt-1">
              Signed in as {viewer.email} · Role: <span className="uppercase text-[#C83E00] font-bold">{viewer.role}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {viewer.role === 'admin' && (
              <Link
                href="/admin"
                className="py-2.5 px-4 rounded-full bg-[#F0E3DA] border border-[#FF5400]/40 text-[#C83E00] hover:bg-[#FF5400] hover:text-[#171717] font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>← Admin Control Room</span>
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="py-2.5 px-4 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333] hover:border-[#C92A2A] hover:text-[#C92A2A] font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-5">
            <span className="font-mono text-xs uppercase tracking-wider text-[#333333]/65">Assigned Tasks</span>
            <p className="text-3xl font-extrabold tabular-nums text-[#333333] mt-1">{tasks.length}</p>
            <span className="text-xs text-[#333333]/65">Across active studio sprints</span>
          </div>
          <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-5">
            <span className="font-mono text-xs uppercase tracking-wider text-[#333333]/65">In Progress</span>
            <p className="text-3xl font-extrabold tabular-nums text-[#C83E00] mt-1">
              {tasks.filter((t) => t.status === 'in_progress').length}
            </p>
            <span className="text-xs text-[#333333]/65">Active engineering &amp; design</span>
          </div>
          <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-5">
            <span className="font-mono text-xs uppercase tracking-wider text-[#333333]/65">Completed</span>
            <p className="text-3xl font-extrabold tabular-nums text-[#1A7F4B] mt-1">
              {tasks.filter((t) => t.status === 'done').length}
            </p>
            <span className="text-xs text-[#333333]/65">Cleared deliverables</span>
          </div>
          <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-5">
            <span className="font-mono text-xs uppercase tracking-wider text-[#333333]/65">Logged Effort</span>
            <p className="text-3xl font-extrabold tabular-nums text-[#333333] mt-1">
              {(totalLoggedMinutes / 60).toFixed(1)}h
            </p>
            <span className="text-xs text-[#333333]/65">{totalLoggedMinutes} mins recorded</span>
          </div>
        </div>

        {banner && (
          <div className="rounded-2xl border border-[#1A7F4B]/30 bg-[#E6F4EC] px-4 py-2.5 text-xs font-medium text-[#1A7F4B] flex items-center justify-between">
            <span>{banner}</span>
            <button onClick={() => setBanner(null)} className="font-mono text-xs uppercase underline">
              Close
            </button>
          </div>
        )}

        {/* Filter Bar + View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Assignments' },
              { id: 'urgent', label: 'High Priority / Due Soon' },
              { id: 'upcoming', label: 'Open Queue' },
              { id: 'done', label: 'Completed' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterTab(tab.id as FilterTab)}
                className={`px-4 py-2 rounded-2xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  filterTab === tab.id
                    ? 'bg-[#FF5400] text-[#171717] font-bold'
                    : 'text-[#333333]/75 hover:bg-[#F8EEE8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('kanban')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl font-mono text-xs uppercase tracking-wider cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-[#333333] text-[#FFFFFF] font-bold'
                  : 'bg-[#F8EEE8] text-[#333333]'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Board</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl font-mono text-xs uppercase tracking-wider cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#333333] text-[#FFFFFF] font-bold'
                  : 'bg-[#F8EEE8] text-[#333333]'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
          </div>
        </div>

        {/* KANBAN VIEW */}
        {viewMode === 'kanban' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
            {COLUMNS.map((col) => {
              const colTasks = filteredTasks.filter((t) => t.status === col.id);
              return (
                <div
                  key={col.id}
                  className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-4 space-y-3 min-h-[360px]"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#171717]/[0.12]">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#333333]">
                      {col.label}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.12] font-mono text-xs font-bold">
                      {colTasks.length}
                    </span>
                  </div>

                  {colTasks.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#171717]/[0.12] p-6 text-center font-mono text-xs text-[#5C524B] uppercase">
                      No tasks in {col.label}
                    </div>
                  ) : (
                    colTasks.map((task) => {
                      const due = daysUntil(task.dueDate);
                      return (
                        <div
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className="rounded-2xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-4 hover:border-[#FF5400] transition-all cursor-pointer space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full font-mono text-xs font-bold uppercase ${
                                task.priority === 'urgent' || task.priority === 'high'
                                  ? 'bg-[#FDECEB] text-[#C92A2A]'
                                  : 'bg-[#FFFFFF] text-[#333333]/75'
                              }`}
                            >
                              {task.priority}
                            </span>
                            <span className="font-mono text-xs text-[#333333]/65">
                              {due !== null ? (due >= 0 ? `${due}d left` : `${Math.abs(due)}d overdue`) : ''}
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-[#333333] leading-snug">{task.title}</h3>
                          <p className="text-xs text-[#333333]/70 line-clamp-2">{task.description}</p>

                          <div className="pt-2 border-t border-[#171717]/[0.12] flex items-center justify-between font-mono text-xs text-[#333333]/65">
                            <span className="truncate max-w-[140px]">{task.projectTitle}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#C83E00]" />
                              {task.loggedMinutes}m
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* LIST VIEW */
          <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-5 overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="text-xs uppercase tracking-wider text-[#5C524B] border-b border-[#171717]/[0.12]">
                  <th className="pb-3">Task</th>
                  <th className="pb-3">Project</th>
                  <th className="pb-3">Priority</th>
                  <th className="pb-3">Due</th>
                  <th className="pb-3">Logged</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => (
                  <tr
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className="border-b border-[#171717]/[0.12] hover:bg-[#F8EEE8]/60 cursor-pointer"
                  >
                    <td className="py-3.5 pr-3 font-sans font-bold text-[#333333]">{task.title}</td>
                    <td className="py-3.5 pr-3 text-[#333333]/75">{task.projectTitle}</td>
                    <td className="py-3.5 pr-3 uppercase text-[#C83E00] font-bold">{task.priority}</td>
                    <td className="py-3.5 pr-3">{formatDate(task.dueDate)}</td>
                    <td className="py-3.5 pr-3 tabular-nums">{task.loggedMinutes}m</td>
                    <td className="py-3.5 text-right uppercase font-bold">{task.status.replace('_', ' ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Assigned Projects (Financials Redacted) */}
        <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#171717]/[0.12] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-[#F0E3DA] border border-[#FF5400]/30 flex items-center justify-center text-[#C83E00]">
                <FolderGit2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#333333]">
                  Active Studio Projects (Delivery View)
                </h2>
                <p className="font-mono text-xs text-[#333333]/65">
                  Staging environments, repositories, and milestone progress
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((proj) => (
              <div key={proj.id} className="rounded-2xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#C83E00] font-bold">
                      {proj.service}
                    </span>
                    <h3 className="text-lg font-extrabold uppercase text-[#333333]">{proj.title}</h3>
                    <p className="font-mono text-xs text-[#333333]/70">Client: {proj.clientName}</p>
                  </div>
                  <span className="text-2xl font-extrabold tabular-nums text-[#C83E00]">{proj.progress}%</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {proj.stagingUrl && (
                    <a
                      href={proj.stagingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#171717]/[0.24] font-mono text-xs uppercase tracking-wider text-[#333333] hover:border-[#FF5400]"
                    >
                      <PlayCircle className="w-3 h-3" />
                      <span>Staging</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                  {proj.repositoryUrl && (
                    <a
                      href={proj.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#171717]/[0.24] font-mono text-xs uppercase tracking-wider text-[#333333] hover:border-[#FF5400]"
                    >
                      <span>Repository</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#333333]/60 backdrop-blur-sm px-4 py-8"
          onClick={() => setSelectedTask(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#FFFFFF] border border-[#171717]/[0.24] rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#171717]/[0.12]">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#C83E00] font-bold">
                  {selectedTask.projectTitle}
                </span>
                <h2 className="text-2xl font-extrabold uppercase text-[#333333] mt-0.5">{selectedTask.title}</h2>
                <p className="text-xs text-[#333333]/75 mt-1">{selectedTask.description}</p>
              </div>
              <button
                onClick={() => setSelectedTask(null)}
                className="w-8 h-8 rounded-full bg-[#F8EEE8] border border-[#171717]/[0.24] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Status Switcher */}
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-[#333333]/70 mb-2">
                Update Task Status
              </label>
              <div className="flex flex-wrap gap-2">
                {COLUMNS.map((col) => (
                  <button
                    key={col.id}
                    disabled={busy}
                    onClick={() => handleUpdateTask(selectedTask.id, { status: col.id })}
                    className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      selectedTask.status === col.id
                        ? 'bg-[#FF5400] text-[#171717] font-bold'
                        : 'bg-[#F8EEE8] border border-[#171717]/[0.24] text-[#333333]'
                    }`}
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Log Time */}
            <div className="rounded-2xl border border-[#171717]/[0.12] bg-[#F8EEE8] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-[#333333] flex items-center gap-1.5">
                  <Timer className="w-4 h-4 text-[#C83E00]" />
                  Log Time Worked
                </span>
                <span className="font-mono text-xs font-bold text-[#C83E00]">
                  Total: {selectedTask.loggedMinutes} mins
                </span>
              </div>
              <div className="grid sm:grid-cols-3 gap-2.5">
                <input
                  type="number"
                  min={1}
                  value={minutesInput}
                  onChange={(e) => setMinutesInput(e.target.value)}
                  placeholder="Minutes (e.g. 45)"
                  className="bg-[#FFFFFF] border border-[#171717]/[0.24] rounded-xl px-3 py-2 text-xs text-[#333333]"
                />
                <input
                  value={logNote}
                  onChange={(e) => setLogNote(e.target.value)}
                  placeholder="Work summary note..."
                  className="bg-[#FFFFFF] border border-[#171717]/[0.24] rounded-xl px-3 py-2 text-xs text-[#333333]"
                />
                <button
                  disabled={busy || !Number(minutesInput)}
                  onClick={() =>
                    handleUpdateTask(selectedTask.id, {
                      loggedMinutes: Number(minutesInput),
                      logNote: logNote.trim() || undefined,
                    })
                  }
                  className="two26-btn-orange !py-2 !px-4 text-xs justify-center cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log Mins</span>
                </button>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto pt-2 border-t border-[#171717]/[0.12]">
                {selectedTask.timeLogs.length === 0 ? (
                  <p className="font-mono text-xs text-[#333333]/65">No time logs recorded yet.</p>
                ) : (
                  selectedTask.timeLogs.map((log) => (
                    <div key={log.id} className="rounded-2xl bg-[#FFFFFF] border border-[#171717]/[0.12] p-3 text-xs">
                      <div className="flex justify-between font-mono text-xs text-[#333333]/65 mb-1">
                        <span className="font-bold text-[#333333]">
                          {log.userName} · {log.minutes}m
                        </span>
                        <span>{timeAgo(log.at)}</span>
                      </div>
                      <p className="text-[#333333]/85">{log.note}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Comments Thread */}
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold uppercase text-[#333333] flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-[#C83E00]" />
                Delivery Notes &amp; Comments ({selectedTask.comments.length})
              </span>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {selectedTask.comments.map((c) => (
                  <div key={c.id} className="rounded-2xl bg-[#F8EEE8] border border-[#171717]/[0.12] p-3 text-xs">
                    <div className="flex justify-between font-mono text-xs text-[#333333]/65 mb-1">
                      <span className="font-bold text-[#333333]">{c.authorName}</span>
                      <span>{timeAgo(c.createdAt)}</span>
                    </div>
                    <p className="text-[#333333]/85">{c.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Post an engineering or design update..."
                  className="flex-1 bg-[#F8EEE8] border border-[#171717]/[0.24] rounded-2xl px-3.5 py-2.5 text-xs text-[#333333]"
                />
                <button
                  disabled={busy || !commentText.trim()}
                  onClick={() => handleUpdateTask(selectedTask.id, { commentText: commentText.trim() })}
                  className="two26-btn-orange !py-2.5 !px-5 text-xs cursor-pointer disabled:opacity-50"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
