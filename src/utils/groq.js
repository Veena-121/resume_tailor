const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

async function callGroq(apiKey, messages, maxTokens = 4000) {
  const res = await fetch(GROQ_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature: 0.2,
      max_tokens: maxTokens,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Groq API error: ${res.status}`);
  }

  const data = await res.json();
  const text = data.choices?.[0]?.message?.content || '';
  return text;
}

function parseJSON(raw) {
  const clean = raw.replace(/```json|```/g, '').trim();
  try {
    return JSON.parse(clean);
  } catch {
    const match = clean.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error('Could not parse JSON response');
  }
}

// STEP 1 — Score the resume against the job description
export async function scoreResume(apiKey, resume, jobDescription) {
  const prompt = `You are a senior ATS (Applicant Tracking System) specialist and recruiter.

Analyze the resume against the job description below. Be strict and honest.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Return ONLY valid JSON, no markdown, no extra text:
{
  "score": <integer 0-100>,
  "jobTitle": "<extracted job title from JD>",
  "company": "<company name if mentioned>",
  "verdict": "<one of: Strong Match | Good Match | Moderate Match | Weak Match | Poor Match>",
  "summary": "<2-3 sentence honest assessment of fit>",
  "atsIssues": ["<issue 1>", "<issue 2>"],
  "matchedKeywords": ["<kw1>","<kw2>","<kw3>",...],
  "missingKeywords": ["<kw1>","<kw2>","<kw3>",...],
  "sectionScores": {
    "experience": <0-100>,
    "skills": <0-100>,
    "education": <0-100>,
    "formatting": <0-100>
  },
  "strengths": ["<strength 1>","<strength 2>","<strength 3>"]
}

Be very strict. Score 0-40 for poor match, 41-65 moderate, 66-80 good, 81-100 strong.`;

  const raw = await callGroq(apiKey, [{ role: 'user', content: prompt }]);
  return parseJSON(raw);
}

// STEP 2 — Generate detailed change annotations (red/amber/green)
export async function analyzeChanges(apiKey, resume, jobDescription) {
  const prompt = `You are an expert resume editor. Analyze this resume line by line against the job description.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

For each meaningful line or section of the resume, provide an annotation.
Return ONLY valid JSON:
{
  "annotations": [
    {
      "line": "<exact text from resume, or section header>",
      "status": "<one of: keep | improve | remove | missing>",
      "priority": "<one of: high | medium | low>",
      "comment": "<specific, actionable comment explaining exactly what to change and why>",
      "suggestion": "<rewritten version of this line optimized for the JD, or null if keep/remove>"
    }
  ],
  "topChanges": [
    {
      "change": "<specific change to make>",
      "impact": "<why this matters for this job>",
      "priority": "<high | medium | low>"
    }
  ]
}

Rules:
- "keep" = already good, no change needed
- "improve" = good content but needs rewriting for better ATS/impact
- "remove" = irrelevant or harmful to this application
- "missing" = something that SHOULD be added (add as a new annotation with line="[ADD NEW]")
- Focus on the top 8-12 most impactful annotations
- Be very specific in suggestions — rewrite the actual line`;

  const raw = await callGroq(apiKey, [{ role: 'user', content: prompt }], 3000);
  return parseJSON(raw);
}

// STEP 3 — Generate the fully tailored resume
export async function tailorResume(apiKey, resume, jobDescription, annotations) {
  const topChanges = annotations?.topChanges?.map(c => `- ${c.change}`).join('\n') || '';

  const prompt = `You are a professional resume writer. Rewrite this resume to be perfectly tailored for the job description.

ORIGINAL RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

KEY CHANGES TO MAKE:
${topChanges}

Rules:
- Keep ALL factual information (companies, dates, education, real achievements)
- Rewrite bullet points with strong action verbs + quantified impact where possible
- Naturally weave in missing keywords from the JD
- Reorder sections/bullets to front-load most relevant experience
- Use clean, ATS-friendly formatting (no tables, columns, special chars)
- Write a powerful 2-3 line professional summary targeting this exact role
- Improve every weak or vague line with specific, impactful language

Return ONLY the plain text resume. No JSON, no markdown, no explanation. Just the resume text.`;

  const raw = await callGroq(apiKey, [{ role: 'user', content: prompt }], 3500);
  return raw.trim();
}
