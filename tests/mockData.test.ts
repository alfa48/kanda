import { describe, it, expect } from 'vitest';
import { DISCIPLINES, TEACHERS, ACHIEVEMENTS } from '../mockData';

const allIdsUnique = (ids: string[]) => new Set(ids).size === ids.length;

describe('dados de demonstração', () => {
  it('tem disciplinas', () => {
    expect(DISCIPLINES.length).toBeGreaterThan(0);
  });

  it('ids únicos em disciplinas, professores e conquistas', () => {
    expect(allIdsUnique(DISCIPLINES.map(d => d.id))).toBe(true);
    expect(allIdsUnique(TEACHERS.map(t => t.id))).toBe(true);
    expect(allIdsUnique(ACHIEVEMENTS.map(a => a.id))).toBe(true);
  });

  const modules = DISCIPLINES.flatMap(d => (d.modules ?? []).map(m => ({ d, m })));
  const topics = modules.flatMap(({ m }) => (m.topics ?? []).map(t => ({ m, t })));
  const exercises = topics.flatMap(({ t }) => (t.exercises ?? []).map(e => ({ t, e })));

  it.each(modules)('módulo $m.id pertence à disciplina certa', ({ d, m }) => {
    expect(m.disciplineId).toBe(d.id);
  });

  it.each(topics)('tópico $t.id pertence ao módulo certo', ({ m, t }) => {
    expect(t.moduleId).toBe(m.id);
  });

  it.each(exercises)('exercício $e.id tem resposta correta válida', ({ t, e }) => {
    expect(e.topicId).toBe(t.id);
    expect(e.correctAnswer).toBeGreaterThanOrEqual(0);
    expect(e.correctAnswer).toBeLessThan(e.options.length);
  });
});
