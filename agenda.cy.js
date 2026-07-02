describe('Agenda de contatos', () => {
  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('deve adicionar um contato', () => {
    cy.get('input').eq(0).type('Karol Oliveira')
    cy.get('input').eq(1).type('karol@email.com')
    cy.get('input').eq(2).type('51999999999')

    cy.contains('Adicionar').click()

    cy.contains('Karol Oliveira').should('exist')
  })

  it('deve editar um contato', () => {
    cy.contains('Editar').first().click()

    cy.get('input').eq(0).clear()
    cy.get('input').eq(0).type('Karol Editada')

    cy.contains('Salvar').click()

    cy.contains('Karol Editada').should('exist')
  })

  it('deve remover um contato', () => {
    cy.contains('Deletar').first().click()

    cy.contains('gian Souza').should('not.exist')
  })
})