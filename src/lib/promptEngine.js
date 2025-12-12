/**
 * Generates a structured prompt based on the user's input components.
 * To avoid hallucinations, we enforce a strict structure:
 * 1. Role (Persona)
 * 2. Task (Objective)
 * 3. Context (Background info)
 * 4. Constraints (Negative constraints)
 * 5. Output Format (Structure of the answer)
 */
export function generatePrompt({
    role = 'Data Analyst',
    objective = '',
    context = '',
    constraints = '',
    format = 'Markdown'
}) {
    if (!objective) return '';

    const sections = [];

    // 1. Role Definition
    if (role) {
        sections.push(`**ROLE**\nYou are an expert ${role}. You have deep knowledge in this domain.`);
    }

    // 2. Task / Objective
    sections.push(`**OBJECTIVE**\nYour task is to: ${objective}`);

    // 3. Context
    if (context) {
        sections.push(`**CONTEXT**\n${context}`);
    }

    // 4. Constraints
    if (constraints) {
        sections.push(`**CONSTRAINTS & RULES**\n- ${constraints.split('\n').join('\n- ')}`);
    }

    // 5. Output Format
    if (format) {
        sections.push(`**OUTPUT FORMAT**\nPlease provide the response in ${format} format. Ensure the output is clear, direct, and free of fluff.`);
    }

    // 6. Anti-Hallucination Guardrail
    sections.push(`**IMPORTANT**\nIf you are unsure or lack sufficient information, state that clearly. Do not make up facts.`);

    return sections.join('\n\n');
}
