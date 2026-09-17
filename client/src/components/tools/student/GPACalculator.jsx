import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calculator, RefreshCw } from 'lucide-react';
import { formatNumber } from '../../../utils/calculatorEngine.js';

export function GPACalculator() {
  const [courses, setCourses] = useState([
    { id: 1, name: 'Class 1', credits: '3', grade: '4.0' },
    { id: 2, name: 'Class 2', credits: '4', grade: '3.0' },
    { id: 3, name: 'Class 3', credits: '3', grade: '2.0' }
  ]);
  const [gpa, setGpa] = useState(0);
  const [totalCredits, setTotalCredits] = useState(0);

  const gradeScale = [
    { label: 'A (4.0)', value: '4.0' },
    { label: 'A- (3.7)', value: '3.7' },
    { label: 'B+ (3.3)', value: '3.3' },
    { label: 'B (3.0)', value: '3.0' },
    { label: 'B- (2.7)', value: '2.7' },
    { label: 'C+ (2.3)', value: '2.3' },
    { label: 'C (2.0)', value: '2.0' },
    { label: 'C- (1.7)', value: '1.7' },
    { label: 'D+ (1.3)', value: '1.3' },
    { label: 'D (1.0)', value: '1.0' },
    { label: 'F (0.0)', value: '0.0' }
  ];

  useEffect(() => {
    let totalPts = 0;
    let totalCrs = 0;

    courses.forEach(course => {
      const cred = parseFloat(course.credits);
      const grValue = parseFloat(course.grade);

      if (!isNaN(cred) && !isNaN(grValue)) {
        totalPts += cred * grValue;
        totalCrs += cred;
      }
    });

    setTotalCredits(totalCrs);
    setGpa(totalCrs > 0 ? totalPts / totalCrs : 0);
  }, [courses]);

  const handleAddCourse = () => {
    const nextId = courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1;
    setCourses(prev => [
      ...prev,
      { id: nextId, name: `Class ${nextId}`, credits: '3', grade: '4.0' }
    ]);
  };

  const handleCourseChange = (id, field, val) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, [field]: val } : c));
  };

  const handleRemoveCourse = (id) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const handleReset = () => {
    setCourses([
      { id: 1, name: 'Class 1', credits: '3', grade: '4.0' }
    ]);
  };

  return (
    <div class="space-y-6">
      
      {/* GPA Header display cards */}
      <div class="grid grid-cols-2 gap-4 bg-slate-50 p-5 rounded-card border border-slate-100 text-center">
        <div class="space-y-1">
          <span class="text-xs text-slate-500 font-bold block uppercase tracking-wider">Calculated GPA</span>
          <span class="text-3xl font-extrabold text-brand-600 block">{formatNumber(gpa, 2, false)}</span>
        </div>
        <div class="space-y-1 border-l border-slate-200">
          <span class="text-xs text-slate-500 font-bold block uppercase tracking-wider">Total Credits</span>
          <span class="text-3xl font-extrabold text-slate-800 block">{totalCredits}</span>
        </div>
      </div>

      {/* Courses form table */}
      <div class="space-y-3">
        <h3 class="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-50 pb-2">Class Workloads</h3>
        {courses.map((course, idx) => (
          <div key={course.id} class="flex items-center gap-2 sm:gap-4 animate-fade-in-up">
            
            {/* Class name input */}
            <input
              type="text"
              value={course.name}
              onChange={(e) => handleCourseChange(course.id, 'name', e.target.value)}
              placeholder="e.g. Calculus"
              class="w-[45%] text-xs py-2 px-3"
            />

            {/* Credit Hours Input */}
            <input
              type="number"
              value={course.credits}
              onChange={(e) => handleCourseChange(course.id, 'credits', e.target.value)}
              placeholder="Credits"
              min="0"
              class="w-[20%] text-xs py-2 px-3 text-center"
            />

            {/* Grade Selector */}
            <select
              value={course.grade}
              onChange={(e) => handleCourseChange(course.id, 'grade', e.target.value)}
              class="w-[30%] text-xs py-2 px-3 font-semibold"
            >
              {gradeScale.map(scale => (
                <option key={scale.value} value={scale.value}>{scale.label}</option>
              ))}
            </select>

            {/* Delete button */}
            <button
              type="button"
              onClick={() => handleRemoveCourse(course.id)}
              disabled={courses.length <= 1}
              class="p-2 text-rose-500 hover:bg-rose-50 disabled:text-slate-300 rounded-full transition-all shrink-0"
              title="Remove course row"
            >
              <Trash2 class="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Controller Buttons */}
      <div class="flex items-center justify-between pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={handleAddCourse}
          class="btn-secondary text-xs py-2.5"
        >
          <Plus class="h-4 w-4" /> Add Class
        </button>
        <button
          type="button"
          onClick={handleReset}
          class="btn-secondary text-xs py-2.5 text-slate-500 hover:text-slate-700"
        >
          <RefreshCw class="h-3.5 w-3.5" /> Clear All
        </button>
      </div>

    </div>
  );
}

export default GPACalculator;
