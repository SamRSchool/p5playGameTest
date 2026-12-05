createCanvas("4:3");
//setting the canvas ratio helps see everything better
world.gravity.y = 10;

let bidoof = new Sprite();
bidoof.x = halfWidth - 200;
bidoof.y = halfHeight - 200;
bidoof.image = 'sprites/bidoof.png'
bidoof.width = 45;		//width is bigger than height as sprite is uneven
bidoof.height = 35;		//Some of the sprite pokes out a bit, preference is to
bidoof.debug = true;	//have sprite be a bit smaller than a bit bigger than needed



let ground = new Sprite();
ground.x = halfWidth;
ground.width = 700;
ground.rotation = 0;
ground.physics = STATIC;
//test ground sprite

let wall = new Sprite();
wall.x = halfWidth + 300;
wall.y = halfHeight - 125;
wall.width = 200;
wall.rotation = 90;
wall.physics = STATIC;



function update() {
	background('skyblue');

	textAlign(CENTER);
	textSize(20);
	text('space to jump!, arrows left and right to move',
		halfWidth, halfHeight - 100);

	if (kb.presses("space")) bidoof.vel.y = -5;
	//need to add check to see if on ground
	if (kb.pressing("left")) bidoof.vel.x = -2;
	if (kb.pressing("right")) bidoof.vel.x = +2
	//maybe could change formula to add/subtract from velocity so it's smoother
}
