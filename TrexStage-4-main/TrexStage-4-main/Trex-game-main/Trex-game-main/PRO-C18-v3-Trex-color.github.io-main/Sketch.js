var car;
var road;
var road2;
var bg;
function preload(){
    SUNimg=loadImage("car.jpeg");
    roadimg=loadImage("road - Copy.jpeg");
    road2img=loadImage("road - Copy.jpeg");
    blockimg=loadImage("block.jpeg");
    bgimg=loadImage("cargbg.webp");
}
function setup(){
    createCanvas(windowWidth,windowHeight);
    car=createSprite(780,605,20,20);
    road=createSprite(790,450,100,height+1000);
    road2=createSprite(790,450,100,height+1000);
    bg=createSprite(800,500,1200,1200);
    wallInv=createSprite(340,25,5,height+1000);
    wall2Inv=createSprite(1235,25,5,height+1000);
    car.addImage("img", SUNimg);
    road.addImage("img", roadimg);
    road2.addImage("img", road2img);
    bg.addImage("img", bgimg);
    car.scale=1.1;
    road.scale=5.2;
    road2.scale=5.2;
    bg.scale=3.5;
}
function draw(){
    background("gray");
    road2.depth=road.depth;
    road.velocityY=7;
    if (road.y>700){
    road.y=road.width/2;
    }
    road.depth=car.depth;
    car.depth=road.depth+1;
    if (keyDown("left")){
    car.x=car.x-150;
    }
    if (keyDown("right")){
    car.x=car.x+120;
    }
    spawnBlocks();
    car.collide(wallInv);
    car.collide(wall2Inv);
    drawSprites();
}
function spawnBlocks(){
    if (frameCount%130==0){
        var block;
        block=createSprite(780,105,20,20);
        block.addImage("img", blockimg);
        velocityY=7;
    }
}