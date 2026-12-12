import { describe, it, expect, vi, beforeEach } from 'vitest';

const { generateContent } = vi.hoisted(() => ({ generateContent: vi.fn() }));
vi.mock('@google/genai', () => ({
  GoogleGenAI: vi.fn().mockImplementation(() => ({ models: { generateContent } })),
}));

import { generateStudyPlan, explainConcept, generateQuizQuestion } from '../services/geminiService';

beforeEach(() => {
  generateContent.mockReset();
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('generateStudyPlan', () => {
  it('devolve o texto do modelo', async () => {
    generateContent.mockResolvedValue({ text: '1. Álgebra' });
    expect(await generateStudyPlan('Engenharia', 'básico', 'funções')).toBe('1. Álgebra');
  });

  it('inclui objetivo, nível e dificuldades no prompt', async () => {
    generateContent.mockResolvedValue({ text: 'ok' });
    await generateStudyPlan('Medicina', 'intermédio', 'química orgânica');
    const prompt = generateContent.mock.calls[0][0].contents as string;
    expect(prompt).toContain('Medicina');
    expect(prompt).toContain('intermédio');
    expect(prompt).toContain('química orgânica');
  });

  it('usa um plano padrão quando a resposta vem vazia', async () => {
    generateContent.mockResolvedValue({ text: '' });
    expect(await generateStudyPlan('x', 'y', 'z')).toMatch(/Matemática Básica/);
  });

  it('não rebenta quando a API falha', async () => {
    generateContent.mockRejectedValue(new Error('rede'));
    expect(await generateStudyPlan('x', 'y', 'z')).toMatch(/Não foi possível/);
  });
});

describe('explainConcept', () => {
  it('devolve mensagem de erro amigável se a API falhar', async () => {
    generateContent.mockRejectedValue(new Error('quota'));
    expect(await explainConcept('derivada', 'cálculo')).toMatch(/Erro/);
  });
});

describe('generateQuizQuestion', () => {
  it('devolve string vazia em caso de erro', async () => {
    generateContent.mockRejectedValue(new Error('x'));
    expect(await generateQuizQuestion('trigonometria')).toBe('');
  });
});
