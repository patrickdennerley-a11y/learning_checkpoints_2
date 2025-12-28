import type { DifficultyLevel, LearningJourney, Checkpoint } from '../types';

const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

function generateSystemPrompt(topic: string, difficulty: DifficultyLevel): string {
  const difficultyDescriptions = {
    beginner: 'Assume no prior knowledge. Start from the absolute basics and build up slowly.',
    intermediate: 'Assume basic familiarity with fundamentals. Focus on developing practical skills.',
    advanced: 'Assume solid working knowledge. Focus on complex concepts and optimization.',
    expert: 'Assume deep understanding. Focus on mastery, edge cases, and pushing boundaries.',
  };

  return `You are an expert curriculum designer and educational specialist. Your task is to create a comprehensive, progressive learning journey for someone who wants to learn "${topic}" at the ${difficulty} level.

${difficultyDescriptions[difficulty]}

Create a learning journey with 8-12 checkpoints that progressively build on each other. Each checkpoint should:
1. Build upon knowledge from previous checkpoints
2. Have clear, measurable learning objectives
3. Include both theoretical understanding and practical application
4. Vary slightly in relative difficulty (some can be easier review, some more challenging)

You MUST respond with ONLY valid JSON in the following exact format (no additional text, no markdown code blocks):
{
  "totalEstimatedTime": "X weeks/months",
  "checkpoints": [
    {
      "number": 1,
      "title": "Checkpoint Title",
      "description": "2-3 sentence description of what this checkpoint covers and why it's important",
      "estimatedTime": "X hours/days",
      "difficulty": "beginner|intermediate|advanced|expert",
      "learningObjectives": [
        "Specific, measurable objective 1",
        "Specific, measurable objective 2",
        "Specific, measurable objective 3"
      ],
      "activities": [
        "Practical exercise or project 1",
        "Practical exercise or project 2"
      ],
      "resources": [
        "Suggested resource or material 1",
        "Suggested resource or material 2"
      ]
    }
  ]
}

Important:
- Each checkpoint's difficulty should be relative to the overall journey - early checkpoints can be "beginner" even in an "expert" journey if they're foundational reviews
- Activities should be specific and actionable, not vague
- Resources should be types of materials (e.g., "Interactive coding exercises", "Video tutorials on X") not specific URLs
- Make the journey engaging and motivating`;
}

export async function testApiConnection(apiKey: string): Promise<boolean> {
  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 5,
      }),
    });

    if (response.ok) {
      return true;
    }

    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `API error: ${response.status}`);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to connect to DeepSeek API');
  }
}

export async function generateLearningJourney(
  apiKey: string,
  topic: string,
  difficulty: DifficultyLevel,
  onProgress?: (message: string, progress: number) => void
): Promise<LearningJourney> {
  onProgress?.('Analyzing topic...', 10);

  const systemPrompt = generateSystemPrompt(topic, difficulty);

  onProgress?.('Creating learning milestones...', 30);

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Create a detailed ${difficulty} level learning journey for: "${topic}"` },
        ],
        max_tokens: 4000,
        temperature: 0.7,
      }),
    });

    onProgress?.('Processing response...', 70);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('No response content received from API');
    }

    onProgress?.('Finalizing journey...', 90);

    // Parse JSON response - handle potential markdown code blocks
    let jsonContent = content;
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonContent = jsonMatch[1];
    }

    let parsedData;
    try {
      parsedData = JSON.parse(jsonContent.trim());
    } catch (parseError) {
      console.error('Failed to parse API response:', content);
      throw new Error('Failed to parse learning journey data. Please try again.');
    }

    // Validate and transform the response
    if (!parsedData.checkpoints || !Array.isArray(parsedData.checkpoints)) {
      throw new Error('Invalid response format: missing checkpoints array');
    }

    const checkpoints: Checkpoint[] = parsedData.checkpoints.map((cp: Partial<Checkpoint>, index: number) => ({
      id: `checkpoint-${Date.now()}-${index}`,
      number: cp.number || index + 1,
      title: cp.title || `Checkpoint ${index + 1}`,
      description: cp.description || '',
      estimatedTime: cp.estimatedTime || 'To be determined',
      difficulty: validateDifficulty(cp.difficulty) || difficulty,
      learningObjectives: Array.isArray(cp.learningObjectives) ? cp.learningObjectives : [],
      activities: Array.isArray(cp.activities) ? cp.activities : [],
      resources: Array.isArray(cp.resources) ? cp.resources : [],
    }));

    onProgress?.('Journey complete!', 100);

    const journey: LearningJourney = {
      id: `journey-${Date.now()}`,
      topic,
      baseDifficulty: difficulty,
      checkpoints,
      createdAt: new Date().toISOString(),
      totalEstimatedTime: parsedData.totalEstimatedTime || 'Varies based on pace',
    };

    return journey;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to generate learning journey');
  }
}

function validateDifficulty(value: unknown): DifficultyLevel | null {
  const validLevels: DifficultyLevel[] = ['beginner', 'intermediate', 'advanced', 'expert'];
  if (typeof value === 'string' && validLevels.includes(value as DifficultyLevel)) {
    return value as DifficultyLevel;
  }
  return null;
}

export async function regenerateCheckpoint(
  apiKey: string,
  journey: LearningJourney,
  checkpointIndex: number
): Promise<Checkpoint> {
  const checkpoint = journey.checkpoints[checkpointIndex];
  const prevCheckpoint = checkpointIndex > 0 ? journey.checkpoints[checkpointIndex - 1] : null;
  const nextCheckpoint = checkpointIndex < journey.checkpoints.length - 1
    ? journey.checkpoints[checkpointIndex + 1]
    : null;

  const prompt = `You are regenerating checkpoint ${checkpoint.number} for a ${journey.baseDifficulty} level learning journey about "${journey.topic}".

${prevCheckpoint ? `Previous checkpoint: "${prevCheckpoint.title}" - ${prevCheckpoint.description}` : 'This is the first checkpoint.'}
${nextCheckpoint ? `Next checkpoint: "${nextCheckpoint.title}" - ${nextCheckpoint.description}` : 'This is the final checkpoint.'}

Current checkpoint to regenerate: "${checkpoint.title}"

Create a fresh version of this checkpoint that:
1. Maintains continuity with surrounding checkpoints
2. Has different activities and approaches than before
3. Keeps a similar scope and difficulty level

Respond with ONLY valid JSON (no markdown, no extra text):
{
  "title": "New checkpoint title",
  "description": "2-3 sentence description",
  "estimatedTime": "X hours/days",
  "difficulty": "${checkpoint.difficulty}",
  "learningObjectives": ["Objective 1", "Objective 2", "Objective 3"],
  "activities": ["Activity 1", "Activity 2"],
  "resources": ["Resource 1", "Resource 2"]
}`;

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
      temperature: 0.8,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  let jsonContent = content;
  const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonContent = jsonMatch[1];
  }

  const parsedData = JSON.parse(jsonContent.trim());

  return {
    id: checkpoint.id,
    number: checkpoint.number,
    title: parsedData.title || checkpoint.title,
    description: parsedData.description || checkpoint.description,
    estimatedTime: parsedData.estimatedTime || checkpoint.estimatedTime,
    difficulty: validateDifficulty(parsedData.difficulty) || checkpoint.difficulty,
    learningObjectives: Array.isArray(parsedData.learningObjectives)
      ? parsedData.learningObjectives
      : checkpoint.learningObjectives,
    activities: Array.isArray(parsedData.activities)
      ? parsedData.activities
      : checkpoint.activities,
    resources: Array.isArray(parsedData.resources)
      ? parsedData.resources
      : checkpoint.resources,
  };
}
