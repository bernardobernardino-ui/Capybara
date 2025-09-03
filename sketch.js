var jogador;//cria o jogado mais no inicio ele nao aparecera ai precisa colocar o function draw



function setup() {//setup e aonde cria as coisas
    createCanvas(1000,500)//faz o quadrado do jogo e a gente pode escolher o tamanho
    jogador = createSprite(200,500,50,50);//faz um sprite do tamanho que a gente quizer
    edges = createEdgeSprites();




}

function draw() {// e a funcao desenhar
    background("black") //deixa a cor preta
    drawSprites()//faz os sprites aparecerem}


    jogador.bounceOff(edges)
    if(keyDown("a")){
        jogador.position.x -= 20;



    } 
    if(keyDown("d")){
        jogador.position.x += 20;

    } 

}



