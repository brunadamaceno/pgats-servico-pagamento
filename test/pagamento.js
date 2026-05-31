import assert from 'node:assert';
import { ServicoDePagamento } from '../src/ServicoDePagamento.js';

describe('Testes do ServicoDePagamento', function() {

    it('deve retornar categoria padrão para valor igual a 100', function() {
        const servico = new ServicoDePagamento();
        servico.pagar('123456780', 'Empresa A', 100);
        const ultimoPagamento = servico.consultarUltimoPagamento();
        assert.equal(ultimoPagamento.categoria, 'padrão');
    });

    it('deve retornar categoria cara para valor igual a 100.01', function() {
        const servico = new ServicoDePagamento();
        servico.pagar('123456781', 'Empresa B', 100.01);
        const ultimoPagamento = servico.consultarUltimoPagamento();
        assert.equal(ultimoPagamento.categoria, 'cara');
    });

    it('deve retornar categoria padrão para valor igual a 99.99', function() {
        const servico = new ServicoDePagamento();
        servico.pagar('123456782', 'Empresa C', 99.99);
        const ultimoPagamento = servico.consultarUltimoPagamento();
        assert.equal(ultimoPagamento.categoria, 'padrão');
    });

    it('deve retornar o último pagamento com todas as propriedades corretas', function() {
        const servico = new ServicoDePagamento();
        servico.pagar('123456783', 'Empresa D', 100);
        const ultimoPagamento = servico.consultarUltimoPagamento();
        assert.equal(ultimoPagamento.codigoBarras, '123456783');
        assert.equal(ultimoPagamento.empresa, 'Empresa D');
        assert.equal(ultimoPagamento.valor, 100);
        assert.equal(ultimoPagamento.categoria, 'padrão');
    });

    it('deve retornar o último pagamento quando houver múltiplos pagamentos', function() {
        const servico = new ServicoDePagamento();
        servico.pagar('12345678', 'Empresa A', 100);
        servico.pagar('987654321', 'Empresa B', 200);
        servico.pagar('456789123', 'Empresa C', 300);
        const ultimoPagamento = servico.consultarUltimoPagamento();
        assert.equal(ultimoPagamento.codigoBarras, '456789123');
    });

});
