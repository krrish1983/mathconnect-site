import React, { useMemo, useState } from 'react';
import { pb } from '../../lib/pocketbase';
import type { Difficulty, ExamType, QuestionRecord, QuestionType } from '../../types/question';

const QuestionBank: React.FC = () => {
  const [q, setQ] = useState<QuestionRecord>({ stem: '', type: 'SCQ' });
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [search, setSearch] = useState({ text: '', exam: '', chapter: '' });
  const [items, setItems] = useState<any[]>([]);

  const isChoice = useMemo(() => q.type === 'SCQ' || q.type === 'MCQ' || q.type === 'MATRIX', [q.type]);

  const addOption = () => {
    const next = (q.options || []).concat([{ id: String.fromCharCode(65 + (q.options?.length || 0)), text: '' }]);
    setQ({ ...q, options: next });
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg(null);
    try {
      const form = new FormData();
      form.append('stem', q.stem);
      form.append('type', q.type);
      if (q.passage) form.append('passage', q.passage);
      if (q.options) form.append('options', JSON.stringify(q.options));
      if (q.correct !== undefined) form.append('correct', JSON.stringify(q.correct));
      if (q.solution) form.append('solution', q.solution);
      if (q.chapter) form.append('chapter', q.chapter);
      if (q.exam) form.append('exam', q.exam as ExamType);
      if (q.difficulty) form.append('difficulty', q.difficulty as Difficulty);
      if (q.tags) form.append('tags', JSON.stringify(q.tags));
      if (file) form.append('source_pdf', file);
      if (image) form.append('source_image', image);
      await pb.collection('questions').create(form);
      setMsg('Question saved');
      setQ({ stem: '', type: 'SCQ' }); setFile(null); setImage(null);
    } catch (err: any) {
      setMsg(err?.message || 'Save failed');
    }
  };

  const runSearch = async () => {
    const parts: string[] = [];
    if (search.text) parts.push(`stem~"${search.text}"`);
    if (search.exam) parts.push(`exam="${search.exam}"`);
    if (search.chapter) parts.push(`chapter~"${search.chapter}"`);
    const filter = parts.join(' && ');
    const res = await pb.collection('questions').getList(1, 50, { filter });
    setItems(res.items);
  };

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold">Question Bank</h1>
      {msg && <div className="p-3 rounded bg-green-50 text-green-700 border border-green-200">{msg}</div>}

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Add Question</h2>
        <form onSubmit={save} className="space-y-4">
          <textarea value={q.stem} onChange={e=>setQ({ ...q, stem: e.target.value })} placeholder="Question statement" className="w-full border rounded px-3 py-2" required />
          <div className="grid md:grid-cols-3 gap-4">
            <select value={q.type} onChange={e=>setQ({ ...q, type: e.target.value as QuestionType })} className="border rounded px-3 py-2">
              <option value="SCQ">Single Correct</option>
              <option value="MCQ">Multi Correct</option>
              <option value="INTEGER">Integer</option>
              <option value="PARAGRAPH">Paragraph</option>
              <option value="MATRIX">Matrix Match</option>
            </select>
            <input placeholder="Chapter" value={q.chapter || ''} onChange={e=>setQ({ ...q, chapter: e.target.value })} className="border rounded px-3 py-2" />
            <select value={q.exam || ''} onChange={e=>setQ({ ...q, exam: e.target.value as ExamType })} className="border rounded px-3 py-2">
              <option value="">Exam</option>
              <option value="JEE_MAIN">JEE Main</option>
              <option value="JEE_ADVANCED">JEE Advanced</option>
              <option value="OLYMPIAD">Olympiad</option>
            </select>
            <select value={q.difficulty || ''} onChange={e=>setQ({ ...q, difficulty: e.target.value as Difficulty })} className="border rounded px-3 py-2">
              <option value="">Difficulty</option>
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
          </div>

          {q.type === 'PARAGRAPH' && (
            <textarea placeholder="Passage" value={q.passage || ''} onChange={e=>setQ({ ...q, passage: e.target.value })} className="w-full border rounded px-3 py-2" />
          )}

          {isChoice && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Options</h3>
                <button type="button" onClick={addOption} className="px-3 py-1 rounded bg-gray-100">Add option</button>
              </div>
              {(q.options || []).map((opt, i) => (
                <div key={i} className="grid grid-cols-[60px_1fr] gap-2">
                  <input value={opt.id} onChange={e=>{
                    const next = [...(q.options||[])]; next[i] = { ...opt, id: e.target.value }; setQ({ ...q, options: next});
                  }} className="border rounded px-3 py-2" />
                  <input value={opt.text} onChange={e=>{
                    const next = [...(q.options||[])]; next[i] = { ...opt, text: e.target.value }; setQ({ ...q, options: next});
                  }} className="border rounded px-3 py-2" />
                </div>
              ))}
              <div>
                <label className="text-sm text-gray-600">Correct (e.g. "A" or "A,B" or integer)</label>
                <input value={(q.correct ?? '') as any} onChange={e=>setQ({ ...q, correct: e.target.value })} className="border rounded px-3 py-2 w-full" />
              </div>
            </div>
          )}

          {!isChoice && q.type !== 'PARAGRAPH' && (
            <div>
              <label className="text-sm text-gray-600">Answer</label>
              <input value={(q.correct ?? '') as any} onChange={e=>setQ({ ...q, correct: e.target.value })} className="border rounded px-3 py-2 w-full" />
            </div>
          )}

          <textarea placeholder="Solution (optional)" value={q.solution || ''} onChange={e=>setQ({ ...q, solution: e.target.value })} className="w-full border rounded px-3 py-2" />

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Attach source PDF (optional)</label>
              <input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files?.[0]||null)} />
            </div>
            <div>
              <label className="block text-sm mb-1">Attach image (optional)</label>
              <input type="file" accept="image/*" onChange={e=>setImage(e.target.files?.[0]||null)} />
            </div>
          </div>

          <button className="bg-green-600 text-white px-4 py-2 rounded">Save Question</button>
        </form>
      </section>

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Search</h2>
        <div className="grid md:grid-cols-3 gap-3 mb-4">
          <input placeholder="Text" value={search.text} onChange={e=>setSearch({ ...search, text: e.target.value })} className="border rounded px-3 py-2" />
          <input placeholder="Chapter" value={search.chapter} onChange={e=>setSearch({ ...search, chapter: e.target.value })} className="border rounded px-3 py-2" />
          <select value={search.exam} onChange={e=>setSearch({ ...search, exam: e.target.value })} className="border rounded px-3 py-2">
            <option value="">Exam</option>
            <option value="JEE_MAIN">JEE Main</option>
            <option value="JEE_ADVANCED">JEE Advanced</option>
            <option value="OLYMPIAD">Olympiad</option>
          </select>
        </div>
        <button onClick={runSearch} className="px-3 py-2 rounded bg-gray-100">Search</button>
        <div className="mt-4 grid gap-3">
          {items.map((it) => (
            <div key={it.id} className="border rounded p-3">
              <div className="font-medium">{it.stem}</div>
              <div className="text-sm text-gray-600">{it.exam} • {it.chapter} • {it.difficulty}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default QuestionBank;
