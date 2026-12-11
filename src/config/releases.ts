export type TargetOS = 'windows' | 'macos';

export const VOCA_VERSION = '1.0.0';
export const GITHUB_REPO_URL = 'https://github.com/oceands/Voca';
export const RELEASES_PAGE_URL = 'https://github.com/oceands/Voca/releases/latest';
export const RELEASES_DOWNLOAD_URL = 'https://github.com/oceands/Voca/releases/latest/download';

export interface DownloadChoice {
  id: string;
  label: string;
  buttonLabel: string;
  fileName: string;
}

export const DOWNLOAD_CHOICES: Record<TargetOS, DownloadChoice[]> = {
  windows: [
    { id: 'x64-exe', label: 'Windows x64 — NSIS installer (.exe)', buttonLabel: 'Download .exe installer', fileName: `Voca_${VOCA_VERSION}_x64-setup.exe` },
    { id: 'x64-msi', label: 'Windows x64 — MSI installer (.msi)', buttonLabel: 'Download .msi installer', fileName: `Voca_${VOCA_VERSION}_x64_en-US.msi` },
    { id: 'arm64-exe', label: 'Windows ARM64 — NSIS installer (.exe)', buttonLabel: 'Download .exe installer', fileName: `Voca_${VOCA_VERSION}_arm64-setup.exe` },
    { id: 'arm64-msi', label: 'Windows ARM64 — MSI installer (.msi)', buttonLabel: 'Download .msi installer', fileName: `Voca_${VOCA_VERSION}_arm64_en-US.msi` },
  ],
  macos: [
    { id: 'apple-dmg', label: 'macOS Apple Silicon — disk image (.dmg)', buttonLabel: 'Download .dmg installer', fileName: `Voca_${VOCA_VERSION}_aarch64.dmg` },
    { id: 'apple-app', label: 'macOS Apple Silicon — app bundle (.app.tar.gz)', buttonLabel: 'Download app bundle', fileName: `Voca_${VOCA_VERSION}_aarch64.app.tar.gz` },
    { id: 'intel-dmg', label: 'macOS Intel — disk image (.dmg)', buttonLabel: 'Download .dmg installer', fileName: `Voca_${VOCA_VERSION}_x64.dmg` },
    { id: 'intel-app', label: 'macOS Intel — app bundle (.app.tar.gz)', buttonLabel: 'Download app bundle', fileName: `Voca_${VOCA_VERSION}_x64.app.tar.gz` },
  ],
};

export function getDownloadUrl(fileName: string): string {
  return `${RELEASES_DOWNLOAD_URL}/${fileName}`;
}
