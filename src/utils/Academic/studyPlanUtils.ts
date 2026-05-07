
export interface ParsedStudyPlanName {
  displayName: string;
  status: 'public' | 'draft' | 'private';
  version: {
    major: number;
    minor: number;
  };
}

/**
 * Parses a study plan name string in the format: "nombre|status:public|version:1.0"
 * If the format is invalid, returns the whole string as displayName with default values.
 */
export const parseStudyPlanName = (fullName: string): ParsedStudyPlanName => {
  if (!fullName) {
    return { displayName: "", status: "draft", version: { major: 0, minor: 0 } };
  }

  const parts = fullName.split("|");
  
  if (parts.length < 2) {
    return { displayName: fullName, status: "draft", version: { major: 0, minor: 0 } };
  }

  const displayName = parts[0];
  let status: 'public' | 'draft' | 'private' = 'draft';
  let version = { major: 0, minor: 0 };

  parts.forEach(part => {
    if (part.startsWith("status:")) {
      const statusValue = part.split(":")[1];
      if (statusValue === "public" || statusValue === "draft" || statusValue === "private") {
        status = statusValue;
      }
    } else if (part.startsWith("version:")) {
      const versionStr = part.split(":")[1] || "0.0";
      const [maj, min] = versionStr.split('.').map(n => parseInt(n, 10));
      version = {
        major: isNaN(maj) ? 0 : maj,
        minor: isNaN(min) ? 0 : min
      };
    }
  });

  return { displayName, status, version };
};

/**
 * Stringifies a study plan name object into the format: "nombre|status:public|version:1.0"
 */
export const stringifyStudyPlanName = (data: ParsedStudyPlanName): string => {
  return `${data.displayName}|status:${data.status}|version:${data.version.major}.${data.version.minor}`;
};

/**
 * Increments a version string according to the new rules:
 * - 'major' (Publication): X.Y -> (X+1).0
 * - 'minor' (Draft/Edit): X.Y -> X.(Y+1)
 */
export const incrementVersion = (version: { major: number, minor: number }, type: 'major' | 'minor' = 'minor'): { major: number, minor: number } => {
  let { major, minor } = version;

  if (type === 'major') {
    major++;
    minor = 0;
  } else {
    minor++;
  }

  return { major, minor };
};
