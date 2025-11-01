import React, { useState } from 'react';
import { pb } from '../../lib/pocketbase';

interface PickedQ { id: string; stem: string; chapter?: string; exam?: string; difficulty?: string; }

const CreateTest: React.FC = () => {
  const [name, setName] = useState('');
  const [duration, setDuration] = useState(180);
  const [negative, setNegative] = useState(0);
  const [filters, setFilters] = useState({ text: '', exam: '', difficulty: '', chapter: '' });
  const [results, setResults] = useState<PickedQ[]>([]);
  const [picked, setPicked] = useState<PickedQ[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const load = async () => {
    const parts: string[] = [];
    if (filters.text) parts.push(`stem~"${filters.text}"`);
    if (filters.exam) parts.push(`exam="${filters.exam}"`);
    if (filters.difficulty) parts.push(`difficulty="${filters.difficulty}"`);
    if (filters.chapter) parts.push(`chapter~"${filters.chapter}"`);
    const filter = parts.join(' && ');
    const res = await pb.collection('questions').getList(1, 50, { filter });
    setResults(res.items as any);
  };

  const createTest = async () => {
    setMsg(null);
    try {
      const test = await pb.collection('tests').create({ name, duration_minutes: duration, negative_marking: negative });
      for (const q of picked) {
        await pb.collection('test_questions').create({ test: test.id, question: q.id, marks: 4 });
      }
      setMsg('Test created');
      setName(''); setPicked([]);
    } catch (err: any) {
      setMsg(err?.message || 'Failed to create test');
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Create Test</h1>
      {msg && <div className="p-3 bg-green-50 text-green-700 border border-green-200 rounded">{msg}</div>}

      <section className="bg-white rounded-2xl shadow p-6 space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          <input placeholder="Test name" value={name} onChange={e=>setName(e.target.value)} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Duration (minutes)" value={duration} onChange={e=>setDuration(Number(e.target.value))} className="border rounded px-3 py-2" />
          <input type="number" placeholder="Negative marking (e.g. -1)" value={negative} onChange={e=>setNegative(Number(e.target.value))} className="border rounded px-3 py-2" />
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold">Find Questions</h2>
        <div className="grid md:grid-cols-4 gap-3">
          <input placeholder="Text" value={filters.text} onChange={e=>setFilters({ ...filters, text: e.target.value })} className="border rounded px-3 py-2" />
          <input placeholder="Chapter" value={filters.chapter} onChange={e=>setFilters({ ...filters, chapter: e.target.value })} className="border rounded px-3 py-2" />
          <select value={filters.exam} onChange={e=>setFilters({ ...filters, exam: e.target.value })} className="border rounded px-3 py-2">
            <option value="">Exam</option>
            <option value="JEE_MAIN">JEE Main</option>
            <option value="JEE_ADVANCED">JEE Advanced</option>
            <option value="OLYMPIAD">Olympiad</option>
          </select>
          <select value={filters.difficulty} onChange={e=>setFilters({ ...filters, difficulty: e.target.value })} className="border rounded px-3 py-2">
            <option value="">Difficulty</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
        </div>
        <button onClick={load} className="px-3 py-2 rounded bg-gray-100">Search</button>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <h3 className="font-semibold mb-2">Results</h3>
            <div className="space-y-2 max-h-96 overflow-auto border rounded p-2">
              {results.map((r:any) => (
                <div key={r.id} className="p-2 border rounded flex items-center justify-between">
                  <div>
                    <div className="font-medium line-clamp-2">{r.stem}</div>
                    <div className="text-xs text-gray-600">{r.exam} • {r.chapter} • {r.difficulty}</div>
                  </div>
                  <button onClick={()=> setPicked(p => p.find(x=>x.id===r.id)? p : [...p, r])} className="px-2 py-1 bg-green-600 text-white rounded">Add</button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Picked ({picked.length})</h3>
            <div className="space-y-2 max-h-96 overflow-auto border rounded p-2">
              {picked.map((r:any) => (
                <div key={r.id} className="p-2 border rounded flex items-center justify-between">
                  <div className="font-medium line-clamp-2">{r.stem}</div>
                  <button onClick={()=> setPicked(p => p.filter(x=>x.id!==r.id))} className="px-2 py-1 bg-gray-100 rounded">Remove</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button onClick={createTest} className="bg-green-600 text-white px-4 py-2 rounded">Create Test</button>
        </div>
      </section>
    </div>
  );
};

export default CreateTest;
