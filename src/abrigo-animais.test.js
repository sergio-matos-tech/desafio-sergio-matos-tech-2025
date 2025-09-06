import { AbrigoAnimais } from './abrigo-animais.js';

describe('Abrigo de Animais - Desafio Técnico', () => {
  let abrigo;

  beforeEach(() => {
    abrigo = new AbrigoAnimais();
  });

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  describe('Validação de Entradas Adicionais', () => {
    test('deve retornar erro para animal duplicado na lista', () => {
      const resultado = abrigo.encontraPessoas('RATO,BOLA', '', 'Rex,Rex');
      expect(resultado).toEqual({ erro: 'Animal inválido' });
    });

    test('deve retornar erro para brinquedo duplicado na lista da pessoa', () => {
        const resultado = abrigo.encontraPessoas('RATO,BOLA,RATO', '', 'Rex');
        expect(resultado).toEqual({ erro: 'Brinquedo inválido' });
    });
  });

  describe('Regras para Locojabuti', () => {
    test('deve permitir adoção do Loco se a pessoa também adotar outro animal', () => {
      const resultado = abrigo.encontraPessoas('SKATE,RATO,BOLA', '', 'Rex,Loco');
      expect(resultado.lista).toEqual(['Loco - pessoa 1', 'Rex - pessoa 1']);
    });
    
    test('NÃO deve permitir adoção do Loco se a pessoa não adotar mais ninguém', () => {
      const resultado = abrigo.encontraPessoas('RATO,SKATE', '', 'Fofo,Loco');
      expect(resultado.lista).toEqual(['Fofo - abrigo', 'Loco - abrigo']);
    });
  });

  describe('Regra de Limite de Adoções', () => {
    test('deve limitar as adoções de uma pessoa a 3 animais', () => {
      const brinquedosPessoa1 = 'LASER,RATO,BOLA,CAIXA,NOVELO';
      const animaisParaAdocao = 'Rex,Bola,Bebe,Zero';
      
      const resultado = abrigo.encontraPessoas(brinquedosPessoa1, '', animaisParaAdocao);

      expect(resultado.lista).toEqual([
        'Bebe - pessoa 1',
        'Bola - pessoa 1',
        'Rex - pessoa 1',
        'Zero - abrigo',
      ]);
    });
  });

  test('Deve designar Mimi ao abrigo por empate', () => {
    const resultado = abrigo.encontraPessoas('BOLA,LASER', 'BOLA,NOVELO,LASER', 'Mimi');
    expect(resultado.lista).toEqual(['Mimi - abrigo']);
  });
});