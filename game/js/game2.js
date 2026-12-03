class StartScene extends Phaser.Scene {
    constructor() {
        super({ key: 'StartScene' });
    }

    preload() {
        this.load.image('startBackground', 'assets/images/bg.png');
        this.load.image('startButton', 'assets/images/Icon_Play.png');
    }

    create() {
        this.add.image(300, 300, 'startBackground');
        const button = this.add.image(300, 400, 'startButton').setInteractive();
        button.on('pointerdown', () => this.scene.start('GameScene'));
    }
}
var map;
var layer;
var player;
var cursors;
var heartLayer;
var hearts;
var keys;
var text;

let heartScore = 0;

var gameOver = false;

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.heartScore = 0;
        this.gameOver = false;
    }

    preload() {
        this.load.audio('bgm', 'assets/audio/bgm.mp3');
        this.load.image('water', 'assets/tiledMap/Water.png');
        this.load.image('grass', 'assets/tiledMap/Grass.png');
        this.load.image('soil', 'assets/tiledMap/Tilled_Dirt.png');
        this.load.image('house', 'assets/tiledMap/Wooden House.png');
        this.load.image('furniture', 'assets/tiledMap/Basic_Furniture.png');
        this.load.image('road', 'assets/tiledMap/Paths.png');
        this.load.image('plant', 'assets/tiledMap/Basic_Plants.png');
        this.load.image('tree', 'assets/tiledMap/Basic_Grass_Biom_things.png');
        this.load.image('bridge', 'assets/tiledMap/Fences.png');
        this.load.tilemapTiledJSON('map', 'assets/tiledMap/map.tmj');



        this.load.spritesheet('heart', 'assets/sprites/collectHeart.png', { 
            frameWidth: 16, 
            frameHeight: 16 });

        this.load.spritesheet('player', 'assets/sprites/player.png', { 
            frameWidth: 16, 
            frameHeight: 16 });
    }

    create() {
        const map = this.make.tilemap({ key: 'map' });

        const waterTileset = map.addTilesetImage('Water', 'water');
        const grassTileset = map.addTilesetImage('Grass', 'grass');
        const soilTileset = map.addTilesetImage('Tilled_Dirt', 'soil');
        const houseTileset = map.addTilesetImage('Wooden House', 'house');
        const furnitureTileset = map.addTilesetImage('Basic_Furniture', 'furniture');
        const roadTileset = map.addTilesetImage('Paths', 'road');
        const plantTileset = map.addTilesetImage('Basic_Plants', 'plant');
        const treeTileset = map.addTilesetImage('Basic_Grass_Biom_things', 'tree');
        const bridgeTileset = map.addTilesetImage('Fences', 'bridge');

        const waterLayer = map.createLayer('water', waterTileset);
        const grassLayer = map.createLayer('grass', grassTileset);
        const soilLayer = map.createLayer('soil', soilTileset);
        const houseLayer = map.createLayer('house', houseTileset);
        const furnitureLayer = map.createLayer('furniture', furnitureTileset);
        const roadLayer = map.createLayer('road', roadTileset);
        const plantLayer = map.createLayer('plant', plantTileset);
        const treeLayer = map.createLayer('tree', treeTileset);
        const bridgeLayer = map.createLayer('bridge', bridgeTileset);

        treeLayer.setDepth(10);


        heartLayer = map.getObjectLayer('collectable')['heart'];


        grassLayer.setCollisionByProperty({ collide: true });
        houseLayer.setCollisionByProperty({ collide: true });
        bridgeLayer.setCollisionByProperty({ collide: true });
    
        this.physics.world.bounds.width = grassLayer.width;
        this.physics.world.bounds.height =grassLayer.height;
        

        hearts = this.physics.add.staticGroup()
  
    // heartLayer.forEach(object => {
    //     let obj = hearts.create(object.x, object.y, "heart");
        
    //     //obj.setOrigin(0); 
    //     obj.body.width = object.width;
    //     obj.body.height = object.height;
    // });

    //score
    text = this.add.text(470, 14, `Hearts: ${heartScore}x`, {
        fontSize: '20px',
        fill: '#623499'
    });
    text.setScrollFactor(0);



        this.player = this.physics.add.sprite(300, 200, 'player');

        this.player.setCollideWorldBounds(true);

        this.physics.add.collider(player, grassLayer);
        this.physics.add.collider(player, bridgeLayer);
        this.physics.add.collider(player, houseLayer);
    
        this.physics.add.overlap(player, hearts, heartCollector, null, this);

        

        this.cursors = this.input.keyboard.createCursorKeys();
        this.cameras.main.startFollow(this.player);

         this.anims.create({
        key: 'left',
        frames: this.anims.generateFrameNumbers('player', { start: 6, end: 8 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('player', { start: 2, end: 4 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'up',
        frames: this.anims.generateFrameNumbers('player', { start: 13, end: 15 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'down',
        frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'idle',
        frames: [{ key: 'player', frame: 0 }],
        frameRate: 20
    });
    this.anims.create({
        key: 'die',
        frames: [{ key: 'player', frame: 16 }],
        frameRate: 20
    });


    ///////////////////// HUD ///////////////////////////////////

    //********* Score *************/
    //add text 
    //params: x, y, 'text', {options}


    ////////////////////// Keyboard Tracking ////////////////////
    cursors = this.input.keyboard.createCursorKeys();

    keys = this.input.keyboard.addKeys("W,A,S,D");
    /////////////////////// Camera Following /////////////////////
    const camera = this.cameras.main;
    camera.startFollow(player);
    camera.setBounds(0, 0, map.widthInPixels, map.heightInPixels);



    }

    update() {
        this.sound.play('bgm', { volume: 0.1 });
        if (gameOver) {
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
}

const config = {
    type: Phaser.AUTO,
    width: 600,
    height: 600,
    backgroundColor: '#AAD4EA',
    parent: "game",
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
        }
    },
    scene: [StartScene, GameScene]
};

var game = new Phaser.Game(config);