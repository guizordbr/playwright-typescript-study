// `test` define casos de teste; `expect` verifica se o resultado observado corresponde ao esperado.
import { test, expect } from '@playwright/test';


// TEST COBRINDO O PROCESSO DE LOGIN E COMPRA COM CREDENCIAIS VÁLIDAS

// O primeiro argumento identifica o teste; `page` é a aba do navegador fornecida pelo Playwright.
test('test login and buy process successful', async ({ page }) => {
  // Abre a página inicial da loja de demonstração.
  await page.goto('https://www.saucedemo.com/');

  // Localiza o bloco com credenciais de exemplo e clica nele.
  await page.locator('[data-test="login-credentials"]').click();

  // Encontra o campo de usuário pelo atributo `data-test` e preenche o nome de usuário.
  await page.locator('[data-test="username"]').fill('standard_user');

  // Encontra o campo de senha e preenche a senha de demonstração.
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // Clica no botão para enviar o formulário de login.
  await page.locator('[data-test="login-button"]').click();

  // Abre a página do produto identificado pelo seletor `item-4-title-link`.
  await page.locator('[data-test="item-4-title-link"]').click();

  // Adiciona o produto atual ao carrinho.
  await page.locator('[data-test="add-to-cart"]').click();

  // Abre o carrinho para revisar os produtos selecionados.
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Inicia o processo de finalização da compra.
  await page.locator('[data-test="checkout"]').click();

  // Preenche o campo de primeiro nome com os dados de entrega.
  await page.locator('[data-test="firstName"]').fill('guilherme');

  // Preenche o campo de sobrenome.
  await page.locator('[data-test="lastName"]').fill('damaceno');

  // Preenche o código postal.
  await page.locator('[data-test="postalCode"]').fill('123456');

  // Envia os dados de entrega e avança para a próxima etapa.
  await page.locator('[data-test="continue"]').click();

  // Confirma a compra.
  await page.locator('[data-test="finish"]').click();

// Checa se a mensagem da compra está sendo exibida corretamente na tela de confirmação.
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

  // Volta para a lista de produtos após concluir o fluxo.
  await page.locator('[data-test="back-to-products"]').click();
})


// TEST COBRINDO O PROCESSO DE LOGIN E COMPRA COM AMBAS CREDENCIAIS INVÁLIDAS

// O nome descreve o cenário: tentar entrar usando credenciais inválidas.
test('test login and buy process with two invalid credentials', async ({ page }) => {
  // Abre a página de login no navegador controlado pelo Playwright.
  await page.goto('https://www.saucedemo.com/');

  // Clica no bloco que mostra as credenciais de exemplo da loja.
  await page.locator('[data-test="login-credentials"]').click();

  // `getByPlaceholder` localiza o campo pelo texto de dica exibido dentro dele.
  // `fill` preenche o campo com um nome de usuário inválido para este teste.
  await page.getByPlaceholder('Username').fill('invalid_user');

  // Localiza o campo de senha pelo placeholder e preenche uma senha inválida.
  await page.getByPlaceholder('Password').fill('invalid_password');

  // `getByRole` procura um elemento com papel de botão e nome acessível "Login".
  // `click` clica nesse botão para enviar as credenciais.
  await page.getByRole('button', { name: 'Login' }).click();

  // `locator` encontra a mensagem de erro pelo atributo `data-test="error"`.
  // `expect(...).toHaveText(...)` verifica que o texto exibido é exatamente o esperado.
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');

});

// TEST COBRINDO O PROCESSO DE LOGIN E COMPRA COM CREDENCIAIS INVÁLIDAS (SENHA INVÁLIDA)

test('test login and buy process with only password invalid credentials', async ({ page }) => {
  // Abre a página de login no navegador controlado pelo Playwright.
  await page.goto('https://www.saucedemo.com/');

  // Clica no bloco que mostra as credenciais de exemplo da loja.
  await page.locator('[data-test="login-credentials"]').click();

  // `getByPlaceholder` localiza o campo pelo texto de dica exibido dentro dele.

  await page.getByPlaceholder('Username').fill('standard_user');

  // Localiza o campo de senha pelo placeholder e preenche uma senha inválida.
  await page.getByPlaceholder('Password').fill('invalid_password');

  // `getByRole` procura um elemento com papel de botão e nome acessível "Login".
  // `click` clica nesse botão para enviar as credenciais.
  await page.getByRole('button', { name: 'Login' }).click();

  // `locator` encontra a mensagem de erro pelo atributo `data-test="error"`.
  // `expect(...).toHaveText(...)` verifica que o texto exibido é exatamente o esperado.
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');})


  // TEST COBRINDO O PROCESSO DE LOGIN E COMPRA COM CREDENCIAIS INVÁLIDAS (USUÁRIO INVÁLIDO)
  test('test login and buy process with only username invalid credentials', async ({ page }) => {
  // Abre a página de login no navegador controlado pelo Playwright.
  await page.goto('https://www.saucedemo.com/');

  // Clica no bloco que mostra as credenciais de exemplo da loja.
  await page.locator('[data-test="login-credentials"]').click();

  // `getByPlaceholder` localiza o campo pelo texto de dica exibido dentro dele.
  // `fill` preenche o campo com um nome de usuário inválido para este teste.
  await page.getByPlaceholder('Username').fill('invalid_user');

  // Localiza o campo de senha pelo placeholder e preenche uma senha válida.
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // `getByRole` procura um elemento com papel de botão e nome acessível "Login".
  // `click` clica nesse botão para enviar as credenciais.
  await page.getByRole('button', { name: 'Login' }).click();

  // `locator` encontra a mensagem de erro pelo atributo `data-test="error"`.
  // `expect(...).toHaveText(...)` verifica que o texto exibido é exatamente o esperado.
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
})