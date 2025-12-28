import type { LearningJourney, DifficultyLevel } from '../types';

const difficultyEmojis: Record<DifficultyLevel, string> = {
  beginner: '🟢',
  intermediate: '🟡',
  advanced: '🟠',
  expert: '🔴',
};

export function exportToJSON(journey: LearningJourney): void {
  const jsonString = JSON.stringify(journey, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  downloadBlob(blob, `learning-journey-${sanitizeFilename(journey.topic)}.json`);
}

export function exportToMarkdown(journey: LearningJourney): string {
  const lines: string[] = [
    `# Learning Journey: ${journey.topic}`,
    '',
    `**Difficulty Level:** ${capitalize(journey.baseDifficulty)} ${difficultyEmojis[journey.baseDifficulty]}`,
    `**Total Estimated Time:** ${journey.totalEstimatedTime}`,
    `**Created:** ${new Date(journey.createdAt).toLocaleDateString()}`,
    '',
    '---',
    '',
  ];

  journey.checkpoints.forEach((checkpoint) => {
    lines.push(`## Checkpoint ${checkpoint.number}: ${checkpoint.title}`);
    lines.push('');
    lines.push(`**Difficulty:** ${capitalize(checkpoint.difficulty)} ${difficultyEmojis[checkpoint.difficulty]}`);
    lines.push(`**Estimated Time:** ${checkpoint.estimatedTime}`);
    lines.push('');
    lines.push(checkpoint.description);
    lines.push('');

    lines.push('### Learning Objectives');
    checkpoint.learningObjectives.forEach((obj) => {
      lines.push(`- ${obj}`);
    });
    lines.push('');

    lines.push('### Activities');
    checkpoint.activities.forEach((activity) => {
      lines.push(`- ${activity}`);
    });
    lines.push('');

    lines.push('### Resources');
    checkpoint.resources.forEach((resource) => {
      lines.push(`- ${resource}`);
    });
    lines.push('');
    lines.push('---');
    lines.push('');
  });

  return lines.join('\n');
}

export function downloadMarkdown(journey: LearningJourney): void {
  const markdown = exportToMarkdown(journey);
  const blob = new Blob([markdown], { type: 'text/markdown' });
  downloadBlob(blob, `learning-journey-${sanitizeFilename(journey.topic)}.md`);
}

export function copyToClipboard(journey: LearningJourney): Promise<void> {
  const markdown = exportToMarkdown(journey);
  return navigator.clipboard.writeText(markdown);
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50);
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
