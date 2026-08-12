 const noticia = {
    titulo: "Minecraft Anuncia Sua Maior Atualização e Revoluciona o Mundo dos Games",
    subtitulo: "A Mojang surpreende a comunidade global ao revelar novos biomas e mecânicas",
    autor: "Marcos Vinicius Santana Watter",
    data: "12/08/2026",
    colegio: "Colégio Estadual Frederico G.G",
    conteudo: `O universo dos jogos eletrônicos foi completamente movimentado com o recente anúncio da Mojang Studios sobre a chegada da maior atualização da história de Minecraft. Com lançamento programado para os próximos meses, o pacote trará inovações drásticas que prometem renovar a experiência de exploração e sobrevivência para milhões de jogadores ao redor do globo. Entre as novidades mais aguardadas estão a implementação de biomas inéditos, criaturas com inteligência artificial avançada e um sistema totalmente reformulado de física para os fluidos. 
    
    Os desenvolvedores destacam que a comunidade participou ativamente da escolha dos novos conteúdos por meio de votações oficiais. Além disso, a otimização gráfica trará suporte nativo para tecnologias de ponta, tornando as construções dos jogadores ainda mais realistas e impressionantes sem perder a essência clássica baseada em blocos. Fãs do mundo inteiro já se preparam para redescobrir cada canto desse universo pixelado, testando novas estratégias de sobrevivência e compartilhando criações arquitetônicas grandiosas nas redes sociais.`
};

document.getElementById('titulo').innerText = noticia.titulo;
document.getElementById('subtitulo').innerText = noticia.subtitulo;
document.getElementById('autor').innerText = noticia.autor;
document.getElementById('data').innerText = noticia.data;
document.getElementById('colegio').innerText = noticia.colegio;
document.getElementById('conteudo').innerText = noticia.conteudo;