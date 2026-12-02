import {playerSetup} from '../../assets/GameObjects/Player.js'
import { playerHandler } from '../../assets/GameObjects/Player.js';
export class Start extends Phaser.Scene {

    constructor() {
        super('Start');
    }

    preload() {
        this.load.image('background', 'assets/bg.png');
        this.load.image('player', 'assets/Sprites/kenney_pixel-platformer/Tiles/Characters/tile_0000.png')
        this.background;

    }

    create() {
        this.background = this.add.sprite(640, 320, 'background');
        this.last_time = 0;
        playerSetup(this, 'player');

        this.moveKeys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

    }

    update(time) {
        let dt = (time - this.last_time)/1000;
        this.last_time = time;

        playerHandler(this, this.player);
        
    }
    
}
