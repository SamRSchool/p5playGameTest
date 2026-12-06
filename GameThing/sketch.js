createCanvas("4:3");
//setting the canvas ratio helps see everything better
world.gravity.y = 10;
movemax = 4; 
//changed speed from a base number to variable so it could be changed mid game

let bidoof = new Sprite();
bidoof.x = halfWidth - 200;
bidoof.y = halfHeight - 200;
bidoof.image = 'sprites/bidoof.png'
bidoof.width = 45;			//width is bigger than height as sprite is uneven
bidoof.height = 35;			//Some of the sprite pokes out a bit, preference is to
bidoof.debug = true;		//have sprite be a bit smaller than a bit bigger than needed
bidoof.rotationLock = true; //stops bidoof from rotating
bidoof.friction = 0.2;
bidoof.bounciness = 0;

let ground = new Sprite();
ground.x = halfWidth;
ground.width = 700;
ground.rotation = 0;
ground.physics = STATIC;
ground.color = 'green';
ground.textSize = 25;
ground.text = 'space to jump, arrows left and right to move';
//test ground sprite, control text moved to ground because camera changes

let chains = new Sprite()


function update() {
	background('skyblue');

	if (kb.presses("space")) bidoof.vel.y = -5;
	//need to add check to see if on ground
	if (kb.pressing("left")) {
		if (bidoof.vel.x > -movemax) bidoof.vel.x -= 0.2; //left movement
		if (bidoof.vel.x > 0) bidoof.vel.x -= 0.25;
	} //adding extra checks for movement at velocity's 0 or below/above both help
	  //with acceleration and also lets you pause by pressing both directions
	if (kb.pressing("right")) {
		if (bidoof.vel.x < movemax) bidoof.vel.x += 0.2; //right movement
		if (bidoof.vel.x < 0) bidoof.vel.x += 0.25;
	}

	//for jump function it could be good to add a delay to the check for if not on ground
	//think they call it kazzoie time, helps with jump timing

	
}

distancemax = 125
//camera follow distance variable, so it can be changed easily
function drawFrame() {
	if ((camera.x - bidoof.x) > distancemax) camera.x = (bidoof.x + distancemax);
	if ((camera.x - bidoof.x) < -distancemax) camera.x = (bidoof.x - distancemax);
	if ((camera.y - bidoof.y) > distancemax) camera.y = (bidoof.y + distancemax);
	if ((camera.y - bidoof.y) < -distancemax) camera.y = (bidoof.y - distancemax);
	//this entire variable controls camera follow distance by checking if it goes too far
	//then makes it equal the max distance if too far
	fill('black');
	noStroke();
	textSize(15);
	let mousX = mouseX;
	let mousY = mouseY;
	text('X' + mousX + ', Y:' + mousY, mousX+20, mousY+20);
}
