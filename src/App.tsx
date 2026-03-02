import { useState, useMemo } from 'react'
import './index.css'

interface Task {
  id: string
  title: string
  project: string
  priority: 'P0' | 'P1' | 'P2' | 'P3'
  dueDate: string
  daysOverdue: number
  daysStagnant: number
  urgency: 'urgent' | 'not-urgent'
  importance: 'important' | 'not-important'
}

// Simulated task data based on real Notion patterns
const SAMPLE_TASKS: Task[] = [
  { id: '1', title: 'Follow up with school principal about pilot program', project: 'Ark Academy', priority: 'P1', dueDate: '2026-02-13', daysOverdue: 18, daysStagnant: 20, urgency: 'urgent', importance: 'important' },
  { id: '2', title: 'Draft grant application for Oilyburger', project: 'Oilyburger', priority: 'P1', dueDate: '2026-02-15', daysOverdue: 16, daysStagnant: 18, urgency: 'urgent', importance: 'important' },
  { id: '3', title: 'Update Woojoosnt portfolio website', project: 'Woojoosnt', priority: 'P2', dueDate: '2026-03-05', daysOverdue: 0, daysStagnant: 5, urgency: 'not-urgent', importance: 'important' },
  { id: '4', title: 'Review Ark Academy curriculum feedback', project: 'Ark Academy', priority: 'P1', dueDate: '2026-02-20', daysOverdue: 11, daysStagnant: 14, urgency: 'urgent', importance: 'important' },
  { id: '5', title: 'Schedule InBody scan appointment', project: 'Personal', priority: 'P3', dueDate: '2026-03-10', daysOverdue: 0, daysStagnant: 2, urgency: 'not-urgent', importance: 'not-important' },
  { id: '6', title: 'Research FastAPI deployment patterns', project: 'Learning', priority: 'P2', dueDate: '2026-03-08', daysOverdue: 0, daysStagnant: 3, urgency: 'not-urgent', importance: 'important' },
  { id: '7', title: 'Reply to pending Slack messages', project: 'Woojoosnt', priority: 'P2', dueDate: '2026-03-03', daysOverdue: 0, daysStagnant: 1, urgency: 'urgent', importance: 'not-important' },
  { id: '8', title: 'Fix Notion grant DB endpoint', project: 'Ops', priority: 'P0', dueDate: '2026-03-01', daysOverdue: 2, daysStagnant: 4, urgency: 'urgent', importance: 'important' },
]

// Auto-prioritization algorithm
function calculateTaskScore(task: Task): number {
  let score = 0
  
  // Priority weight (0-40 points)
  const priorityWeights = { 'P0': 40, 'P1': 30, 'P2': 20, 'P3': 10 }
  score += priorityWeights[task.priority]
  
  // Overdue penalty (up to 30 points)
  score += Math.min(task.daysOverdue * 3, 30)
  
  // Stagnation penalty (up to 15 points)
  score += Math.min(task.daysStagnant * 1.5, 15)
  
  // Urgency bonus (10 points)
  if (task.urgency === 'urgent') score += 10
  
  // Importance bonus (5 points)
  if (task.importance === 'important') score += 5
  
  return Math.round(score)
}

const PROJECT_COLORS: Record<string, string> = {
  'Ark Academy': 'bg-emerald-500',
  'Woojoosnt': 'bg-violet-500',
  'Oilyburger': 'bg-amber-500',
  'Personal': 'bg-rose-500',
  'Learning': 'bg-cyan-500',
  'Ops': 'bg-orange-500',
}

export default function App() {
  const [view, setView] = useState<'focus' | 'matrix'>('focus')
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  const scoredTasks = useMemo(() => {
    return SAMPLE_TASKS
      .map(task => ({ ...task, score: calculateTaskScore(task) }))
      .sort((a, b) => b.score - a.score)
  }, [])

  const topThree = scoredTasks.slice(0, 3)
  const matrixTasks = {
    'urgent-important': scoredTasks.filter(t => t.urgency === 'urgent' && t.importance === 'important'),
    'not-urgent-important': scoredTasks.filter(t => t.urgency === 'not-urgent' && t.importance === 'important'),
    'urgent-not-important': scoredTasks.filter(t => t.urgency === 'urgent' && t.importance === 'not-important'),
    'not-urgent-not-important': scoredTasks.filter(t => t.urgency === 'not-urgent' && t.importance === 'not-important'),
  }

  const toggleComplete = (id: string) => {
    const newCompleted = new Set(completed)
    if (newCompleted.has(id)) {
      newCompleted.delete(id)
    } else {
      newCompleted.add(id)
    }
    setCompleted(newCompleted)
  }

  const getPriorityBadge = (p: string) => {
    const colors: Record<string, string> = {
      'P0': 'bg-red-500 text-white',
      'P1': 'bg-orange-500 text-white',
      'P2': 'bg-yellow-500 text-black',
      'P3': 'bg-slate-400 text-white',
    }
    return <span className={`text-xs font-bold px-2 py-0.5 rounded ${colors[p]}`}>{p}</span>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Smart Task Prioritizer
              </h1>
              <p className="text-slate-400 mt-1">Auto-scored by urgency, importance, and stagnation</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setView('focus')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  view === 'focus' ? 'bg-cyan-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Top 3 Focus
              </button>
              <button
                onClick={() => setView('matrix')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  view === 'matrix' ? 'bg-violet-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                Eisenhower Matrix
              </button>
            </div>
          </div>
          
          {/* Stats bar */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
              <div className="text-2xl font-bold text-red-400">{scoredTasks.filter(t => t.daysOverdue > 0).length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Overdue</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
              <div className="text-2xl font-bold text-orange-400">{scoredTasks.filter(t => t.priority === 'P0' || t.priority === 'P1').length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">P0/P1 Tasks</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
              <div className="text-2xl font-bold text-yellow-400">{completed.size}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Completed</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
              <div className="text-2xl font-bold text-emerald-400">{scoredTasks.length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Total Tasks</div>
            </div>
          </div>
        </header>

        {/* Focus View */}
        {view === 'focus' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-semibold">Today's Top 3</span>
              <span className="text-sm text-slate-400">(highest auto-score)</span>
            </div>
            
            {topThree.map((task, index) => (
              <div
                key={task.id}
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  completed.has(task.id)
                    ? 'bg-slate-800/30 border-slate-700 opacity-60'
                    : 'bg-slate-800/80 border-slate-600 hover:border-cyan-500/50'
                }`}
              >
                {/* Rank badge */}
                <div className={`absolute left-0 top-0 bottom-0 w-2 ${
                  index === 0 ? 'bg-gradient-to-b from-yellow-400 to-amber-500' :
                  index === 1 ? 'bg-gradient-to-b from-slate-300 to-slate-400' :
                  'bg-gradient-to-b from-amber-600 to-amber-700'
                }`} />
                
                <div className="p-5 pl-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl font-bold text-slate-500">#{index + 1}</span>
                        {getPriorityBadge(task.priority)}
                        <span className={`text-xs px-2 py-0.5 rounded-full ${PROJECT_COLORS[task.project] || 'bg-slate-500'} text-white`}>
                          {task.project}
                        </span>
                        <span className="text-xs font-mono bg-slate-700 px-2 py-0.5 rounded text-cyan-400">
                          Score: {task.score}
                        </span>
                      </div>
                      <h3 className={`text-lg font-medium ${completed.has(task.id) ? 'line-through text-slate-500' : 'text-white'}`}>
                        {task.title}
                      </h3>
                      <div className="flex items-center gap-4 mt-2 text-sm">
                        {task.daysOverdue > 0 && (
                          <span className="text-red-400 font-medium">
                            ⚠️ {task.daysOverdue} days overdue
                          </span>
                        )}
                        {task.daysStagnant > 7 && (
                          <span className="text-orange-400">
                            Stagnant: {task.daysStagnant} days
                          </span>
                        )}
                        <span className="text-slate-400">Due: {task.dueDate}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleComplete(task.id)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        completed.has(task.id)
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-500 hover:border-emerald-400'
                      }`}
                    >
                      {completed.has(task.id) && '✓'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Algorithm explanation */}
            <div className="mt-8 p-4 bg-slate-800/30 rounded-xl border border-slate-700">
              <h4 className="font-semibold text-slate-300 mb-2">Scoring Algorithm</h4>
              <div className="text-sm text-slate-400 space-y-1">
                <p>• Priority: P0=40pts, P1=30pts, P2=20pts, P3=10pts</p>
                <p>• Overdue: +3pts per day (max 30)</p>
                <p>• Stagnation: +1.5pts per day idle (max 15)</p>
                <p>• Urgent: +10pts | Important: +5pts</p>
              </div>
            </div>
          </div>
        )}

        {/* Matrix View */}
        {view === 'matrix' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Urgent + Important */}
            <div className="bg-gradient-to-br from-red-900/40 to-red-800/20 rounded-2xl p-4 border border-red-700/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-red-300">Do First</h3>
                <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">Urgent + Important</span>
              </div>
              <div className="space-y-2">
                {matrixTasks['urgent-important'].map(task => (
                  <div key={task.id} className="bg-slate-900/60 rounded-lg p-3 text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      {getPriorityBadge(task.priority)}
                      <span className="text-xs text-slate-400">{task.project}</span>
                    </div>
                    <p className={completed.has(task.id) ? 'line-through text-slate-500' : 'text-white'}>{task.title}</p>
                  </div>
                ))}
                {matrixTasks['urgent-important'].length === 0 && (
                  <p className="text-slate-500 text-sm italic">No tasks in this quadrant</p>
                )}
              </div>
            </div>

            {/* Not Urgent + Important */}
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 rounded-2xl p-4 border border-blue-700/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-blue-300">Schedule</h3>
                <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">Not Urgent + Important</span>
              </div>
              <div className="space-y-2">
                {matrixTasks['not-urgent-important'].map(task => (
                  <div key={task.id} className="bg-slate-900/60 rounded-lg p-3 text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      {getPriorityBadge(task.priority)}
                      <span className="text-xs text-slate-400">{task.project}</span>
                    </div>
                    <p className={completed.has(task.id) ? 'line-through text-slate-500' : 'text-white'}>{task.title}</p>
                  </div>
                ))}
                {matrixTasks['not-urgent-important'].length === 0 && (
                  <p className="text-slate-500 text-sm italic">No tasks in this quadrant</p>
                )}
              </div>
            </div>

            {/* Urgent + Not Important */}
            <div className="bg-gradient-to-br from-yellow-900/40 to-yellow-800/20 rounded-2xl p-4 border border-yellow-700/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-yellow-300">Delegate</h3>
                <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">Urgent + Not Important</span>
              </div>
              <div className="space-y-2">
                {matrixTasks['urgent-not-important'].map(task => (
                  <div key={task.id} className="bg-slate-900/60 rounded-lg p-3 text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      {getPriorityBadge(task.priority)}
                      <span className="text-xs text-slate-400">{task.project}</span>
                    </div>
                    <p className={completed.has(task.id) ? 'line-through text-slate-500' : 'text-white'}>{task.title}</p>
                  </div>
                ))}
                {matrixTasks['urgent-not-important'].length === 0 && (
                  <p className="text-slate-500 text-sm italic">No tasks in this quadrant</p>
                )}
              </div>
            </div>

            {/* Not Urgent + Not Important */}
            <div className="bg-gradient-to-br from-slate-800/40 to-slate-700/20 rounded-2xl p-4 border border-slate-600/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-slate-300">Eliminate</h3>
                <span className="text-xs bg-slate-500/20 text-slate-300 px-2 py-1 rounded">Not Urgent + Not Important</span>
              </div>
              <div className="space-y-2">
                {matrixTasks['not-urgent-not-important'].map(task => (
                  <div key={task.id} className="bg-slate-900/60 rounded-lg p-3 text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      {getPriorityBadge(task.priority)}
                      <span className="text-xs text-slate-400">{task.project}</span>
                    </div>
                    <p className={completed.has(task.id) ? 'line-through text-slate-500' : 'text-white'}>{task.title}</p>
                  </div>
                ))}
                {matrixTasks['not-urgent-not-important'].length === 0 && (
                  <p className="text-slate-500 text-sm italic">No tasks in this quadrant</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-500 text-sm">
          <p>Built by Alice | Nightly Build — March 3, 2026</p>
          <p className="mt-1">Auto-prioritization based on due date × priority × stagnation</p>
        </footer>
      </div>
    </div>
  )
}
