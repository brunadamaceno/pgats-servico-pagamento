class ServicoDePagamento {
    constructor() {
        this.pagamentos = [];
    }

    pagar(codigoBarras, empresa, valor) {
        var categoria;
        if (valor > 100) {
            categoria = 'cara';
        } else{
            categoria = 'padrão';
        }
        const pagamento = { codigoBarras: codigoBarras, empresa: empresa, valor: valor, categoria: categoria };
        this.pagamentos.push(pagamento);
        return pagamento;
    }

    consultarUltimoPagamento() {
    return this.pagamentos[this.pagamentos.length - 1];
}
}

export { ServicoDePagamento };
