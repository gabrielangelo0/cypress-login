describe("E2E - Tela de login", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000");
  });

  it("deve exibir a tela de login corretamente", () => {
    // Verifica se os campos existem com os IDs corretos
    cy.get("#email").should("be.visible");
    cy.get("#senha").should("be.visible");
    cy.get("button[type='submit']").should("be.visible").and("contain", "Entrar");
  });

  it("deve permitir preencher o campo de e-mail", () => {
    const email = "usuario@example.com";
    
    cy.get("#email")
      .type(email)
      .should("have.value", email);
  });

  it("deve permitir preencher o campo de senha", () => {
    const senha = "123456";
    
    cy.get("#senha")
      .type(senha)
      .should("have.value", senha);
  });

  it("deve permitir o envio de credenciais através do formulário", () => {
    // Preenche o campo de e-mail
    cy.get("#email").type("usuario@example.com");
    
    // Preenche o campo de senha
    cy.get("#senha").type("123456");
    
    // Clica no botão de enviar
    cy.get("button[type='submit']").click();
    
    // Verifica se foi redirecionado para /dashboard
    cy.url().should("include", "/dashboard");
  });

  it("deve validar que os campos têm os IDs corretos", () => {
    // Verifica que o campo de email tem o ID 'email'
    cy.get("input[type='email']").should("have.attr", "id", "email");
    
    // Verifica que o campo de senha tem o ID 'senha'
    cy.get("input[type='password']").should("have.attr", "id", "senha");
  });

  it("deve validar os placeholders dos campos", () => {
    cy.get("#email").should("have.attr", "placeholder", "seu@exemplo.com");
    cy.get("#senha").should("have.attr", "placeholder", "••••••••");
  });
});
