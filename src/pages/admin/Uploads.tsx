import React, { useState } from 'react';
import { pb } from '../../lib/pocketbase';

const Uploads: React.FC = () => {
  const [pdfTitle, setPdfTitle] = useState('');
  const [pdfChapter, setPdfChapter] = useState('');
  const [pdfExam, setPdfExam] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  const [ytTitle, setYtTitle] = useState('');
  const [ytUrl, setYtUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handlePdfUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfFile) return;
    setSaving(true); setMessage(null);
    try {
      const form = new FormData();
      form.append('title', pdfTitle || pdfFile.name);
      form.append('type', 'pdf');
      form.append('chapter', pdfChapter);
      form.append('exam', pdfExam);
      form.append('file', pdfFile);
      await pb.collection('media').create(form);
      setMessage('PDF uploaded');
      setPdfTitle(''); setPdfChapter(''); setPdfExam(''); setPdfFile(null);
    } catch (err: any) {
      setMessage(err?.message || 'Upload failed');
    } finally {
      setSaving(false);
    }
  };

  const handleYtSave = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true); setMessage(null);
    try {
      await pb.collection('media').create({ type: 'youtube', title: ytTitle || ytUrl, url: ytUrl });
      setMessage('YouTube link saved');
      setYtTitle(''); setYtUrl('');
    } catch (err: any) {
      setMessage(err?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold">Admin: Uploads</h1>
      {message && <div className="p-3 rounded bg-green-50 text-green-700 border border-green-200">{message}</div>}

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Upload Lecture Notes (PDF)</h2>
        <form onSubmit={handlePdfUpload} className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <input placeholder="Title" value={pdfTitle} onChange={e=>setPdfTitle(e.target.value)} className="border rounded px-3 py-2" />
            <input placeholder="Chapter" value={pdfChapter} onChange={e=>setPdfChapter(e.target.value)} className="border rounded px-3 py-2" />
            <select value={pdfExam} onChange={e=>setPdfExam(e.target.value)} className="border rounded px-3 py-2">
              <option value="">Exam</option>
              <option>JEE_MAIN</option>
              <option>JEE_ADVANCED</option>
              <option>OLYMPIAD</option>
            </select>
          </div>
          <input type="file" accept="application/pdf" onChange={e=>setPdfFile(e.target.files?.[0]||null)} />
          <button disabled={saving} className="bg-green-600 text-white px-4 py-2 rounded">{saving ? 'Saving...' : 'Upload PDF'}</button>
        </form>
      </section>

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Add YouTube Video</h2>
        <form onSubmit={handleYtSave} className="space-y-4">
          <input placeholder="Title" value={ytTitle} onChange={e=>setYtTitle(e.target.value)} className="border rounded px-3 py-2 w-full" />
          <input placeholder="YouTube URL" value={ytUrl} onChange={e=>setYtUrl(e.target.value)} className="border rounded px-3 py-2 w-full" />
          <button disabled={saving} className="bg-green-600 text-white px-4 py-2 rounded">{saving ? 'Saving...' : 'Save Video'}</button>
        </form>
      </section>

      <section className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Upload Image (optional)</h2>
        <ImageUploader />
      </section>
    </div>
  );
};

const ImageUploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!file) return;
    setStatus('Uploading...');
    try {
      const form = new FormData();
      form.append('type', 'image');
      form.append('title', file.name);
      form.append('file', file);
      await pb.collection('media').create(form);
      setStatus('Image uploaded');
      setFile(null);
    } catch (err: any) {
      setStatus(err?.message || 'Upload failed');
    }
  };
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} />
      <button className="bg-gray-900 text-white px-4 py-2 rounded">Upload Image</button>
      {status && <div className="text-sm text-gray-600">{status}</div>}
    </form>
  );
};

export default Uploads;
