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
        this.load.spritesheet('heart', 'assets/sprites/collectHeart.png', { frameWidth: 16, frameHeight: 16 });
        this.load.spritesheet('player', 'assets/sprites/player.png', { frameWidth: 16, frameHeight: 16 });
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

        this.player = this.physics.add.sprite(300, 200, 'player');
        this.player.setCollideWorldBounds(true);
        this.physics.add.collider(this.player, [grassLayer, houseLayer, bridgeLayer]);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.cameras.main.startFollow(this.player);
    }

    update() {
        if (this.gameOver) return;
        
        const speed = 175;
        this.player.body.setVelocity(0);
        
        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-speed);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(speed);
        }
        if (this.cursors.up.isDown) {
            this.player.setVelocityY(-speed);
        } else if (this.cursors.down.isDown) {
            this.player.setVelocityY(speed);
        }
        this.player.body.velocity.normalize().scale(speed);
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