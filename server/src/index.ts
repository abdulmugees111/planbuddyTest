import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${OPENAI_API_KEY}`;

function getFutureDate(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

app.post('/plan', async (req, res) => {
  try {
    const { goal, horizon } = req.body as any;
    
    if (!goal || !horizon) {
      return res.status(400).json({ error: 'Goal and horizon are required' });
    }

    console.log(`🎯 Generating plan for: "${goal}" (${horizon})`);

    const today = new Date().toISOString().split('T')[0];
    const horizonText = horizon === 'today' ? 'today' : 'this week';

    const promptText = `Create a task plan for "${goal}" with ${horizonText} horizon. 
    Return ONLY JSON with this structure: { "tasks": [ { "id": "1", "title": "Task", "dueDate": "${today}", "priority": "high", "notes": "Details", "emoji": "🔧" } ] }
    Create 4-6 realistic tasks with proper priorities and due dates.`;

    const prompt = {
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1500,
      }
    };

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(prompt),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json() as any;
    
    let tasks = [];
    
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      const responseText = data.candidates[0].content.parts[0].text;
      
      try {
        const jsonText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const parsed = JSON.parse(jsonText);
        tasks = parsed.tasks || [];
      } catch {
        tasks = [];
      }
    }

    // Fallback tasks
    if (tasks.length === 0) {
      tasks = [
        {
          id: '1',
          title: `Research: ${goal}`,
          dueDate: today,
          priority: 'high',
          notes: 'Start by gathering information',
          emoji: '🔍'
        },
        {
          id: '2',
          title: 'Create action plan',
          dueDate: today,
          priority: 'high',
          notes: 'Break down into steps',
          emoji: '📝'
        },
        {
          id: '3',
          title: 'Set up tools',
          dueDate: horizon === 'today' ? today : getFutureDate(1),
          priority: 'medium',
          notes: 'Prepare your workspace',
          emoji: '⚙️'
        },
        {
          id: '4',
          title: 'Complete first milestone',
          dueDate: horizon === 'today' ? today : getFutureDate(2),
          priority: 'high',
          notes: 'Focus on first objective',
          emoji: '🎯'
        }
      ];
    }

    // Ensure tasks have proper structure
    const finalTasks = tasks.map((task: any, index: number) => ({
      id: task.id || `task-${index}-${Date.now()}`,
      title: task.title || `Task ${index + 1}`,
      dueDate: task.dueDate || today,
      priority: ['low', 'medium', 'high'].includes(task.priority) ? task.priority : 'medium',
      notes: task.notes || '',
      emoji: task.emoji || '📝',
      completed: false
    }));

    res.json({ tasks: finalTasks });

  } catch (err: any) {
    console.error('Server error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', api: 'Gemini' });
});

const port = process.env.PORT || 8787;
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
