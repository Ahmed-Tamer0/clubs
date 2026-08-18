import React, { useState } from 'react';
import {
  FileSpreadsheet,
  UploadCloud,
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  X,
  Sparkles,
  ArrowRight,
  Shield,
  Edit2,
  Trash2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../i18n';
import { Club, Team, ExtractedMatch } from '../types';
import { parseFixtureFile } from '../services/parser';
import { store } from '../services/store';

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  clubs: Club[];
  teams: Team[];
  onImportCompleted: () => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({
  isOpen,
  onClose,
  clubs,
  teams,
  onImportCompleted,
}) => {
  const { t } = useTranslation();

  // Step wizard: 1 = Dropzone, 2 = Analyzing, 3 = Team Confirm, 4 = Review Table
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extractedMatches, setExtractedMatches] = useState<ExtractedMatch[]>([]);
  const [skippedCount, setSkippedCount] = useState(0);
  const [isParsing, setIsParsing] = useState(false);

  // Team Confirmation prompt state
  const [pendingConfirmClub, setPendingConfirmClub] = useState<Club | null>(null);
  const [pendingMatchIds, setPendingMatchIds] = useState<string[]>([]);
  const [selectedTeamIdForConfirm, setSelectedTeamIdForConfirm] = useState<string>('');

  if (!isOpen) return null;

  const getTeamsByClub = (clubId: string) => teams.filter((t) => t.club_id === clubId);

  const handleFileDrop = async (file: File) => {
    setSelectedFile(file);
    setStep(2);
    setIsParsing(true);

    try {
      const result = await parseFixtureFile(file, clubs, getTeamsByClub);

      // Check duplicates against store
      let duplicates = 0;
      const checkedMatches = result.detectedMatches.map((match) => {
        if (match.team_id && match.club_id) {
          const isDup = store.checkDuplicate(match.team_id, match.opponent, match.match_date, match.match_time);
          if (isDup) {
            duplicates += 1;
            return { ...match, is_duplicate: true, selected: false };
          }
        }
        return match;
      });

      setExtractedMatches(checkedMatches);
      setSkippedCount(duplicates);

      // Check if any match needs team category confirmation prompt!
      const uncertainMatch = checkedMatches.find((m) => !m.confidence.team && m.club_id);
      if (uncertainMatch && uncertainMatch.club_id) {
        const club = clubs.find((c) => c.id === uncertainMatch.club_id) || clubs[0];
        const matchIdsToConfirm = checkedMatches
          .filter((m) => m.club_id === club.id && !m.confidence.team)
          .map((m) => m.temp_id);

        setPendingConfirmClub(club);
        setPendingMatchIds(matchIdsToConfirm);
        const clubTeamsList = getTeamsByClub(club.id);
        setSelectedTeamIdForConfirm(clubTeamsList[0]?.id || '');
        setStep(3); // Show Team Confirmation Prompt Screen
      } else {
        setStep(4); // Direct to Review Screen
      }
    } catch (err) {
      console.error(err);
      setStep(4);
    } finally {
      setIsParsing(false);
    }
  };

  const handleConfirmTeamCategory = () => {
    if (!selectedTeamIdForConfirm || !pendingConfirmClub) return;

    const chosenTeam = teams.find((t) => t.id === selectedTeamIdForConfirm);
    if (!chosenTeam) return;

    // Apply chosen team to all pending matches
    setExtractedMatches((prev) =>
      prev.map((m) =>
        pendingMatchIds.includes(m.temp_id)
          ? {
              ...m,
              team_id: chosenTeam.id,
              team_name: chosenTeam.name,
              confidence: { ...m.confidence, team: true },
              warnings: m.warnings.filter((w) => !w.includes('Team category')),
            }
          : m
      )
    );

    setStep(4); // Move to Review Screen
  };

  const handleFieldChange = (tempId: string, field: keyof ExtractedMatch, value: any) => {
    setExtractedMatches((prev) =>
      prev.map((m) => (m.temp_id === tempId ? { ...m, [field]: value } : m))
    );
  };

  const handleToggleSelect = (tempId: string) => {
    setExtractedMatches((prev) =>
      prev.map((m) => (m.temp_id === tempId ? { ...m, selected: !m.selected } : m))
    );
  };

  const handleFinalImport = () => {
    const selectedMatches = extractedMatches.filter((m) => m.selected && !m.is_duplicate);

    let importedCount = 0;
    selectedMatches.forEach((m) => {
      if (m.club_id && m.team_id) {
        store.saveMatch({
          club_id: m.club_id,
          team_id: m.team_id,
          opponent: m.opponent,
          match_date: m.match_date,
          match_time: m.match_time,
          stadium: m.stadium,
          competition: m.competition,
          home_away: m.home_away,
          source_file: selectedFile?.name || 'Uploaded_Fixture.xlsx',
        });
        importedCount += 1;
      }
    });

    // Record import audit history
    store.addImportRecord({
      file_name: selectedFile?.name || 'Fixture_File.pdf',
      file_type: selectedFile?.name.split('.').pop()?.toUpperCase() || 'XLSX',
      status: 'completed',
      detected_matches: extractedMatches.length,
      imported_matches: importedCount,
      skipped_matches: skippedCount + (extractedMatches.length - selectedMatches.length),
    });

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    onImportCompleted();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="w-full max-w-4xl rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-2xl overflow-hidden my-8 transition-all">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-dark-border p-5 bg-gray-50/50 dark:bg-dark-card/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red text-white shadow-md shadow-brand-red/20">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-gray-900 dark:text-white">
                {t('fixtures.importTitle')}
              </h3>
              <p className="text-xs text-gray-500 dark:text-dark-muted">
                {t('fixtures.importSubtitle')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body Wizard */}
        <div className="p-6">
          {/* STEP 1: DROPZONE */}
          {step === 1 && (
            <div className="space-y-6 text-center py-6">
              <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 dark:border-dark-border hover:border-brand-red bg-gray-50/50 dark:bg-dark-bg/50 p-12 transition-all cursor-pointer group">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red/10 text-brand-red group-hover:scale-110 transition-transform mb-4">
                  <UploadCloud className="h-8 w-8" />
                </div>
                <p className="font-bold text-base text-gray-900 dark:text-white">
                  {t('fixtures.dropzoneText')}
                </p>
                <p className="text-xs text-gray-400 mt-2">{t('fixtures.supportedFormats')}</p>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv,.pdf,.docx,.doc"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileDrop(e.target.files[0]);
                    }
                  }}
                  className="hidden"
                />
              </label>

              {/* Supported Tech badges */}
              <div className="flex items-center justify-center gap-3 text-xs font-semibold text-gray-400">
                <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-hover">SheetJS Parser</span>
                <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-hover">PDF.js Table Extract</span>
                <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-hover">OCR Engine</span>
                <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-hover">Mammoth Word</span>
              </div>
            </div>
          )}

          {/* STEP 2: ANALYZING */}
          {step === 2 && (
            <div className="py-16 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-red/10 text-brand-red animate-pulse">
                <Sparkles className="h-8 w-8 animate-spin" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                {t('fixtures.analyzing')}
              </h4>
              <p className="text-xs text-gray-400">
                Extracting dates, times, opponent, stadium, competition, and matching against managed clubs...
              </p>
            </div>
          )}

          {/* STEP 3: TEAM CONFIRMATION PROMPT */}
          {step === 3 && pendingConfirmClub && (
            <div className="py-6 space-y-6 max-w-xl mx-auto">
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 flex items-start gap-4">
                <HelpCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-extrabold text-base text-gray-900 dark:text-white">
                    {t('fixtures.teamConfirmTitle')}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                    {t('fixtures.teamConfirmMessage', { clubName: pendingConfirmClub.name })}
                  </p>
                </div>
              </div>

              <div className="space-y-3 bg-gray-50 dark:bg-dark-bg p-5 rounded-2xl border border-gray-200 dark:border-dark-border">
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">
                  {t('fixtures.selectTeam')}:
                </label>
                <div className="space-y-2">
                  {getTeamsByClub(pendingConfirmClub.id).map((tItem) => (
                    <label
                      key={tItem.id}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                        selectedTeamIdForConfirm === tItem.id
                          ? 'border-brand-red bg-brand-red/10 font-bold text-brand-red'
                          : 'border-gray-200 dark:border-dark-border text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-hover'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="team_confirm"
                          value={tItem.id}
                          checked={selectedTeamIdForConfirm === tItem.id}
                          onChange={() => setSelectedTeamIdForConfirm(tItem.id)}
                          className="accent-brand-red"
                        />
                        <span>{tItem.name}</span>
                      </div>
                      <span className="text-xs uppercase px-2 py-0.5 rounded bg-gray-200 dark:bg-dark-border">
                        {tItem.category.replace('_', ' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setStep(4)}
                  className="rounded-xl border border-gray-200 dark:border-dark-border px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300"
                >
                  Skip Prompt
                </button>
                <button
                  onClick={handleConfirmTeamCategory}
                  className="flex items-center gap-2 rounded-xl bg-brand-red px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-brand-red/20 hover:bg-brand-darkRed"
                >
                  <span>Confirm Team Category</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & EDIT EXTRACTED MATCHES TABLE */}
          {step === 4 && (
            <div className="space-y-4">
              {/* Duplicate Notice Banner */}
              {skippedCount > 0 && (
                <div className="flex items-center gap-3 rounded-xl bg-amber-500/10 border border-amber-500/20 p-3.5 text-xs font-semibold text-amber-500">
                  <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                  <span>{t('fixtures.duplicateSkipped', { count: skippedCount })}</span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-base text-gray-900 dark:text-white">
                  {t('fixtures.reviewTitle')} ({extractedMatches.filter((m) => m.selected).length} selected)
                </h4>
                <p className="text-xs text-gray-400">
                  Click any row or field to manually edit stadium, date, or opponent.
                </p>
              </div>

              {/* Review Table */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-dark-border max-h-[380px]">
                <table className="w-full text-left rtl:text-right text-xs">
                  <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 dark:text-dark-muted font-bold uppercase sticky top-0 z-10">
                    <tr>
                      <th className="p-3 w-10 text-center">Import</th>
                      <th className="p-3">Club & Team</th>
                      <th className="p-3">{t('match.opponent')}</th>
                      <th className="p-3">{t('match.date')} & {t('match.time')}</th>
                      <th className="p-3">{t('match.stadium')}</th>
                      <th className="p-3">{t('match.competition')}</th>
                      <th className="p-3">{t('match.homeAway')}</th>
                      <th className="p-3">Warnings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                    {extractedMatches.map((m) => (
                      <tr
                        key={m.temp_id}
                        className={`transition-colors ${
                          m.is_duplicate
                            ? 'bg-amber-500/5 opacity-60'
                            : m.selected
                            ? 'hover:bg-gray-50/80 dark:hover:bg-dark-hover/80'
                            : 'bg-gray-50/20'
                        }`}
                      >
                        <td className="p-3 text-center">
                          <input
                            type="checkbox"
                            disabled={m.is_duplicate}
                            checked={m.selected}
                            onChange={() => handleToggleSelect(m.temp_id)}
                            className="accent-brand-red h-4 w-4 rounded"
                          />
                        </td>
                        <td className="p-3 font-bold text-gray-900 dark:text-white">
                          <div>
                            {m.club_name}
                            <span className="block text-[10px] text-brand-red font-medium">
                              {m.team_name}
                            </span>
                          </div>
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={m.opponent}
                            onChange={(e) => handleFieldChange(m.temp_id, 'opponent', e.target.value)}
                            className="w-full rounded-md border border-gray-200 dark:border-dark-border bg-transparent px-2 py-1 text-xs font-semibold focus:border-brand-red focus:bg-white dark:focus:bg-dark-card"
                          />
                        </td>
                        <td className="p-3 space-y-1">
                          <input
                            type="date"
                            value={m.match_date}
                            onChange={(e) => handleFieldChange(m.temp_id, 'match_date', e.target.value)}
                            className="rounded-md border border-gray-200 dark:border-dark-border bg-transparent px-2 py-0.5 text-[11px]"
                          />
                          <input
                            type="text"
                            value={m.match_time}
                            onChange={(e) => handleFieldChange(m.temp_id, 'match_time', e.target.value)}
                            className="w-16 rounded-md border border-gray-200 dark:border-dark-border bg-transparent px-1.5 py-0.5 text-[11px]"
                          />
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={m.stadium}
                            onChange={(e) => handleFieldChange(m.temp_id, 'stadium', e.target.value)}
                            className="w-full rounded-md border border-gray-200 dark:border-dark-border bg-transparent px-2 py-1 text-xs focus:border-brand-red"
                          />
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={m.competition}
                            onChange={(e) => handleFieldChange(m.temp_id, 'competition', e.target.value)}
                            className="w-full rounded-md border border-gray-200 dark:border-dark-border bg-transparent px-2 py-1 text-xs focus:border-brand-red"
                          />
                        </td>
                        <td className="p-3">
                          <select
                            value={m.home_away}
                            onChange={(e) => handleFieldChange(m.temp_id, 'home_away', e.target.value)}
                            className="rounded-md border border-gray-200 dark:border-dark-border bg-transparent px-1.5 py-1 text-xs"
                          >
                            <option value="home">Home</option>
                            <option value="away">Away</option>
                          </select>
                        </td>
                        <td className="p-3">
                          {m.is_duplicate ? (
                            <span className="text-[10px] font-bold text-amber-500">Duplicate</span>
                          ) : m.warnings.length > 0 ? (
                            <div className="space-y-0.5">
                              {m.warnings.map((w, idx) => (
                                <span key={idx} className="block text-[10px] text-amber-500 font-medium">
                                  {w}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" /> Confident
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-dark-border">
                <button
                  onClick={() => setStep(1)}
                  className="rounded-xl border border-gray-200 dark:border-dark-border px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-hover"
                >
                  Upload Another File
                </button>
                <button
                  onClick={handleFinalImport}
                  disabled={extractedMatches.filter((m) => m.selected && !m.is_duplicate).length === 0}
                  className="flex items-center gap-2 rounded-xl bg-brand-red px-6 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-darkRed active:scale-95 disabled:opacity-50 transition-all"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>{t('fixtures.confirmImport')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
