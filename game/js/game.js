//start scene 




var config = {
    type: Phaser.AUTO,
    width: 600,
    height: 600,
    backgroundColor: '#AAD4EA',
    parent: "game", // ID of the DOM element to add the canvas to
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

//variable declaration block
var map;
var layer;
var player;
var cursors;
var heartLayer;
var eggLayer;
var donutLayer;
var fireLayer;
var drugLayer;

var hearts;
var eggs;
var donuts;
var drug;
var fire;

//text and time
var text;
var eggText;
var donutText;
var timeText;
var totalTime;
var gametext;


//buttons

var pauseButton;
var resumeButton;
var restartButton;


var bgm;

let heartScore = 0;
let eggScore = 0;
let donutScore = 0;

var gameOver = false;


const INITIAL_TIME = 40;
var totalTime = INITIAL_TIME;

function preload() {


    this.load.audio('bgm', 'assets/audio/bgm.mp3');
    this.load.audio('chime', 'assets/audio/chime.mp3');
    this.load.audio('gag', 'assets/audio/gagging.wav');


    this.load.image('water', 'assets/tiledMap/Water.png');
    this.load.image('grass', 'assets/tiledMap/Grass.png');
    this.load.image('soil', 'assets/tiledMap/Tilled_Dirt.png');
    this.load.image('house', 'assets/tiledMap/Wooden House.png');
    this.load.image('furniture', 'assets/tiledMap/Basic_Furniture.png');
    this.load.image('road', 'assets/tiledMap/Paths.png');
    this.load.image('plant', 'assets/tiledMap/Basic_Plants.png');
    this.load.image('tree', 'assets/tiledMap/Basic_Grass_Biom_things.png');
    this.load.image('bridge', 'assets/tiledMap/Fences.png');

    //button
    this.load.image('pauseButton', 'assets/images/pause-button.png');
    this.load.image('resumeButton', 'assets/images/resume.png');
    this.load.image('restartButton', 'assets/images/restart.png');

    //load map json file
    //params: 'key', 'path'
    this.load.tilemapTiledJSON('map', 'assets/tiledMap/map.tmj');

    this.load.spritesheet('heart', 'assets/sprites/heart.png', {
        frameWidth: 16,
        frameHeight: 16
    });
    this.load.spritesheet('donut', 'assets/sprites/donut.png', {
        frameWidth: 16,
        frameHeight: 16
    });
    this.load.spritesheet('egg', 'assets/sprites/egg.png', {
        frameWidth: 16,
        frameHeight: 16
    });

    this.load.spritesheet('fire', 'assets/sprites/fire.png', {
        frameWidth: 16,
        frameHeight: 16
    });
    this.load.spritesheet('drug', 'assets/sprites/drug.png', {
        frameWidth: 16,
        frameHeight: 16
    });
    this.load.spritesheet('player', 'assets/sprites/player.png', {
        frameWidth: 16,
        frameHeight: 16,
    });


}
function create() {

    this.load.audio({
        key: 'bgm',
        url: 'assets/audio/bgm.mp3'
    })
    this.load.audio({
        key: 'chime',
        url: 'assets/audio/chime.mp3'
    })
    this.load.audio({
        key: 'gag',
        url: 'assets/audio/gagging.mp3'
    })


    map = this.make.tilemap({ key: "map" });
    //*********Tilesets *************/
    // Add tilesets to the map in vars
    //Params: 'name you gave the tileset in Tiled', 'key of the tileset image in preload'
    const waterTileset = map.addTilesetImage("Water", "water");
    const grassTileset = map.addTilesetImage("Grass", "grass");
    const soilTileset = map.addTilesetImage("Tilled_Dirt", "soil");
    const houseTileset = map.addTilesetImage("Wooden House", "house");
    const furnitureTileset = map.addTilesetImage("Basic_Furniture", "furniture");
    const roadTileset = map.addTilesetImage("Paths", "road");
    const plantTileset = map.addTilesetImage("Basic_Plants", "plant");
    const treeTileset = map.addTilesetImage("Basic_Grass_Biom_things", "tree");
    const bridgeTileset = map.addTilesetImage("Fences", "bridge");



    const waterLayer = map.createLayer("water", waterTileset, 0, 0);
    const grassLayer = map.createLayer("grass", grassTileset, 0, 0);
    const soilLayer = map.createLayer("soil", soilTileset, 0, 0);
    const houseLayer = map.createLayer("house", houseTileset, 0, 0);
    const furnitureLayer = map.createLayer("furniture", furnitureTileset, 0, 0);
    const roadLayer = map.createLayer("road", roadTileset, 0, 0);
    const plantLayer = map.createLayer("plant", plantTileset, 0, 0);
    const treeLayer = map.createLayer("tree", treeTileset, 0, 0);
    const bridgeLayer = map.createLayer("bridge", bridgeTileset, 0, 0);


    treeLayer.setDepth(10);

    //  player.setDepth(20);

    // heartLayer =map.getObjectLayer('collectable')['object'];

    let objects = map.getObjectLayer('collectable').objects;
    heartLayer = objects.filter(obj => {
        return obj.name === 'heart' ? true : false;
    })
    eggLayer = objects.filter(obj => {
        return obj.name === 'egg' ? true : false;
    })
    donutLayer = objects.filter(obj => {
        return obj.name === 'donut' ? true : false;
    })
    fireLayer = objects.filter(obj => {
        return obj.name === 'fire' ? true : false;
    })
    drugLayer = objects.filter(obj => {
        return obj.name === 'drug' ? true : false;
    })

    // eggLayer =map.getObjectLayer('collectable')['egg'];
    // donutLayer=map.getObjectLayer('collectable')['donut'];

    // waterLayer.setCollisionByProperty({ collide: true });
    grassLayer.setCollisionByProperty({ collide: true });
    houseLayer.setCollisionByProperty({ collide: true });
    bridgeLayer.setCollisionByProperty({ collide: true });

    this.physics.world.bounds.width = grassLayer.width;
    this.physics.world.bounds.height = grassLayer.height;






    hearts = this.physics.add.staticGroup();
    eggs = this.physics.add.staticGroup();
    donuts = this.physics.add.staticGroup();
    drug = this.physics.add.staticGroup();
    fire = this.physics.add.staticGroup();

    heartLayer.forEach(object => {
        let obj = hearts.create(object.x, object.y, "heart");

        obj.body.width = object.width;
        obj.body.height = object.height;

    });

    eggLayer.forEach(object => {
        let obj = eggs.create(object.x, object.y, "egg");

        obj.body.width = object.width;
        obj.body.height = object.height;

    });

    donutLayer.forEach(object => {
        let obj = donuts.create(object.x, object.y, "donut");

        obj.body.width = object.width;
        obj.body.height = object.height;

    });
    fireLayer.forEach(object => {
        let obj = fire.create(object.x, object.y, "fire");

        obj.body.width = object.width;
        obj.body.height = object.height;

    });
    drugLayer.forEach(object => {
        let obj = drug.create(object.x, object.y, "drug");

        obj.body.width = object.width;
        obj.body.height = object.height;

    });


    text = this.add.text(470, 14, `Hearts: ${heartScore}x`, {
        fontSize: '20px',
        fill: '#623499'
    });
    eggText = this.add.text(470, 34, `Eggs: ${eggScore}x`, {
        fontSize: '20px',
        fill: '#623499'
    });

    donutText = this.add.text(470, 54, `Donuts: ${donutScore}x`, {
        fontSize: '20px',
        fill: '#623499'
    });
    timeText = this.add.text(10, 14, `Time: ${totalTime}`, {
        fontSize: '20px',
        fill: '#623499'
    });
    text.setScrollFactor(0);
    eggText.setScrollFactor(0);
    donutText.setScrollFactor(0);
    timeText.setScrollFactor(0);


    ///////////////////////////////Player//////////////////////////////////

    //player code
    player = this.physics.add.sprite(300, 200, 'player');
    player.setCollideWorldBounds(true);


    //*********Player Collisions *************/
    // This will watch the player and worldLayer every frame to check for collisions
    // this.physics.add.collider(player, waterLayer);
    this.physics.add.collider(player, grassLayer);
    this.physics.add.collider(player, bridgeLayer);
    this.physics.add.collider(player, houseLayer);

    this.physics.add.overlap(player, hearts, heartCollector, null, this);
    this.physics.add.overlap(player, eggs, eggCollector, null, this);
    this.physics.add.overlap(player, donuts, donutCollector, null, this);

    this.physics.add.overlap(player, fire, fireCollision, null, this);

    // Check for collisions between player and drug
    this.physics.add.overlap(player, drug, drugCollision, null, this);

    //*********Animations *************/



    if (!this.anims.exists('left')) {
        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('player', { start: 6, end: 8 }),
            frameRate: 10,
            repeat: -1
        });
    }

    if (!this.anims.exists('right')) {
        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('player', { start: 2, end: 4 }),
            frameRate: 10,
            repeat: -1
        });
    }
    if (!this.anims.exists('up')) {
        this.anims.create({
            key: 'up',
            frames: this.anims.generateFrameNumbers('player', { start: 13, end: 15 }),
            frameRate: 10,
            repeat: -1
        });
    }
    if (!this.anims.exists('down')) {
        this.anims.create({
            key: 'down',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });
    }
    if (!this.anims.exists('idle')) {

        this.anims.create({
            key: 'idle',
            frames: [{ key: 'player', frame: 0 }],
            frameRate: 20
        });
    }
    if (!this.anims.exists('die')) {
        this.anims.create({
            key: 'die',
            frames: [{ key: 'player', frame: 16 }],
            frameRate: 20
        });

    }
    if (!this.anims.exists('eggcollect')) {
        this.anims.create({
            key: 'eggcollect',
            frames: this.anims.generateFrameNumbers('egg', { start: 0, end: 2 }),
            frameRate: 20
        });
    }



    ///////////////////// HUD ///////////////////////////////////

    //********* Score *************/
    //add text 
    //params: x, y, 'text', {options}


    ////////////////////// Keyboard Tracking ////////////////////
    cursors = this.input.keyboard.createCursorKeys();

    keys = this.input.keyboard.addKeys("W,A,S,D");
    //timer
    timer = this.time.addEvent({
        delay: 1000, // 1 second
        callback: countdown,
        callbackScope: this,
        loop: true
    });


    /////////////////////// Camera Following /////////////////////
    const camera = this.cameras.main;
    camera.startFollow(player);
    camera.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    bgm = this.sound.add('bgm', {
        loop: true,
        volume: 0.5
    });
    if (!bgm.isPlaying) {
        bgm.play();
    }
   


    //
    restartButton = this.add.image(20, 570, 'restartButton').setInteractive();
    restartButton.setScale(0.05); // 根据需要调整大小
    restartButton.setScrollFactor(0); // 保证按钮不随相机移动

    // 添加事件监听
    restartButton.on('pointerup', () => {
        console.log("Restarting game");
        if (bgm.isPlaying) {
            bgm.stop();
        }
        totalTime = INITIAL_TIME;  // 重置时间到初始值
        if (timer) {
            timer.remove();  // 移除现有计时器
        }
        timer = this.time.addEvent({
            delay: 1000,
            callback: countdown,
            callbackScope: this,
            loop: true
        });
        this.scene.restart();  // 重新开始当前场景
    });
}

function update() {

    if (gameOver) {
        this.cameras.main.stopFollow();
        return;
    }


    ////////////////////// Variable to 'stop the game' ////////////


    ////////////////////// Player Movements ///////////////////////

    //*********default settings *************/
    const speed = 175;

    // Stop any previous movement from the last frame
    player.body.setVelocity(0);

    //********* Direction movement *************/
    // Horizontal movement
    if (cursors.left.isDown || keys.A.isDown) {
        player.setVelocityX(-speed);
    } else if (cursors.right.isDown || keys.D.isDown) {
        player.setVelocityX(speed);
    }

    // Vertical movement
    if (cursors.up.isDown || keys.W.isDown) {
        player.body.setVelocityY(-speed);
    } else if (cursors.down.isDown || keys.S.isDown) {
        player.body.setVelocityY(speed);
    }

    // Normalize and scale the velocity so that player can't move faster along a diagonal
    player.body.velocity.normalize().scale(speed);

    // Update the animation last and give left/right animations precedence over up/down animations
    if (cursors.left.isDown) {
        player.anims.play("left", true);
    } else if (cursors.right.isDown) {
        player.anims.play("right", true);
    } else if (cursors.up.isDown) {
        player.anims.play("up", true);
    } else if (cursors.down.isDown) {
        player.anims.play("down", true);
    } else {
        player.anims.stop();
    }
}


function heartCollector(player, hearts) {
    console.log("collectHeart");
    hearts.destroy();
    this.sound.play('chime', { volume: 0.1 });


    heartScore++; // increment the score
    text.setText(`Hearts: ${heartScore}x`); // set the text to show the current score
    //just play it as default

    //just play it with volume setting


    if (heartScore == 3) {
        gameOver = true;
        this.physics.pause();

        player.setTint(0x0AE1E9);

        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Win!!`, {
            fontSize: '40px',
            fill: '#FFFFFF'
        });
        timer.remove(false);



    }



    //other code goes above this
    return false;
}


function eggCollector(player, eggs) {
    console.log("collectegg");
    this.sound.play('chime', { volume: 0.1 });
    eggs.destroy();


    eggScore++; // increment the score
    eggText.setText(`Eggs: ${eggScore}x`); // set the text to show the current score
    //just play it as default

    //just play it with volume setting


    if (eggScore == 3) {
        gameOver = true;
        this.physics.pause();



        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Win!!`, {
            fontSize: '40px',
            fill: '#FFFFFF'
        });
        timer.remove(false);

    }

    //other code goes above this
    return false;
}


function donutCollector(player, donuts) {
    console.log("collectdonut");
    this.sound.play('chime', { volume: 0.1 });

    donuts.destroy();

    donutScore++; // increment the score
    donutText.setText(`Donuts: ${donutScore}x`); // set the text to show the current score

    // Check if the player has collected 3 donuts
    if (donutScore === 3) {
        // Set the game over state
        gameOver = true;
        this.physics.pause();


        // Set the text after setting the game over state
        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Win!!`, {

            fontSize: '40px',
            fill: '#854A4A'

        });
        timer.remove(false);
    }

    // Return false to ensure that overlap checks do not continue
    return false;
}
function fireCollision(player, fire) {
    console.log("Fire collision detected");
    fire.destroy(); // Remove the fire object
    this.sound.play('gag', { volume: 0.1 });

    // Reduce the total time by 20 seconds
    totalTime -= 20;
    timeText.setText(`Time: ${totalTime}`);

    // Check if time has run out
    if (totalTime <= 0) {
        gameOver = true;
        this.physics.pause();

        player.setTint(0xFF0000);
        player.anims.play('die');

        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Lose!!`, {
            fontSize: '40px',
            fill: '#FFFFFF'
        });

        timer.remove(false);
    }
}

function drugCollision(player, drug) {
    console.log("Drug collision detected");
    drug.destroy(); // Remove the drug object
    this.sound.play('gag', { volume: 0.1 });

    // Reduce the total time by 10 seconds
    totalTime -= 10;
    timeText.setText(`Time: ${totalTime}`);

    // Check if time has run out
    if (totalTime <= 0) {
        gameOver = true;
        this.physics.pause();

        player.setTint(0xFF0000);
        player.anims.play('die');

        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Lose!!`, {
            fontSize: '40px',
            fill: '#FFFFFF'
        });

        timer.remove(false);
    }
}

function countdown() {
    totalTime--;
    timeText.setText(`Time: ${totalTime}`);
    if (heartScore === 3 || eggScore === 3 || donutScore === 3) {
        // Set the game over state
        gameOver = true;
        this.physics.pause();

        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Win!!`, {
            fontSize: '40px',
            fill: '#A37070'
        });
        timer.remove(false);
    }

    if (heartScore + eggScore + donutScore >= 5) {
        // Set the game over state
        gameOver = true;
        this.physics.pause();

        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Win!!`, {
            fontSize: '40px',
            fill: '#9B6363'
        });
        timer.remove(false);
    }


    else if (totalTime <= 0) {
        gameOver = true;
        this.physics.pause();

        player.setTint(0xFF0000);
        player.anims.play('die');

        gametext = this.add.text(this.cameras.main.worldView.x + this.cameras.main.width / 2, this.cameras.main.worldView.y + this.cameras.main.height / 2, `You Lose!!`, {
            fontSize: '40px',
            fill: '#FFFFFF'
        });

        timer.remove(false);
    }
}
