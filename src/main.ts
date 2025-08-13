import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,
});

const page = await browser.newPage();
await page.goto(
  "https://sucupira.capes.gov.br/sucupira/public/consultas/coleta/veiculoPublicacaoQualis/listaConsultaGeralPeriodicos.jsf"
);

await page.locator("select.form-control").click();

setTimeout(() => {
  browser.close();
}, 3000);
