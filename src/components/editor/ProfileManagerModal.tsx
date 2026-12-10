'use client';

import React, { useRef, useState } from 'react';
import { CVProfile, CVData } from '@/types/cv';
import { exportCVToJSON, importCVFromJSON } from '@/utils/storage';
import { parseResumeTextToCVData, encodeCVToShareParam } from '@/utils/cvImportShare';
import {
  X,
  Plus,
  Copy,
  Trash2,
  Download,
  Upload,
  Check,
  Edit2,
  FolderOpen,
  Share2,
  FileText
} from 'lucide-react';

interface ProfileManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  profiles: CVProfile[];
  activeProfileId: string;
  onSelectProfile: (id: string) => void;
  onCreateProfile: (name: string) => void;
  onDuplicateProfile: (id: string) => void;
  onRenameProfile: (id: string, newName: string) => void;
  onDeleteProfile: (id: string) => void;
  onImportData: (data: CVData) => void;
  activeCvData: CVData;
}

export const ProfileManagerModal: React.FC<ProfileManagerModalProps> = ({
  isOpen,
  onClose,
  profiles,
  activeProfileId,
  onSelectProfile,
  onCreateProfile,
  onDuplicateProfile,
  onRenameProfile,
  onDeleteProfile,
  onImportData,
  activeCvData
}) => {
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [pasteText, setPasteText] = useState('');
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onCreateProfile(trimmed);
    setNewName('');
  };

  const handleStartEdit = (profile: CVProfile) => {
    setEditingId(profile.id);
    setEditingName(profile.name);
  };

  const handleSaveEdit = (id: string) => {
    if (editingName.trim()) {
      onRenameProfile(id, editingName.trim());
    }
    setEditingId(null);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    try {
      const data = await importCVFromJSON(file);
      onImportData(data);
      onClose();
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Gagal mengimpor file JSON.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <FolderOpen size={18} className="text-rose-600" />
            <h2 className="text-sm font-black text-slate-900">Kelola Profil CV & Backup JSON</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Backup / Restore JSON */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <p className="text-xs font-bold text-slate-700">Backup & Restore Data (JSON)</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => exportCVToJSON(activeCvData)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <Download size={14} />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <Upload size={14} />
                <span>Import JSON</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPasteBox((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <FileText size={14} />
                <span>Paste LinkedIn / Teks</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const encoded = encodeCVToShareParam(activeCvData);
                  const url = `${window.location.origin}${window.location.pathname}#cv=${encoded}`;
                  navigator.clipboard?.writeText(url);
                  setShareCopied(true);
                  setTimeout(() => setShareCopied(false), 2500);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100 transition cursor-pointer"
              >
                <Share2 size={14} />
                <span>{shareCopied ? 'Link Disalin!' : 'Salin Share Link'}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            {showPasteBox && (
              <div className="pt-2 space-y-2">
                <textarea
                  rows={4}
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder="Paste teks profil LinkedIn atau CV Anda di sini..."
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-rose-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!pasteText.trim()) return;
                    const parsed = parseResumeTextToCVData(pasteText);
                    onImportData(parsed);
                    setPasteText('');
                    setShowPasteBox(false);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition cursor-pointer"
                >
                  Terapkan ke Editor
                </button>
              </div>
            )}
            {importError && (
              <p className="text-xs font-medium text-rose-600">{importError}</p>
            )}
          </div>

          {/* Create new profile */}
          <form onSubmit={handleCreate} className="flex gap-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nama profil baru (mis. CV Frontend)..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition cursor-pointer"
            >
              <Plus size={14} />
              <span>Buat</span>
            </button>
          </form>

          {/* Profiles list */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Daftar Profil ({profiles.length})
            </p>
            {profiles.map((profile) => {
              const isActive = profile.id === activeProfileId;
              const isEditing = editingId === profile.id;
              return (
                <div
                  key={profile.id}
                  className={`flex items-center justify-between gap-2 p-3 rounded-xl border transition ${
                    isActive
                      ? 'border-rose-300 bg-rose-50/60'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    {isEditing ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(profile.id);
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          autoFocus
                          className="w-full px-2 py-1 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-rose-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(profile.id)}
                          className="p-1 text-emerald-600 hover:bg-emerald-50 rounded-lg cursor-pointer"
                        >
                          <Check size={14} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProfile(profile.id);
                          onClose();
                        }}
                        className="text-left w-full cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {profile.name}
                          </span>
                          {isActive && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-rose-600 text-white rounded-md">
                              Aktif
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">
                          Template: {profile.template}
                        </p>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(profile)}
                      title="Ubah nama"
                      className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicateProfile(profile.id)}
                      title="Duplikasi profil"
                      className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                    >
                      <Copy size={14} />
                    </button>
                    {profiles.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteProfile(profile.id)}
                        title="Hapus profil"
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
