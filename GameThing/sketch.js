createCanvas("4:3");
//setting the canvas ratio helps see everything better
world.gravity.y = 8;
movemax = 4; 
ctime = 3; //time threshold for jump
//changed speed from a base number to variable so it could be changed mid game

pform = new Group(); //platform group for jump check

let bidoof = new Sprite();
bidoof.x = -150;
bidoof.y = 50;
bidoof.image = 'sprites/bidoof.png'
bidoof.width = 45;			//width is bigger than height as sprite is uneven
bidoof.height = 35;			//Some of the sprite pokes out a bit, preference is to
// bidoof.debug = true;		//have sprite be a bit smaller than a bit bigger than needed
bidoof.rotationLock = true; //stops bidoof from rotating
bidoof.friction = 0.2;
bidoof.bounciness = 0;


sensor = new Sprite(bidoof.x, bidoof.y + bidoof.height / 2 - 1, bidoof.width - 8, 6);
sensor.debug = true;	//sensor width is shorter than bidoof to stop overlap on walls
sensor.visible = false;
sensor.overlap(allSprites);
new GlueJoint(bidoof, sensor);
//Adds a ground sensor to check if on ground and connects it to bidoof

let ground = new pform.Sprite(50, 100, 700, 50, STATIC);
ground.rotation = 0;
ground.color = 'green';
ground.textSize = 25;
ground.text = 'space to jump, arrows left and right to move';
//test ground sprite, control text moved to ground because camera changes


let plat1 = new pform.Sprite(360, -24, 80, 200, STATIC);
plat1.color = 'green';
let plat2 = new pform.Sprite(150, -5, 200, 20, STATIC);
plat2.color = 'blue';
let plat3 = new pform.Sprite(800, 10, 550, 20, STATIC);
plat3.color = 'orange';


function update() {
	background('skyblue');

	let groundcheck = pform.some(surface => surface.colliding(sensor)); //check if on ground

	if (groundcheck) {ctime = 3;} else if (ctime > 0) ctime--; 
	//checks if on ground and sets ctime to 3, if not lowers ctime until it hits 0

	if (kb.pressing("space") && ctime > 0) {
		bidoof.vel.y = -6;
		ctime = 0;
	}//if space pressed and ctime > 0, sets upwards velocity to bidoof and set's ctime to 0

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

let distmax = 75
//camera follow distance variable, so it can be changed easily
function drawFrame() {
	if ((camera.x - bidoof.x) > distmax) camera.x = (bidoof.x + distmax);
	if ((camera.x - bidoof.x) < -distmax) camera.x = (bidoof.x - distmax);
	if ((camera.y - bidoof.y) > distmax) camera.y = (bidoof.y + distmax);
	if ((camera.y - bidoof.y) < -distmax) camera.y = (bidoof.y - distmax);
	//this entire variable controls camera follow distance by checking if it goes too far
	//then makes it equal the max distance if too far


	//mouse x y tracker function
	fill('black');
	noStroke();
	textSize(15);
	let mousX = mouseX;
	let mousY = mouseY;
	text('X' + mousX + ', Y:' + mousY, mousX+10, mousY+20);
	//mouse x y tracker function
}

//I do wanna mess around with this more but i have 2 other class's finals to worry about that
//Come up soon so I will just ask to at least look at the work I did to smooth out the gameplay