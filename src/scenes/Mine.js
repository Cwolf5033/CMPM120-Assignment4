import {playerSetup} from '../../assets/GameObjects/Player.js'
import { playerHandler } from '../../assets/GameObjects/Player.js';
import { createBlock  } from '../../assets/GameObjects/Block.js'
import { createRadius } from '../../assets/GameObjects/Radius.js';
import { RadiusUpdate } from '../../assets/GameObjects/Radius.js';
import { StartCamera } from '../../assets/GameObjects/Camera.js';
import { createPointer } from '../../assets/GameObjects/Pointer.js';
import { updatePointer } from '../../assets/GameObjects/Pointer.js';
import { UpdateText } from '../../assets/GameObjects/Text.js';
import { CreateUIText } from '../../assets/GameObjects/Text.js';
import { GameOver } from './GameOver.js';

export class Mine extends Phaser.Scene {

    constructor() {
        super('Mine');
    }

    preload() {
        //this.load.image('background', 'assets/bg.png');
        this.load.image('player', 'assets/Sprites/kenney_pixel-platformer/Tiles/Characters/tile_0000.png')
        this.load.image('cursor', 'assets/Sprites/cursor.png')
        this.load.image('stone0', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile306.png');
        this.load.image('stone1', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile307.png');
        this.load.image('stone2', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile308.png');
        this.load.image('stone3', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile309.png');
        this.load.image('stone4', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile310.png');
        this.load.image('bedrock', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile341.png')
        this.load.image('coal', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile300.png');
        this.load.image('iron', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile301.png');
        this.load.image('amber', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile329.png');
        this.load.image('dust', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile330.png');
        this.load.image('amethyst', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile358.png');
        this.load.image('gold', 'assets/Sprites/roguelikeDungeon_transparent-ezgif-split/tile359.png');
        this.load.image('radius', 'assets/Sprites/circle.png')
        this.load.image('pointer', 'assets/Sprites/pointer.png')
        this.background;

    }

    create() {
        this.cameras.main.fadeIn(1000, 0, 0, 0)
        

        //this.background = this.add.sprite(640, 320, 'background');
        this.last_time = 0;
        this.quota = 50;

        

        //Block collider group
        this.blocks = this.add.group();


        createRadius(this, 1100, -200, 'radius')

        this.caveRows = 100;
        this.caveCols = 100;
        this.caveObjs = Array.from({length: this.caveRows}, () => Array(this.caveCols).fill(-1));
        this.newCave()

        playerSetup(this,800, -200, 'player', 'cursor');
        createPointer(this, 'pointer');
        CreateUIText(this);

        

        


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

        this.timeLeft = 120;
        this.countdown = this.time.addEvent({
            delay: 1000,
            callback: this.timerTick,
            args: [this],
            callbackScope: this,
            loop: true
        })
        
        // Putting upgrade buttons in the same class because I'm lazy welp
        this.buttons = [
            {
                'type': 'upgrade attack speed',
                'cost': 30,
                'cost scaling': 2,
                'amount': 0.9,
                'limit': 12
            },
            {
                'type': 'upgrade damage',
                'cost': 50,
                'cost scaling': 1.5,
                'amount': 1.5,
                'limit': 999
            },
            {
                'type': 'upgrade speed',
                'cost': 15,
                'cost scaling': 1.5,
                'amount': 1.15,
                'limit': 30
            }
        ]
        
        let posX = 400;
        let posY = -250;
        for (let i of this.buttons) {
            i['button'] = this.add.text(posX, posY, i['type'] + ": " + i['cost']).setInteractive().on('pointerdown', () => this.buyUpgrade(i));
            posY += 50;
        }
    }
    buyUpgrade(upgrade) {
        
        if (this.radius.value < upgrade['cost']) return;
        
        this.radius.value -= upgrade['cost'];
        
        switch (upgrade['type']) {
            case 'upgrade attack speed':
                this.player.attackSpeed *= upgrade['amount'];
                break;
            case 'upgrade damage':
                this.player.damage *= upgrade['amount'];
                break;
            case 'upgrade speed':
                this.player.playerSpeed = Math.round(this.player.playerSpeed * upgrade['amount']);
                break;
        }
        upgrade['cost'] = Math.round(upgrade['cost'] * upgrade['cost scaling']);
        upgrade['limit'] -= 1;
        if (upgrade['limit'] <= 0) {
            upgrade['button'].destroy();
        } else {
            upgrade['button'].text = upgrade['type'] + ": " + upgrade['cost']
        }
        
    }

    update(time) {
        
        let dt = (time - this.last_time)/1000;
        this.last_time = time;

        playerHandler(this, this.player, dt, this.last_time, time);
        RadiusUpdate(this, this.radius, dt);
        updatePointer(this, this.pointer)
        this.input.activePointer.updateWorldPoint(this.cameras.main)
        this.checkQuota(this)

        //console.log(this.cameras.main.scrollX)
        //console.log(this.cameras.main.scrollY)


    }
    checkQuota(scene)
    {
        if(scene.radius.value >= scene.quota)
        {
            scene.timeLeft = 120;
            scene.quota = Math.round((scene.quota + 50)*1.05);
        }
    }
    
    
    newCave() {
        this.cave = this.generateLevel({'coal': 15, 'iron': 10, 'gold': 5, 'dust': 5, 'amethyst': 3, 'amber': 1}, this.caveCols, this.caveRows);
        
        for (let x = 0; x < this.cave.length; x++) {

            createBlock(this, x * 16, 0, this.cave[0][x], -1, x, 0);
            
        }
        
        for (let i = 1; i < 25; i++) {
            createBlock(this, 0, i * -16, 'bedrock', -1, -1, -1);
            createBlock(this, 16 * this.caveRows - 16, i * -16, 'bedrock', -1, -1, -1);
        }
        
        for (let i = 0; i < this.caveCols; i++) {
            createBlock(this, i * 16, -25 * 16, 'bedrock', -1, -1, -1);
        }
        
    }
    
    break(x, y) {
        
        this.cave[y] ??= [];
        this.cave[y][x] = "";
        this.caveObjs[y][x] = -1;
        this.revealAround(x, y)
        
    }
    
    revealAround(x, y, alreadyChecked = []) {
        
        for (let i = 0; i < alreadyChecked.length; i++) {
            if (alreadyChecked[i][0] === x && alreadyChecked[i][1] === y) {
                return;
            }
        }
        alreadyChecked.push([x, y]);
        
        if (y < 0) return;
        
        if (this.cave[y][x]) {
            console.log(x)
            console.log(this.caveObjs[y])
            if (this.caveObjs[y][x] === -1) {
                createBlock(this, x * 16, y * 16, this.cave[y][x], -1, x, y);
            }
            
        } else {
            this.revealAround(x - 1, y, alreadyChecked);
            this.revealAround(x + 1, y, alreadyChecked);
            this.revealAround(x, y - 1, alreadyChecked);
            this.revealAround(x, y + 1, alreadyChecked);

            this.revealAround(x - 1, y - 1, alreadyChecked);
            this.revealAround(x + 1, y + 1, alreadyChecked);
            this.revealAround(x + 1, y - 1, alreadyChecked);
            this.revealAround(x - 1, y + 1, alreadyChecked);
        }
    }

    timerTick(scene)
    {
        scene.timeLeft -= 1;
        if(scene.timeLeft <= 0) {
            this.registry.set('Score', this.radius.value)
            this.scene.start('GameOver')
        }
        UpdateText(scene, scene.player, scene.radius);
    }
    
    
    generateLevel(oreWeights, width = 50, depth = 50) {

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
        
        // add bedrock blobs
        
        for (let y = 0; y < depth; y++) {
            for (let x = 0; x < width; x++) {
                if (cave[y][x] === STONE && Math.random() < 0.003) {
                    this.expandBlob(cave, x, y, BEDROCK)
                }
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
    expandBlob(cave, x, y, bedrock, alreadyChecked = []) {
        for (let i = 0; i < alreadyChecked.length; i++) {
            if (alreadyChecked[i][0] === x && alreadyChecked[i][1] === y) {
                return;
            }
        }
        alreadyChecked.push([x, y]);
        this.setBlock(cave, x, y, bedrock);
        
        if (Math.random() < 0.65) return;
        
        this.expandBlob(cave, x + 1, y, bedrock, alreadyChecked);
        this.expandBlob(cave, x - 1, y, bedrock, alreadyChecked);
        this.expandBlob(cave, x, y + 1, bedrock, alreadyChecked);
        this.expandBlob(cave, x, y - 1, bedrock, alreadyChecked);
    }
    
}



