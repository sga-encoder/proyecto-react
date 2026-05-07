import React from "react";

interface StudyPlanSummaryProps {
    careerName: string;
    version: string;
    isPublished: boolean;
    subjectsCount: number;
    totalCredits: number;
    lastUpdated: string | null;
}

export const StudyPlanSummary: React.FC<StudyPlanSummaryProps> = ({
    careerName,
    version,
    isPublished,
    subjectsCount,
    totalCredits,
    lastUpdated
}) => {
    return (
        <div className="px-4 py-6 border-t border-b border-gray-100 dark:border-gray-800 sm:px-6">
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16">
                <div className="flex flex-col items-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400 mb-1">Carrera</span>
                    <span className="text-base font-bold text-gray-800 dark:text-white/90">
                        {careerName}
                    </span>
                </div>
                
                <div className="flex flex-col items-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400 mb-1">Versión</span>
                    <span className="text-base font-bold text-gray-800 dark:text-white/90">
                        {version}
                    </span>
                </div>

                <div className="flex flex-col items-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400 mb-1">Estado</span>
                    {isPublished ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 uppercase tracking-widest">
                            Publicado
                        </span>
                    ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30 uppercase tracking-widest">
                            Borrador
                        </span>
                    )}
                </div>

                <div className="h-10 w-px bg-gray-200 dark:bg-gray-700 hidden lg:block"></div>

                <div className="flex items-center gap-4 px-5 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 shadow-xs">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">Asignaturas</span>
                    <span className="text-2xl font-black text-blue-700 dark:text-blue-300 leading-none">{subjectsCount}</span>
                </div>

                <div className="flex items-center gap-4 px-5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 shadow-xs">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">Total Créditos</span>
                    <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300 leading-none">
                        {totalCredits}
                    </span>
                </div>

                <div className="h-10 w-px bg-gray-200 dark:bg-gray-700 hidden lg:block"></div>

                <div className="flex flex-col items-center">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400 mb-1">Última Actualización</span>
                    <span className="text-base font-bold text-gray-800 dark:text-white/90">
                        {lastUpdated || "Sin guardar"}
                    </span>
                </div>
            </div>
        </div>
    );
};
