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
        this.load.image('stone', 'assets/Sprites/kenney_pixel-platformer/Tiles/tile_0004.png')
        this.load.image('bedrock', 'assets/Sprites/kenney_pixel-platformer/Tiles/tile_0018.png')
        this.load.image('ore', 'assets/Sprites/kenney_pixel-platformer/Tiles/tile_0012.png')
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

        this.caveRows = 100;
        this.caveCols = 100;
        this.caveObjs = Array.from({length: this.caveRows}, () => Array(this.caveCols).fill(-1));
        this.newCave()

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
        this.lastView = {startCol: -1, endCol: -1, startRow: -1, endRow: -1};
    }

    update(time) {
        
        let dt = (time - this.last_time)/1000;
        this.last_time = time;

        playerHandler(this, this.player, dt, this.last_time, time);
        RadiusUpdate(this, this.radius, dt);
        updatePointer(this, this.pointer)
        this.input.activePointer.updateWorldPoint(this.cameras.main)


        //camera culling
        this.CullCamera();

        //console.log(this.cameras.main.scrollX)
        //console.log(this.cameras.main.scrollY)


    }

    CullCamera()
    {
        const cam = this.cameras.main;
        const view = cam.worldView;
        const buffer = 2;
        const rows = this.caveObjs.length
        const cols = this.caveObjs[0].lengthß;

        const startCol = Math.max(0, Math.floor(view.x / 16) - buffer);
        const endCol = Math.min(cols - 1, Math.ceil(view.right / 16) + buffer);
        const startRow = Math.max(0, Math.floor(view.y / 16) - buffer);
        const endRow = Math.min(rows - 1, Math.ceil(view.bottom / 16) + buffer);


        //console.log('View:', view.x, view.y, 'Cols:', startCol, endCol, 'Rows:', startRow, endRow);
        //const testTile = this.caveObjs[startRow]?.[startCol];
        //console.log('Test Tile:', testTile ? { x: testTile.x, y: testTile.y, vis: testTile.visible } : 'UNDEFINED');

        console.log('Cam scroll:', cam.scrollX, cam.scrollY, 'WorldView:', view.x, view.y);

        if(startCol == this.lastView.startCol &&
            startRow == this.lastView.startRow &&
            endCol == this.lastView.endCol &&
            endRow == this.lastView.endRow)
        {
            return;
        }

        for(let y = this.lastView.startRow; y <= this.lastView.endRow; y++)
        {
            for(let x = this.lastView.startCol; x <= this.lastView.endCol; x++)
            {
                if(y>=0 && x>=0 && (y < startRow || y > endRow || x < startCol || x > endCol))
                {
                    const obj = this.caveObjs[y][x];
                    if(obj!=-1) {
                        //console.log(obj);
                        obj.setVisible(false).setActive(false);
                        if(obj.body) obj.body.enable = false;
                    }
                }
            }
        }

        for(let y = startRow; y <= endRow; y++)
        {
            for(let x = startCol; x <= endCol; x++)
            {
                const obj = this.caveObjs[y][x];
                if(obj && obj != -1)
                {
                    //console.log("Visible object");
                    obj.setVisible(true).setActive(true);
                    if(obj.body) obj.body.enable = true;
                }
            }
        }

        this.lastView = { startCol, endCol, startRow, endRow};
    }
    
    newCave() {
        this.cave = this.generateLevel({'ore': 3, 'ore': 3, 'ore': 7});
        
        for (let y = 0; y < this.cave.length; y++) {
            for (let x = 0; x < this.cave.length; x++) {

                createBlock(this, x * 16, y * 16, this.cave[y][x], -1, -1, y, x);
                
            }
        }
        
    }
    
    
    generateLevel(oreWeights, width = this.caveCols, depth = this.caveRows) {

        const EXPANDRATE = 0.5 // 0-1 how fast does the cave get wider
        const CHUNKCHANCE = 0.3 // 0-1 chance for chunk to have ores
        const CHUNKCHANCEGROW = 0.2 // 0-1 additive chance to have ores based on depth
        const ORECHANCE = 0.4 // 0-1 chance for each stone in the chunk to be ore
        const ORECHANCEGROW = 0.3 // 0-1 additive chance based on depth again
        const STONE = "stone" // name of the default block
        const BEDROCK = "bedrock" // name of the unbreakable block

        // width should be a reasonably large number, preferably 10 or more

        let oreTypes = [];
        for (let index in oreWeights) {
            oreTypes.push(index)
        }

        let cave = [];

        let halfMark = Math.round(width * 0.5 - 0.5)

        let edgeL = halfMark - 2; // position of the left edge of the cave at the start
        let edgeR = halfMark + 2;

        // generate stone
        for (let layer = 0; layer < depth; layer++) {

            let newLayer = [];

            for (let index = 0; index < width; index++) {

                if (edgeL > index || index == 0 || edgeR < index || index == width - 1 || layer == depth - 1) {
                    newLayer.push(BEDROCK);
                } else {
                    newLayer.push(STONE);
                }


            }

            // Slightly shift the edges with a bias towards going outwards
            edgeL += Math.round(2*Math.random() - 1 - EXPANDRATE)
            edgeR += Math.round(2*Math.random() - 1 + EXPANDRATE)

            cave.push(newLayer);

        }

        // add ores
        let chunkX = 1;
        let chunkY = 1;
        while (depth - 1 > chunkY) {

            let chunkSize;

            if (chunkY > 0.75 * depth) chunkSize = 4;
            else if (chunkY > 0.5 * depth) chunkSize = 3;
            else if (chunkY > 0.25 * depth) chunkSize = 2;
            else chunkSize = 1;

            if (Math.random() < CHUNKCHANCE + (CHUNKCHANCEGROW * chunkY / depth)) {

                // fill out a chance table
                let oreChoice = [];
                for (let index in oreWeights) {
                    for (let amount = 0; amount < oreWeights[index]; amount++) {
                        oreChoice.push(index)
                    }
                }

                // choose an ore
                let ore = oreChoice[Math.floor(Math.random() * oreChoice.length)]

                // for each space in the chunk, 50% chance to place an ore
                for (let x = 0; x < chunkSize; x++) {
                    for (let y = 0; y < chunkSize; y++) {
                        if (Math.random() > ORECHANCE + (ORECHANCEGROW * chunkY / depth) && this.getBlock(cave, chunkY - y, chunkX - x) != BEDROCK) {
                            this.setBlock(cave, chunkY - y, chunkX - x, ore)
                        }
                    }
                }

            }

            chunkX += chunkSize;

            if (chunkX > width + chunkSize) {

                chunkX = 0;
                chunkY += chunkSize;

            }

        }


        return cave;

    }
    getBlock(cave, x, y) {
        if (x >= 0 && y >= 0) return ((y < cave.length && x < cave[0].length) ? cave[y][x] : "");
    }
    setBlock(cave, x, y, newString) {
        if (this.getBlock(cave, x, y)) cave[y][x] = newString;
    }
    
}



