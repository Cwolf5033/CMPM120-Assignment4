import {playerSetup} from '../../assets/GameObjects/Player.js'
import { playerHandler } from '../../assets/GameObjects/Player.js';
import { createBlock  } from '../../assets/GameObjects/Block.js'
import { createRadius } from '../../assets/GameObjects/Radius.js';
import { RadiusUpdate } from '../../assets/GameObjects/Radius.js';
import { StartCamera } from '../../assets/GameObjects/Camera.js';
import { createPointer } from '../../assets/GameObjects/Pointer.js';
import { updatePointer } from '../../assets/GameObjects/Pointer.js';

export class Start extends Phaser.Scene {

    constructor() {
        super('Start');
    }

    preload() {
        this.load.image('background', 'assets/bg.png');
        this.load.image('player', 'assets/Sprites/kenney_pixel-platformer/Tiles/Characters/tile_0000.png')
        this.load.image('cursor', 'assets/Sprites/cursor.png')
        this.load.image('block', 'assets/Sprites/kenney_pixel-platformer/Tiles/tile_0002.png')
        this.load.image('radius', 'assets/Sprites/circle.png')
        this.load.image('pointer', 'assets/Sprites/pointer.png')
        this.background;

    }

    create() {
        this.background = this.add.sprite(640, 320, 'background');
        this.last_time = 0;

        //Block collider group
        this.blocks = this.add.group();


        createRadius(this, 1100, 150, 'radius')
        createBlock(this, 600, 350, 'block', -1,)

        playerSetup(this,600, 0, 'player', 'cursor');
        createPointer(this, 'pointer');

        


        //Player input keys
        this.moveKeys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        
        this.debugGraphics = this.add.graphics(); //Creates graphics for debugging
        this.aimLine = new Phaser.Geom.Line(); //Line used by player to attack towards cursor
        
        StartCamera(this, this.player)
    }

    update(time) {
        
        let dt = (time - this.last_time)/1000;
        this.last_time = time;

        playerHandler(this, this.player, dt, this.last_time, time);
        RadiusUpdate(this, this.radius, dt);
        updatePointer(this, this.pointer)
        this.input.activePointer.updateWorldPoint(this.cameras.main)
        
        
    }
    
}
