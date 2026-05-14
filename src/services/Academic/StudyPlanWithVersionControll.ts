import { BaseService } from "../BaseService";
import { 
  parseStudyPlanName as parseUtility, 
  stringifyStudyPlanName as stringifyUtility, 
  incrementVersion as incrementUtility,
} from "../../utils/Academic/studyPlanUtils";
import { StudyPlanItem } from "../../models/Pages/Academic/StudyPlan";
import { ParsedStudyPlanName } from "../../models/utils/Academic/studyPlanUtils";

class StudyPlanWithVersionControll extends BaseService<StudyPlanItem> {
  constructor() {
    super("/api/academic/study-plans");
  }

  /**
   * Parse a composite study plan name into its components
   */
  parse(name: string): ParsedStudyPlanName {
    return parseUtility(name);
  }

  /**
   * Create a composite study plan name from components
   */
  stringify(config: ParsedStudyPlanName): string {
    return stringifyUtility(config);
  }

  /**
   * Override get to return parsed items
   */
  async get(): Promise<StudyPlanItem[]> {
    try {
      const response = await super.get() as any[];
      return response.map(item => this.mapToItem(item));
    } catch (error) {
      this.handleError(error, "obtener lista");
      return [];
    }
  }

  /**
   * Override getById to return parsed item
   */
  async getById(id: string | number): Promise<StudyPlanItem | null> {
    try {
      const response = await super.getById(id);
      return response ? this.mapToItem(response) : null;
    } catch (error) {
      this.handleError(error, "obtener por id", id);
      return null;
    }
  }

  /**
   * Override create to stringify name
   */
  async create(payload: Partial<StudyPlanItem>): Promise<StudyPlanItem | null> {
    try {
      const rawPayload = this.mapToRaw(payload);
      const response = await super.create(rawPayload as any);
      return response ? this.mapToItem(response) : null;
    } catch (error) {
      this.handleError(error, "crear");
      return null;
    }
  }

  /**
   * Override update to stringify name
   */
  async update(id: string | number, payload: Partial<StudyPlanItem>): Promise<StudyPlanItem | null> {
    try {
      const rawPayload = this.mapToRaw(payload);
      const response = await super.update(id, rawPayload as any);
      return response ? this.mapToItem(response) : null;
    } catch (error) {
      this.handleError(error, "actualizar", id);
      return null;
    }
  }

  /**
   * Helper to map raw API data to StudyPlanItem
   */
  private mapToItem(raw: any): StudyPlanItem {
    const parsed = this.parse(raw.name || "");
    return {
      ...raw,
      year: Number(raw.year),
      name: parsed.displayName,
      status: parsed.status,
      version: parsed.version
    };
  }

  /**
   * Helper to map StudyPlanItem to raw API data (with composite name)
   */
  private mapToRaw(item: Partial<StudyPlanItem>): any {
    const { name, status, version, ...rest } = item;
    
    // Si se está intentando actualizar alguno de los campos de control de versiones
    // pero no se pasaron todos, necesitamos el nombre completo para no perder datos.
    // Sin embargo, en un PATCH idealmente enviaríamos el nombre ya compuesto.
    
    if (name || status || version) {
      // Si tenemos los 3, podemos generar el nombre compuesto
      if (name && status && version) {
        return {
          ...rest,
          is_published: status === 'public',
          name: this.stringify({ displayName: name, status, version })
        };
      }
      
      // Si solo tenemos algunos campos (como solo status para un PATCH)
      if (status) {
        return {
          ...rest,
          is_published: status === 'public',
          status // Lo pasamos temporalmente para que mapToRaw de BaseService lo vea si fuera necesario, aunque el backend no lo use
        }
      }
    }
    
    return item;
  }

  /**
   * Increment a version number (minor or major)
   */
  incrementVersion(version: { major: number; minor: number }, type: 'minor' | 'major'): { major: number; minor: number } {
    return incrementUtility(version, type);
  }

  /**
   * Get unique display names from a list of parsed items
   */
  getUniqueNames(items: StudyPlanItem[]): string[] {
    return Array.from(
      new Set(items.map(p => p.name).filter(Boolean))
    ).sort();
  }

  /**
   * Get years for a specific plan name
   */
  getYearsForName(items: StudyPlanItem[], name: string): number[] {
    if (!name) return [];
    const filtered = items.filter(p => 
      p.name.toLowerCase() === name.toLowerCase()
    );
    return Array.from(new Set(filtered.map(p => p.year)))
      .sort((a, b) => b - a);
  }

  /**
   * Get versions for a specific plan name and year
   */
  getVersionsForPlan(items: StudyPlanItem[], name: string, year: number): string[] {
    if (!name || year === null) return [];
    const filtered = items.filter(p => 
      p.name.toLowerCase() === name.toLowerCase() &&
      p.year === year
    );
    return Array.from(new Set(filtered.map(p => {
      const versionStr = `${p.version.major}.${p.version.minor}`;
      const statusLabel = p.status === 'public' ? ' (Publicado)' : 
                         p.status === 'private' ? ' (Privado)' : ' (Borrador)';
      return `${versionStr}${statusLabel}`;
    }))).sort((a, b) => b.localeCompare(a));
  }
}

export const studyPlanWithVersionControll = new StudyPlanWithVersionControll();
