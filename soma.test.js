const soma = require('./app')

describe('Testes para a função somar', () => {

  it('deve somar números positivos', () => {
    expect(soma(5, 5)).toBe(10);
  });

  it('deve somar números negativos', () => {
    expect(soma(-5, -5)).toBe(-10);
  });

});