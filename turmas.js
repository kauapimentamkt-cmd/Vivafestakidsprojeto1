// Turma completa (dez/2026). Enquanto o painel ainda guardar a lista antiga, sem nenhuma edição,
// o site e o painel usam esta. Assim que alguém publicar pelo painel, vale o que estiver lá.
function turmasNovas(d){
  const antiga='Dupla azul e rosa|Esponja divertida|Casal clássico|Gatinha do laço|Princesa da trança|Princesa da maçã|Galinha azul';
  if(d&&d.turmas&&d.turmas.map(t=>t.nome).join('|')===antiga)d.turmas=[
    ['azul2','Stitch e Angel','Fofura em dobro para abraçar e dançar.'],
    ['esponja2','Bob Esponja','Gargalhada garantida do começo ao fim.'],
    ['casal2','Mickey e Minnie','Os favoritos de todas as idades.'],
    ['mario','Mario Bros','Pronto para pular de alegria na festa.'],
    ['gatinha2','Hello Kitty','Delicada, fofa e pronta para a foto.'],
    ['princesa-tranca2','Rapunzel','Um encontro de conto de fadas.'],
    ['princesa-maca2','Branca de Neve','O encanto do clássico, ao vivo na festa.'],
    ['galinha2','Galinha Pintadinha','A alegria dos pequenininhos.'],
    ['bita','Bita','Cartola, bigode e muita música na festa.'],
    ['bolofofos','Bolofofos','A gatinha e o polvo que as crianças cantam junto.'],
    ['herois2','Hulk e Homem-Aranha','Força e aventura na mesma festa.'],
    ['armadura2','Homem de Ferro','Uma entrada que ninguém esquece.'],
    ['toy2','Buzz e Woody','Amizade e aventura para todas as idades.']
  ].map(([i,nome,desc])=>({img:'img/'+i+'.webp',nome,desc}));
  return briefing(d);
}

// Textos do briefing (25/12/2026). Mesma regra: só troca o que ainda está com o texto provisório.
const VFK={
  // sem foto, o sócio não aparece no site
  socios:[{nome:'Nathan Reis',img:'img/nathan2.webp'},{nome:'Paulo Ricardo',img:'img/paulo.webp'}],
  quem:"A Viva Festa Kids nasceu em junho de 2025, em Angra dos Reis, com quatro personagens: Mickey, Minnie, Stitch e Angel.\n\nO primeiro evento foi em Paraty. Não foi o maior, mas foi ali que nós, Nathan Reis e Paulo Ricardo, entendemos o que é entrar na festa de uma família e fazer parte daquele sonho.\n\nHoje são quase 40 personagens, em aniversários, shoppings, mercados e lojas como McDonald's e Bob's. E a turma chegou a Sorocaba, com a nossa filial no interior de São Paulo.\n\nO propósito é o mesmo do primeiro dia: levar alegria, realizar sonhos e criar memórias.",
  lista:"Mickey\nMinnie\nStitch\nAngel\nPatrulha Canina\nBob Esponja\nGalinha Pintadinha\nBita\nBlue\nBolofofos\nHello Kitty\nSonic\nMario Bros\nBuzz Lightyear\nWoody\nDinossauro com filhote\nHomem-Aranha\nHulk\nHomem de Ferro\nCapitão América\nBranca de Neve\nCinderela\nRapunzel\nAnna\nElsa\nA Bela e a Fera\nFada\nPapai Noel\nCoelho da Páscoa",
  tipos:"Shoppings\nEscolas e creches\nEventos corporativos\nEventos da prefeitura\nCasamentos\nChá revelação\nNatal\nPáscoa",
  faq:[{"p": "Quanto custa?", "r": "Depende dos personagens, da data e da cidade. Mande os detalhes pelo WhatsApp e a gente passa o valor."}, {"p": "Como garanto a minha data?", "r": "Com um sinal de 50% na contratação. O restante é pago no dia do evento, antes da apresentação. Tudo fica por escrito em contrato."}, {"p": "Quais são as formas de pagamento?", "r": "Pix, dinheiro, cartão de débito e cartão de crédito. No crédito dá para parcelar em até 10 vezes, com os juros da máquina."}, {"p": "Quais cidades vocês atendem?", "r": "Pelo atendimento de Angra: Angra dos Reis, Paraty, Mangaratiba, Volta Redonda e Rio de Janeiro. Fora de Angra há taxa de deslocamento, que depende da distância. Pelo atendimento de Sorocaba: Sorocaba e região, com contato próprio."}, {"p": "Em quais dias vocês trabalham?", "r": "Todos os dias da semana, incluindo feriados. Os dias livres estão na agenda aqui em cima."}, {"p": "E se eu desistir?", "r": "O sinal reserva a data só para você e não é devolvido em caso de desistência, respeitados os direitos previstos em lei. As condições completas ficam no contrato."}]
};
function briefing(d){
  if(!d)return d;
  const troca=(o,k,velho,novo)=>{if(o&&o[k]===velho)o[k]=novo};
  troca(d.hero,'sub',"Personagens vivos para festas e eventos em Angra dos Reis e região.","Mais que personagens, momentos que ficam. Em Angra dos Reis, Rio de Janeiro, Sorocaba e região.");
  troca(d.sobre,'texto',"O personagem preferido da criança chega de verdade: abraça, dança, tira foto e deixa a festa inteira sorrindo. Viva essa magia!","Sua festa pode até ter um personagem. Uma experiência inesquecível é outra história: aqui ele interage, encanta, tira foto e faz parte do momento.");
  troca(d.quem,'texto','A Viva Festa Kids é do Nathan Reis e do Paulo Ricardo, de Angra dos Reis.\n\nLevamos personagens vivos para festas infantis, hotéis, restaurantes, lojas e eventos da região. Você combina tudo pelo WhatsApp, direto com um dos dois.',VFK.quem);
  // Mario chegou em 27/12: entra na lista enquanto ninguém publicou pelo painel (o painel sempre grava as perguntas) (depois disso, vale a lista dos donos)
  if(d.turmas&&!d.faq&&!d.turmas.some(x=>/mario/i.test(x.nome))){const i=d.turmas.findIndex(x=>x.nome==='Mickey e Minnie');d.turmas.splice(i<0?d.turmas.length:i+1,0,{img:'img/mario.webp',nome:'Mario Bros',desc:'Pronto para pular de alegria na festa.'})}
  // Bita: mesma regra do Mario; entra depois da Galinha Pintadinha
  if(d.turmas&&!d.faq&&!d.turmas.some(x=>/bita/i.test(x.nome))){const i=d.turmas.findIndex(x=>/galinha/i.test(x.nome));d.turmas.splice(i<0?d.turmas.length:i+1,0,{img:'img/bita.webp',nome:'Bita',desc:'Cartola, bigode e muita música na festa.'})}
  // Bolofofos: mesma regra; entram depois do Bita
  if(d.turmas&&!d.faq&&!d.turmas.some(x=>/bolofofo/i.test(x.nome))){const i=d.turmas.findIndex(x=>/bita/i.test(x.nome));d.turmas.splice(i<0?d.turmas.length:i+1,0,{img:'img/bolofofos.webp',nome:'Bolofofos',desc:'A gatinha e o polvo que as crianças cantam junto.'})}
  // recortes refeitos em 25/12: mesma turma, foto nova
  if(d.turmas)d.turmas.forEach(x=>{x.img=String(x.img||'').replace(/^img\/(azul|casal|esponja|gatinha|galinha|princesa-tranca|princesa-maca)\.webp$/,'img/$12.webp')});
  troca(d.quem,'img','img/quem.webp','img/quem2.webp');
  troca(d.contato,'sub',"Orçamentos pelo WhatsApp, em Angra dos Reis e região.","Orçamentos pelo WhatsApp, todos os dias. Fale direto com quem atende a sua cidade.");
  // Sorocaba (29/12): contato próprio, separado do de Angra; só entra enquanto ninguém publicou pelo painel
  if(d.contato?.pessoas&&!d.faq&&!d.contato.pessoas.some(p=>p.cidade==='Sorocaba'))d.contato.pessoas.push({nome:'Equipe Sorocaba',fone:'15997914264',cidade:'Sorocaba'});
  troca(d,'rodape',"Angra dos Reis e região","Viva a magia. Viva o momento. Viva Festa Kids.");
  const ev={'img/g4.webp':'img/ev-festa-azul.webp','img/g2.webp':'img/ev-hotel-azul.webp','img/g5.webp':'img/ev-loja-azul.webp'};
  if(d.onde)d.onde.forEach(o=>{o.img=String(o.img||'').replace(/^img\/ev-(festa|hotel|loja)(2|-cinza)?\.webp$/,'img/ev-$1-azul.webp')});
  if(d.onde)d.onde.forEach(o=>{if(ev[o.img]){o.img=ev[o.img];o.pos='50% 50%'}});
  if(d.onde)d.onde.forEach(o=>{if(o.titulo==='Lojas e eventos'){o.titulo='Lojas e inaugurações';troca(o,'texto','Inaugurações, promoções e datas especiais.','Movimento na porta em inaugurações e promoções.')}});
  if(d.quem)d.quem.socios??=VFK.socios.map(x=>({...x}));
  if(d.quem)d.quem.socios.forEach(x=>troca(x,'img','img/nathan.webp','img/nathan2.webp'));
  d.lista??=VFK.lista;d.tipos??=VFK.tipos;d.faq??=VFK.faq.map(x=>({...x}));
  return d;
}
