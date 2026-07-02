describe('Agenda de contatos', () => {
  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Deve adicionar um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Karol Oliveira')
    cy.get('input[placeholder="E-mail"]').type('karol@email.com')
    cy.get('input[placeholder="Telefone"]').type('11999999999')

    cy.get('button[type="submit"]').click()

    cy.contains('Karol Oliveira').should('be.visible')
    cy.contains('karol@email.com').should('be.visible')
  })

  it('Deve alterar um contato', () => {
    cy.get('.edit').first().click()

    cy.get('input[placeholder="Nome"]')
      .clear()
      .type('Contato Alterado')

    cy.get('input[placeholder="E-mail"]')
      .clear()
      .type('contatoalterado@email.com')

    cy.get('input[placeholder="Telefone"]')
      .clear()
      .type('11988888888')

    cy.get('.alterar').click()

    cy.contains('Contato Alterado').should('be.visible')
  })

  it('Deve remover um contato', () => {
    cy.get('.contato').its('length').then((qtdAntes) => {
      cy.on('window:confirm', () => true)

      cy.get('.delete').first().click()

      cy.get('.contato').should('have.length', qtdAntes - 1)
    })
  })
})