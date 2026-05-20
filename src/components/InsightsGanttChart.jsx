import React, { useState } from 'react';
import { Calendar, AlertCircle, CheckCircle } from 'lucide-react';

const InsightsGanttChart = () => {
  const [view, setView] = useState('all');

  const startDate = new Date('2026-01-05');
  const endDate = new Date('2026-04-06');

  const weeks = [];
  let currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    weeks.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 7);
  }

  const getPosition = (date) => {
    const dateObj = new Date(date);
    const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
    const daysPassed = (dateObj - startDate) / (1000 * 60 * 60 * 24);
    return (daysPassed / totalDays) * 100;
  };

  const getWidth = (start, end) => {
    return getPosition(end) - getPosition(start);
  };

  const formatWeek = (date) => {
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate();
    return `${month} ${day}`;
  };

  const tasks = {
    redesign: [
      { name: 'Requirements Gathering', start: '2026-01-05', end: '2026-01-16', color: 'bg-purple-400', milestone: false },
      { name: 'Mockup Round 1', start: '2026-01-14', end: '2026-01-21', color: 'bg-purple-500', milestone: false },
      { name: 'Requirements Freeze', start: '2026-01-19', end: '2026-01-19', color: 'bg-red-500', milestone: true },
      { name: 'Mockup Round 2', start: '2026-01-22', end: '2026-01-28', color: 'bg-purple-500', milestone: false },
      { name: 'Design Sign-off', start: '2026-01-28', end: '2026-01-28', color: 'bg-red-500', milestone: true },
      { name: 'Jira Tickets Drafted', start: '2026-01-28', end: '2026-01-30', color: 'bg-purple-300', milestone: false },
      { name: 'Sprint 76: Redesign Execution', start: '2026-02-16', end: '2026-02-27', color: 'bg-purple-600', milestone: false },
      { name: 'Sprint 77: Redesign Cont\'d', start: '2026-03-02', end: '2026-03-13', color: 'bg-purple-600', milestone: false },
      { name: 'Sprint 78: Bug Fixes', start: '2026-03-16', end: '2026-03-27', color: 'bg-purple-700', milestone: false },
    ],
    api: [
      { name: 'Schema Alignment', start: '2026-01-12', end: '2026-01-23', color: 'bg-blue-400', milestone: false },
      { name: 'Mockup Review', start: '2026-01-19', end: '2026-01-28', color: 'bg-blue-500', milestone: false },
      { name: 'Schema Sign-off', start: '2026-01-26', end: '2026-01-26', color: 'bg-red-500', milestone: true },
      { name: 'Jira Tickets', start: '2026-01-26', end: '2026-01-28', color: 'bg-blue-300', milestone: false },
      { name: 'Sprint 75: Schema & API Dev', start: '2026-02-02', end: '2026-02-13', color: 'bg-blue-600', milestone: false },
      { name: 'Test Plan Development', start: '2026-02-02', end: '2026-02-20', color: 'bg-blue-400', milestone: false },
      { name: 'Sprint 76: E2E Testing Round 1', start: '2026-02-23', end: '2026-02-27', color: 'bg-blue-700', milestone: false },
      { name: 'Go/No-Go Decision', start: '2026-02-27', end: '2026-02-27', color: 'bg-red-500', milestone: true },
      { name: 'Sprint 77: Bug Fixes', start: '2026-03-02', end: '2026-03-13', color: 'bg-blue-600', milestone: false },
      { name: 'Sprint 78: E2E Testing Round 2', start: '2026-03-23', end: '2026-03-27', color: 'bg-blue-700', milestone: false },
      { name: 'Partner Prod Push', start: '2026-03-30', end: '2026-04-03', color: 'bg-green-500', milestone: false },
    ],
    csv: [
      { name: 'Mockup Review', start: '2026-01-19', end: '2026-01-28', color: 'bg-teal-500', milestone: false },
      { name: 'Data Attribute Sign-off', start: '2026-01-26', end: '2026-01-26', color: 'bg-red-500', milestone: true },
      { name: 'File Share Complete', start: '2026-02-02', end: '2026-02-02', color: 'bg-red-500', milestone: true },
      { name: 'Jira Tickets', start: '2026-01-26', end: '2026-01-28', color: 'bg-teal-300', milestone: false },
      { name: 'Sprint 75: Development', start: '2026-02-02', end: '2026-02-13', color: 'bg-teal-600', milestone: false },
      { name: 'Data Load into Platform', start: '2026-02-02', end: '2026-03-20', color: 'bg-teal-400', milestone: false },
      { name: 'Go/No-Go Decision', start: '2026-02-27', end: '2026-02-27', color: 'bg-red-500', milestone: true },
      { name: 'Public Launch', start: '2026-03-30', end: '2026-04-03', color: 'bg-green-500', milestone: false },
    ],
    sprints: [
      { name: 'Sprint 74 (Deploy Feb 7)', start: '2026-01-19', end: '2026-01-30', color: 'bg-gray-400', milestone: false },
      { name: 'Sprint 75 (Deploy Feb 21)', start: '2026-02-02', end: '2026-02-13', color: 'bg-gray-400', milestone: false },
      { name: 'Sprint 76 (Deploy Mar 7)', start: '2026-02-16', end: '2026-02-27', color: 'bg-gray-400', milestone: false },
      { name: 'Sprint 77 (Deploy Mar 21)', start: '2026-03-02', end: '2026-03-13', color: 'bg-gray-400', milestone: false },
      { name: 'Sprint 78 (Deploy Apr 4)', start: '2026-03-16', end: '2026-03-27', color: 'bg-gray-400', milestone: false },
      { name: 'LAUNCH', start: '2026-03-30', end: '2026-04-03', color: 'bg-green-600', milestone: false },
    ]
  };

  const filteredTasks = view === 'all'
    ? [...tasks.sprints, ...tasks.redesign, ...tasks.api, ...tasks.csv]
    : view === 'redesign'
    ? [...tasks.sprints, ...tasks.redesign]
    : view === 'api'
    ? [...tasks.sprints, ...tasks.api]
    : [...tasks.sprints, ...tasks.csv];

  return (
    <div className="w-full h-full bg-gray-50 p-6 overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Insights Public Launch - Q1 2026 Timeline
          </h1>
          <p className="text-gray-600">
            Four interconnected workstreams: Production Location Redesign, API Updates, Data Downloads, Partner Integration
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">View:</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setView('all')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === 'all' ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Workstreams
              </button>
              <button
                onClick={() => setView('redesign')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === 'redesign' ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`}
              >
                PL Redesign
              </button>
              <button
                onClick={() => setView('api')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === 'api' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                }`}
              >
                API Partners
              </button>
              <button
                onClick={() => setView('csv')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === 'csv' ? 'bg-teal-600 text-white' : 'bg-teal-100 text-teal-700 hover:bg-teal-200'
                }`}
              >
                CSV/Excel Partners
              </button>
            </div>
          </div>

          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span className="text-gray-700">PL Redesign</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-gray-700">API Partners</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-teal-500 rounded"></div>
              <span className="text-gray-700">CSV/Excel Partners</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-400 rounded"></div>
              <span className="text-gray-700">Sprint Schedule</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span className="text-gray-700">Critical Milestone</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
          <div className="border-b border-gray-200 p-4">
            <div className="flex min-w-max">
              <div className="w-64 flex-shrink-0"></div>
              <div className="flex-1 relative h-16" style={{ minWidth: '800px' }}>
                <div className="absolute inset-0 flex text-xs font-medium text-gray-600">
                  {weeks.map((week, idx) => (
                    <div
                      key={idx}
                      className="border-r border-gray-200 px-1 text-center flex items-center justify-center"
                      style={{ width: `${100 / weeks.length}%` }}
                    >
                      {formatWeek(week)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100 min-w-max">
            {filteredTasks.map((task, idx) => (
              <div key={idx} className="flex hover:bg-gray-50 transition-colors">
                <div className="w-64 flex-shrink-0 p-3 flex items-center gap-2">
                  {task.milestone && <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />}
                  <span className="text-sm font-medium text-gray-900 truncate">{task.name}</span>
                </div>
                <div className="flex-1 relative h-12 border-l border-gray-200" style={{ minWidth: '800px' }}>
                  <div className="absolute inset-0 flex">
                    {weeks.map((_, idx) => (
                      <div
                        key={idx}
                        className="border-r border-gray-100"
                        style={{ width: `${100 / weeks.length}%` }}
                      ></div>
                    ))}
                  </div>

                  {task.milestone ? (
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 border-2 border-white shadow-md transform rotate-45"
                      style={{ left: `${getPosition(task.start)}%` }}
                    />
                  ) : (
                    <div
                      className={`absolute top-2 bottom-2 ${task.color} rounded shadow-sm flex items-center justify-center text-white text-xs font-medium px-2 overflow-hidden`}
                      style={{
                        left: `${getPosition(task.start)}%`,
                        width: `${getWidth(task.start, task.end)}%`
                      }}
                    >
                      {getWidth(task.start, task.end) > 4 && (
                        <span className="truncate">{task.name}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900 mb-1">Critical Checkpoints</h3>
                <ul className="text-sm text-red-800 space-y-1">
                  <li>• Jan 19: Requirements Freeze</li>
                  <li>• Jan 28: Design Sign-off (No changes after)</li>
                  <li>• Feb 27: Go/No-Go Decision (API & CSV)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-900 mb-1">Launch Window</h3>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Mar 30 - Apr 3: Public Launch</li>
                  <li>• All workstreams go live together</li>
                  <li>• No external dates before UAT confirms readiness</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h3 className="font-semibold text-amber-900 mb-2">Timeline Notes:</h3>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>• API Partners (amfori, Worldly, Ulula) have tight, inflexible timelines</li>
            <li>• CSV/Excel Partners (SLCP, PEFC, Labor Solutions) have flexible timelines dependent on data load LOE</li>
            <li>• Any data source missing testing deadlines automatically defers to Q2</li>
            <li>• Cross-workstream integration required - if one fails, all affected</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InsightsGanttChart;
