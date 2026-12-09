import { Mine } from './Mine.js'
export class MainMenu extends Phaser.Scene
{
    constructor() {
        super('MainMenu');
    }
    create() {
        this.cameras.main.setBackgroundColor('#78411d')
        const { width, height } = this.scale;

        this.add.text(width / 2, height * 0.25, 'Mine Corp.', {
            fontSize: '48px',
            color: '#ffffff',
        }).setOrigin(0.5);
        this.add.text(width / 2, height * 0.35, 'Made By Aidan Zettler-Bray and Rylan Booth', {
            fontSize: '16px',
            color: '#ffffff',
        }).setOrigin(0.5).setAlpha(0.75);

        const playButton = this.add.text(width / 2, height * 0.55, 'Play', {
            fontSize: '32px',
            backgroundColor: '#2d6a4f',
            padding: { x: 24, y: 12 },
            color: '#ffffff',}).setOrigin(0.5).setInteractive({ useHandCursor: true });

        playButton.on('pointerover', () => playButton.setStyle({ backgroundColor: '#40916c' }));
        playButton.on('pointerout', () => playButton.setStyle({ backgroundColor: '#2d6a4f' }));
        playButton.on('pointerdown', () => {
            this.cameras.main.fadeOut(1000, 0,0,0);
        this.scene.start('Mine');
        });
    }
    update()
    {

    }
}