const container = document.getElementById('tabela');

const produtos = [
    {nome: 'Teclado Gamer',preco: 'R$300,00', link: 'https://tecbuz.com.br/br/teclado-mecanico-gamer-machenike-k500b-b87-branco-e-azul-switch-brown-87-teclas-80-compacto-hotswap-rgb-wired-usb-c-abnt2?gad_source=1&gad_campaignid=23728843643&gbraid=0AAAABCuLf0-Yz6QLTpyQiV0VTkjAAh5wT&gclid=Cj0KCQjw6ObWBhDDARIsAFdfcUjxkOUI9c7sr5SAiqL6fTO8fkZyLlDGGfha-eYKR-nn3OP9fYSh6HIaApsAEALw_wcB', img: '../Pages/img/teclado-gamer-mecanico-ox-moon-tkl-60-001-removebg-preview.png'},
    {nome: 'Mouse Gamer', preco: 'R$150,00', link: 'https://www.kalunga.com.br/prod/mouse-gamer-logitech-g502-hero-com-rgb-lightsync-ajustes-de-peso-11-botoes-programaveis-e-sensor-hero-25k-cx-1-un/436001?srsltid=AU7gw4XBHXPq1q4akwy_4y2qlVQa1PrAwssAMELck0MSeDAG05RMdwu_bQY', img: '../Pages/img/gproxb-removebg-preview.png'},
    {nome: 'Controle xbox one', preco: 'R$110,00', link: 'https://www.amazon.com.br/Controle-controle-Zamia-compat%C3%ADvel-integrada/dp/B08GBXWGYR?source=ps-sl-shoppingads-lpcontext&ref_=fplfs&psc=1&smid=ACVOUMRT04IX4', img: '../Pages/img/483dde0b04-removebg-preview.png'},
    {nome: 'PC gamer', preco: 'R$29.999,00', link: 'https://www.novaliderinformatica.com.br/computadores/pc-gamer/pc-gamer-ryzen-7-9850x3d-rtx-5080-16gb-32gb-ddr5-ssd-2tb-wi-fi?variant_id=49&parceiro=5431&gad_source=1&gad_campaignid=24072722768&gbraid=0AAAAACPc_0xEZWXbnilrzEZ8j7RbRVXRN&gclid=Cj0KCQjw6ObWBhDDARIsAFdfcUjkSJOzAbwQ10g-6GenP1BH-Qn70uoVMn9t3j9WJRga0hK0rDsaNJwaAipJEALw_wcB', img: '../Pages/img/images-removebg-preview.png'}
];

produtos.forEach((item) => {
    container.insertAdjacentHTML('beforeend', `
              <li>

                    <h3>${item.nome}</h3>
                    <div>
                        <p>Preço: ${item.preco}</p>
                        <a
                            href=${item.link}><button>Clique
                                aqui para comprar!</button></a>
                        <img src=${item.img}
                        class="images"</img>
                    </div>
                </li>`)
});