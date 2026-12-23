// Turma completa (dez/2026). Enquanto o painel ainda guardar a lista antiga, sem nenhuma edição,
// o site e o painel usam esta. Assim que alguém publicar pelo painel, vale o que estiver lá.
function turmasNovas(d){
  const antiga='Dupla azul e rosa|Esponja divertida|Casal clássico|Gatinha do laço|Princesa da trança|Princesa da maçã|Galinha azul';
  if(d&&d.turmas&&d.turmas.map(t=>t.nome).join('|')===antiga)d.turmas=[
    ['azul','Stitch e Angel','Fofura em dobro para abraçar e dançar.'],
    ['esponja','Bob Esponja','Gargalhada garantida do começo ao fim.'],
    ['casal','Mickey e Minnie','Os favoritos de todas as idades.'],
    ['gatinha','Hello Kitty','Delicada, fofa e pronta para a foto.'],
    ['princesa-tranca','Rapunzel','Um encontro de conto de fadas.'],
    ['princesa-maca','Branca de Neve','O encanto do clássico, ao vivo na festa.'],
    ['galinha','Galinha Pintadinha','A alegria dos pequenininhos.'],
    ['herois2','Hulk e Homem-Aranha','Força e aventura na mesma festa.'],
    ['armadura2','Homem de Ferro','Uma entrada que ninguém esquece.'],
    ['toy2','Buzz e Woody','Amizade e aventura para todas as idades.']
  ].map(([i,nome,desc])=>({img:'img/'+i+'.webp',nome,desc}));
  return d;
}
