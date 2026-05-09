import { StudyPlan, StudyPlanItem } from "../../models/Pages/Academic/StudyPlan";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";
import { studyPlanWithVersionControll } from "./StudyPlanWithVersionControll";

class StudyPlanService {
    /**
     * Unifica (agrupa) items individuales en una estructura de StudyPlan simplificada
     */
    simplify(items: StudyPlanItem[]): StudyPlan[] {
        const dictionary: { [key: string]: StudyPlan } = {};

        items.forEach((item) => {
            const versionStr = `${item.version.major}.${item.version.minor}`;
            const key = `${item.name.toLowerCase()}_${item.career_id}_${item.year}_${versionStr}`;

            if (!dictionary[key]) {
                dictionary[key] = {
                    id: item.id,
                    career_id: item.career_id,
                    name: item.name,
                    year: item.year,
                    status: item.status,
                    version: item.version,
                    subject: [],
                    is_published: item.is_published,
                    updated_at: item.updated_at,
                    created_at: item.created_at
                };
            }

            if (item.subject_id) {
                const subjectExists = dictionary[key].subject.some(s => s.id === item.subject_id);
                if (!subjectExists) {
                    dictionary[key].subject.push({
                        id: item.subject_id,
                        suggested_semester: item.suggested_semester
                    });
                }
            }

            if (item.updated_at && (!dictionary[key].updated_at || item.updated_at > dictionary[key].updated_at!)) {
                dictionary[key].updated_at = item.updated_at;
            }
        });

        return Object.values(dictionary);
    }

    // --- Business Logic Methods ---

    async getByCareerId(careerId: string): Promise<StudyPlan[]> {
        try {
            const items = await studyPlanWithVersionControll.get();
            const filtered = items.filter((item) => item.career_id === careerId);
            return this.simplify(filtered);
        } catch (error) {
            console.error("Error al obtener planes por carrera:", error);
            return [];
        }
    }

    /**
     * Guarda un plan completo (convirtiéndolo en múltiples ítems individuales para la DB)
     */
    async savePlan(plan: StudyPlan): Promise<{ major: number, minor: number }> {
        try {
            // 1. Obtener todos los planes para calcular la versión si es necesario
            const allItems = await studyPlanWithVersionControll.get();
            const plansOfSameName = allItems.filter(p => 
                p.career_id === plan.career_id && 
                p.name.toLowerCase() === plan.name.toLowerCase()
            );

            // 2. Determinar la versión final
            const maxVersion = plansOfSameName.reduce((max, curr) => {
                if (curr.version.major > max.major) return curr.version;
                if (curr.version.major === max.major && curr.version.minor > max.minor) return curr.version;
                return max;
            }, { major: 0, minor: 0 });

            let finalVersion = plan.version;
            const versionExists = plansOfSameName.some(p => 
                p.version.major === plan.version.major && 
                p.version.minor === plan.version.minor
            );
            
            if (versionExists && plan.status === 'draft') {
                finalVersion = studyPlanWithVersionControll.incrementVersion(maxVersion, 'minor');
            }

            // 3. Guardar cada asignatura como un ítem individual
            await Promise.all(plan.subject.map(s => {
                const item: Partial<StudyPlanItem> = {
                    career_id: plan.career_id,
                    name: plan.name,
                    year: plan.year,
                    status: plan.status,
                    version: finalVersion,
                    subject_id: s.id,
                    suggested_semester: s.suggested_semester
                };
                return studyPlanWithVersionControll.create(item);
            }));

            return finalVersion;
        } catch (error) {
            console.error("Error al guardar el plan:", error);
            throw error;
        }
    }

    async updateIsPublished(
        career_id: string, 
        name: string, 
        targetYear: number, 
        is_published: boolean, 
        version: { major: number, minor: number }, 
        sourceYear?: number
    ): Promise<void> {
        try {
            const allItems = await studyPlanWithVersionControll.get();
            const careerItems = allItems.filter(p => p.career_id === career_id);
            
            const itemsOfSameName = careerItems.filter(p => 
                p.name.toLowerCase() === name.toLowerCase()
            );

            const yearToLookIn = sourceYear || targetYear;
            const targetVersionItems = itemsOfSameName.filter(p => {
                return p.year === yearToLookIn && 
                       p.version.major === version.major && 
                       p.version.minor === version.minor;
            });

            if (targetVersionItems.length === 0) {
                throw new Error(`No se encontró el plan "${name}" año ${yearToLookIn} versión ${version.major}.${version.minor} para publicar.`);
            }

            const targetItem = targetVersionItems[0];
            const isTargetDraft = targetItem.status === 'draft';
            const isDifferentYear = sourceYear !== undefined && sourceYear !== targetYear;

            if (is_published) {
                // 1. Despublicar anteriores
                const toUnpublish = itemsOfSameName.filter(p => 
                    (p.year === targetYear || p.year < targetYear) && 
                    p.status === 'public'
                );
                
                await Promise.all(toUnpublish.map(item => {
                    if (targetVersionItems.some(t => t.id === item.id) && !isDifferentYear) return Promise.resolve();
                    return studyPlanWithVersionControll.update(item.id, { 
                        name: item.name,
                        version: item.version,
                        status: 'private' 
                    });
                }));

                // 2. Calcular versión
                let finalVersion = targetItem.version;
                
                // SOLO incrementamos la versión si el origen es un Borrador.
                // Si ya tiene una versión (public/private), la mantenemos aunque cambie de año.
                if (isTargetDraft) {
                    const maxVersion = itemsOfSameName.reduce((max, curr) => {
                        if (curr.version.major > max.major) return curr.version;
                        if (curr.version.major === max.major && curr.version.minor > max.minor) return curr.version;
                        return max;
                    }, { major: 0, minor: 0 });
                    finalVersion = studyPlanWithVersionControll.incrementVersion(maxVersion, 'major');
                }

                // 3. Actualizar o crear
                if (isDifferentYear) {
                    const existingInTarget = itemsOfSameName.find(p => 
                        p.year === targetYear && 
                        p.version.major === finalVersion.major && 
                        p.version.minor === finalVersion.minor
                    );

                    if (existingInTarget) {
                        await Promise.all(targetVersionItems.map(item => {
                            // eslint-disable-next-line @typescript-eslint/no-unused-vars
                            const { id, created_at, updated_at, ...rest } = item;
                            return studyPlanWithVersionControll.update(existingInTarget.id, {
                                ...rest,
                                year: targetYear,
                                status: 'public',
                                version: finalVersion
                            });
                        }));
                    } else {
                        await Promise.all(targetVersionItems.map(item => {
                            // eslint-disable-next-line @typescript-eslint/no-unused-vars
                            const { id, created_at, updated_at, ...rest } = item;
                            return studyPlanWithVersionControll.create({
                                ...rest,
                                year: targetYear,
                                status: 'public',
                                version: finalVersion
                            });
                        }));
                    }
                } else {
                    await Promise.all(targetVersionItems.map(item => 
                        studyPlanWithVersionControll.update(item.id, { 
                            name: item.name,
                            status: 'public', 
                            version: finalVersion 
                        })
                    ));
                }
            } else {
                await Promise.all(targetVersionItems.map(item => 
                    studyPlanWithVersionControll.update(item.id, { 
                        name: item.name,
                        version: item.version,
                        status: 'private' 
                    })
                ));
            }
        } catch (error) {
            console.error("Error al actualizar publicación:", error);
            throw error;
        }
    }

    async updatePlanName(career_id: string, old_name: string, new_name: string) {
        try {
            const allItems = await studyPlanWithVersionControll.get();
            const toRename = allItems.filter(p => 
                p.career_id === career_id && 
                p.name.toLowerCase() === old_name.toLowerCase()
            );

            await Promise.all(toRename.map(item => {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const { id, created_at, updated_at, ...rest } = item;
                return studyPlanWithVersionControll.update(item.id, { 
                    ...rest,
                    name: new_name,
                    status: item.status,
                    version: item.version
                });
            }));
        } catch (error) {
            console.error("Error al actualizar nombre del plan:", error);
            throw error;
        }
    }

    // --- Versioning Helpers ---

    incrementVersion(version: { major: number, minor: number }, type: 'major' | 'minor') {
        return studyPlanWithVersionControll.incrementVersion(version, type);
    }

    // --- Metadata Helpers ---

    getUniqueNames(plans: StudyPlan[]): string[] {
        return Array.from(new Set(plans.map(p => p.name))).sort();
    }

    getYearsForName(plans: StudyPlan[], name: string): number[] {
        return Array.from(new Set(
            plans.filter(p => p.name.toLowerCase() === name.toLowerCase())
                 .map(p => Number(p.year))
        )).sort((a, b) => b - a);
    }

    getVersionsForPlan(plans: StudyPlan[], name: string, year: number | string): string[] {
        return Array.from(new Set(
            plans.filter(p => 
                p.name.toLowerCase() === name.toLowerCase() && 
                Number(p.year) === Number(year)
            )
                 .map(p => {
                    const vStr = `${p.version.major}.${p.version.minor}`;
                    const statusLabel = p.status === 'public' ? ' (Publicado)' : 
                                       p.status === 'private' ? ' (Privado)' : ' (Borrador)';
                    return `${vStr}${statusLabel}`;
                 })
        )).sort((a, b) => b.localeCompare(a));
    }

    /**
     * Resuelve cuál versión debería seleccionarse por defecto (priorizando la publicada)
     */
    resolveDefaultVersion(plans: StudyPlan[], name: string, year: number | string): { major: number, minor: number } | null {
        const filteredPlans = plans.filter(p => 
            p.name.toLowerCase() === name.toLowerCase() && 
            Number(p.year) === Number(year)
        );

        if (filteredPlans.length === 0) return null;

        const published = filteredPlans.find(p => p.status === 'public');
        if (published) {
            return published.version;
        }

        const sorted = [...filteredPlans].sort((a, b) => {
            if (b.version.major !== a.version.major) return b.version.major - a.version.major;
            return b.version.minor - a.version.minor;
        });

        return sorted[0].version;
    }

    /**
     * Busca un plan específico por sus metadatos
     */
    getPlanByMetadata(plans: StudyPlan[], name: string, year: number, version: { major: number, minor: number }): StudyPlan | undefined {
        return plans.find(p => 
            p.name.toLowerCase() === name.toLowerCase() &&
            p.year === year &&
            p.version.major === version.major &&
            p.version.minor === version.minor
        );
    }

    /**
     * Convierte un string de versión "X.Y" en un objeto {major, minor}
     */
    parseVersion(versionStr: string): { major: number, minor: number } {
        const parts = versionStr.split('.');
        return {
            major: parseInt(parts[0] || "0"),
            minor: parseInt(parts[1] || "0")
        };
    }

    /**
     * Limpia el borrador local del LocalStorage
     */
    clearLocalDraft(): void {
        const storageProvider = new LocalStorageProvider();
        storageProvider.removeItem('study_plan_working_items');
        storageProvider.removeItem('study_plan_has_changes');
    }

    /**
     * Obtiene el año más reciente disponible para un nombre de plan
     */
    getLatestYearForName(plans: StudyPlan[], name: string): number | null {
        const years = this.getYearsForName(plans, name);
        return years.length > 0 ? years[0] : null;
    }

    /**
     * Calcula la siguiente versión disponible para un nombre de plan
     */
    getNextVersion(plans: StudyPlan[], name: string, type: 'major' | 'minor' = 'minor'): { major: number, minor: number } {
        const plansOfSameName = plans.filter(p => p.name.toLowerCase() === name.toLowerCase());
        
        const maxVersion = plansOfSameName.reduce((max, curr) => {
            if (curr.version.major > max.major) return curr.version;
            if (curr.version.major === max.major && curr.version.minor > max.minor) return curr.version;
            return max;
        }, { major: 0, minor: 0 });

        return this.incrementVersion(maxVersion, type);
    }
}

export const studyPlanService = new StudyPlanService();