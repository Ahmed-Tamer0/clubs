import React from 'react';
import { History, FileSpreadsheet, CheckCircle, FileText, FileCode } from 'lucide-react';
import { useTranslation } from '../i18n';
import { ImportRecord } from '../types';

interface HistoryViewProps {
  imports: ImportRecord[];
}

export const HistoryView: React.FC<HistoryViewProps> = ({ imports }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <History className="h-6 w-6 text-brand-red" />
          {t('history.title')}
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-dark-muted mt-1">
          {t('history.subtitle')}
        </p>
      </div>

      {/* History Audit Log Table */}
      <div className="rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-gray-50 dark:bg-dark-bg text-gray-500 dark:text-dark-muted font-bold uppercase">
              <tr>
                <th className="p-4">{t('history.fileName')}</th>
                <th className="p-4">{t('history.fileType')}</th>
                <th className="p-4">{t('history.uploadDate')}</th>
                <th className="p-4">{t('history.detected')}</th>
                <th className="p-4">{t('history.imported')}</th>
                <th className="p-4">{t('history.skipped')}</th>
                <th className="p-4">{t('history.status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
              {imports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400">
                    No import history records found.
                  </td>
                </tr>
              ) : (
                imports.map((imp) => {
                  const uploadDateFormatted = new Date(imp.created_at).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr key={imp.id} className="hover:bg-gray-50/50 dark:hover:bg-dark-hover/50 transition-colors">
                      <td className="p-4 font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <FileSpreadsheet className="h-4 w-4 text-brand-red flex-shrink-0" />
                        <span>{imp.file_name}</span>
                      </td>
                      <td className="p-4">
                        <span className="rounded bg-gray-100 dark:bg-dark-border px-2 py-0.5 text-[10px] font-bold text-gray-700 dark:text-gray-300">
                          {imp.file_type}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 dark:text-dark-muted">{uploadDateFormatted}</td>
                      <td className="p-4 font-bold text-gray-900 dark:text-white">{imp.detected_matches} matches</td>
                      <td className="p-4 font-bold text-emerald-500">{imp.imported_matches} imported</td>
                      <td className="p-4 font-bold text-amber-500">{imp.skipped_matches} skipped</td>
                      <td className="p-4">
                        <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-500 flex items-center gap-1 w-fit">
                          <CheckCircle className="h-3 w-3" />
                          {imp.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
