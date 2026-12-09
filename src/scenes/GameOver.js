import { MainMenu } from "./MainMenu.js";
export class GameOver extends Phaser.Scene 
{
    constructor() {
        super('GameOver');
    }
    create()
    {
        this.GameOver = this.add.text(1280/2, 720/2, `Out of time! \n\nFinal profit: $${this.registry.get('Score')}\n\n\n Press Any Key To Restart`, {
            fontSize: '32px',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5);
        this.input.keyboard.on('keydown', (event) => {
            this.scene.start('MainMenu')
        });
        this.input.on('pointerdown', (event) => {
            this.scene.start('MainMenu')
        });

    }
}