// prepararEnvio (src/sigilo.js): na nuvem, o que sai do servidor não tem dado pessoal nem os nomes passados; fora da
// nuvem, o texto segue igual. Dados FICTÍCIOS.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { prepararEnvio } from '../src/sigilo.js';

const SISTEMA = 'Você resume processos.';
const USUARIO = 'Parte: Maria Exemplo da Silva, CPF 529.982.247-25, e-mail maria@exemplo.test. Processo 0001234-56.2026.8.26.0100.';

test('na nuvem: CPF, e-mail e o nome passado saem; o número do processo fica', () => {
  const env = prepararEnvio({ sistema: SISTEMA, usuario: USUARIO, nuvem: true, nomes: ['Maria Exemplo da Silva'] });
  assert.ok(!env.usuario.includes('529.982.247-25'), 'CPF saiu');
  assert.ok(!env.usuario.includes('maria@exemplo.test'), 'e-mail saiu');
  assert.ok(!/Maria Exemplo/.test(env.usuario), 'nome passado saiu');
  assert.ok(env.usuario.includes('0001234-56.2026.8.26.0100'), 'número CNJ fica');
});

test('na nuvem: a resposta volta com os dados no lugar', () => {
  const env = prepararEnvio({ sistema: SISTEMA, usuario: USUARIO, nuvem: true, nomes: ['Maria Exemplo da Silva'] });
  const marcadorCpf = env.usuario.match(/\[CPF_\d+\]/)[0];
  const resposta = env.revelar(`Confirme o ${marcadorCpf} com a equipe.`);
  assert.ok(resposta.includes('529.982.247-25'));
});

test('fora da nuvem: nada muda', () => {
  const env = prepararEnvio({ sistema: SISTEMA, usuario: USUARIO, nuvem: false, nomes: ['Maria Exemplo da Silva'] });
  assert.equal(env.usuario, USUARIO);
  assert.equal(env.sistema, SISTEMA);
  assert.equal(env.revelar('texto'), 'texto');
});
