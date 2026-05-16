import { StudyPlan, StudyPlanItem } from "../../models/Pages/Academic/StudyPlan";
import { LocalStorageProvider } from "../../storage/LocalStorageProvider";
import { studyPlanWithVersionControll } from "./StudyPlanWithVersionControll";

class StudyPlanService {
    // --- Business Logic Methods ---

    async getByCareerId(careerId: string | number): Promise<StudyPlanItem[]> {
        try {
            const items = await studyPlanWithVersionControll.get();
            return items.filter((item) => String(item.career_id).trim() === String(careerId).trim());
        } catch (error) {
            console.error("Error al obtener planes por carrera:", error);
            return [];
        }
    }

    async getPlanSubjects(id: string): Promise<any[]> {
        try {
            const response = await studyPlanWithVersionControll.getSubjects(id);
            // Si la respuesta es un array, lo devolvemos. Si es un objeto con propiedad 'data' que es array, devolvemos eso.
            if (Array.isArray(response)) return response;
            if (response && typeof response === 'object' && Array.isArray((response as any).data)) {
                return (response as any).data;
            }
            return [];
        } catch (error) {
            console.error("Error al obtener materias del plan:", error);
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

            // 3. Preparar el payload atómico (Encabezado + Materias)
            const payload = {
                career_id: plan.career_id,
                name: plan.name,
                year: plan.year,
                status: plan.status,
                version: finalVersion,
                is_published: plan.is_published,
                subjects: plan.subject.map(s => s.id) // Enviamos solo los IDs en un array
            };


            await studyPlanWithVersionControll.createNewVersion(payload as any);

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
            // 1. CARGA DE CONTEXTO
            // Obtenemos todos los planes y filtramos por carrera y nombre para identificar la "familia"
            // de versiones con la que estamos trabajando.
            const allItems = await studyPlanWithVersionControll.get();
            const careerItems = allItems.filter(p => p.career_id === career_id);
            const itemsOfSameName = careerItems.filter(p => p.name.toLowerCase() === name.toLowerCase());
            // Determinamos en qué año buscar (el actual o el de origen si hubo un cambio de año)
            const yearToLookIn = sourceYear || targetYear;
            // 2. IDENTIFICACIÓN DEL PLAN OBJETIVO
            // Buscamos el registro específico que coincida con el año y la versión exacta (Major.Minor)
            const targetItem = itemsOfSameName.find(p =>
                p.year === yearToLookIn &&
                p.version.major === version.major &&
                p.version.minor === version.minor
            );

            if (!targetItem) throw new Error("No se encontró el plan especificado.");

            // 3. FLUJO DE PUBLICACIÓN (Activar plan como oficial)
            if (is_published) {
                // 3.1. EXCLUSIVIDAD: Despublicar cualquier versión anterior que sea pública.
                // Solo puede haber un plan "público" activo para una misma carrera y nombre.
                const toUnpublish = itemsOfSameName.filter(p => p.status === 'public');
                await Promise.all(toUnpublish.map(item =>
                    studyPlanWithVersionControll.update(item.id, { ...item, status: 'private', is_published: false })
                ));

                // 3.2. ESCALADO DE VERSIÓN: Si el plan es un borrador (draft), se promociona a versión Mayor.
                // Ejemplo: Si el borrador era 1.5, al publicar se convierte en 2.0 (oficial).
                let finalVersion = targetItem.version;
                if (targetItem.status === 'draft') {
                    const maxVersion = itemsOfSameName.reduce((max, curr) => {
                        if (curr.version.major > max.major) return curr.version;
                        if (curr.version.major === max.major && curr.version.minor > max.minor) return curr.version;
                        return max;
                    }, { major: 0, minor: 0 });
                    finalVersion = studyPlanWithVersionControll.incrementVersion(maxVersion, 'major');
                }

                // 3.3. ACTUALIZACIÓN FINAL: Marcamos el plan como público y oficial.
                await studyPlanWithVersionControll.update(targetItem.id, {
                    ...targetItem,
                    year: targetYear,
                    status: 'public',
                    version: finalVersion,
                    is_published: true
                });
            } 
            // 4. FLUJO DE DESPUBLICACIÓN (Retirar plan de la vista oficial)
            else {
                // Simplemente lo devolvemos a estado privado para que deje de ser oficial.
                await studyPlanWithVersionControll.update(targetItem.id, {
                    ...targetItem,
                    status: 'private',
                    is_published: false
                });
            }
        } catch (error) {
            console.error("Error al actualizar estado de publicación:", error);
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

    getUniqueNames(plans: StudyPlanItem[]): string[] {
        return Array.from(new Set(plans.map(p => p.name))).sort();
    }

    getYearsForName(plans: StudyPlanItem[], name: string): number[] {
        return Array.from(new Set(
            plans.filter(p => p.name.toLowerCase() === name.toLowerCase())
                .map(p => Number(p.year))
        )).sort((a, b) => b - a);
    }

    getVersionsForPlan(plans: StudyPlanItem[], name: string, year: number | string): string[] {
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
    resolveDefaultVersion(plans: StudyPlanItem[], name: string, year: number | string): { major: number, minor: number } | null {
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
    getPlanByMetadata(plans: StudyPlanItem[], name: string, year: number, version: { major: number, minor: number }): StudyPlanItem | undefined {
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
    getLatestYearForName(plans: StudyPlanItem[], name: string): number | null {
        const years = this.getYearsForName(plans, name);
        return years.length > 0 ? years[0] : null;
    }

    /**
     * Calcula la siguiente versión disponible para un nombre de plan
     */
    getNextVersion(plans: StudyPlanItem[], name: string, type: 'major' | 'minor' = 'minor'): { major: number, minor: number } {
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