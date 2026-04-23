describe('API de Gestão Financeira - Módulo Atacadista', () => {
    it('CT001 - Deve emitir uma nova fatura com sucesso via POST', () => {
        cy.request({
            method: 'POST', 
            url: 'https://jsonplaceholder.typicode.com/posts', 
            body: {
                clienteId: 5050,
                valorFatura: 1250.75,
                descricao: "Venda Atacado Lote A2"
            },
            
            failOnStatusCode: false

        }).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body).to.have.property('clienteId', 5050);
            expect(response.body).to.not.be.null;

            cy.log('ID da Fatura Gerada: ' + response.body.id);
        });
    });
});