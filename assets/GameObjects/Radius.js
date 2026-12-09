
//It's not clear but this script creates the radius where the player deposits
//their ore, and tracks how much is stored
import { UpdateText } from "./Text.js";
export function createRadius(scene, x, y, sprite)
{
    //Initialize the radius
    scene.radius = scene.add.sprite(x, y, sprite);
    scene.radius.scale = 10
    scene.radius.value = 0;
    scene.radius.rotateSpeed = Math.PI*5;
    
    

}

export function RadiusUpdate(scene, sprite, dt)
{
    //Rotate the sprite
    
    sprite.rotation += sprite.rotateSpeed * (dt/1000);

    //Check if the player is overlapping the sprite area
    const distance = Phaser.Math.Distance.Between(
        sprite.x, sprite.y,
        scene.player.x, scene.player.y
    )
    const radius = 150;

    scene.debugGraphics.lineStyle(2, 0x00ff00, 1);
    //scene.debugGraphics.strokeRect(sprite.x, sprite.y, sprite.x+radius, sprite.y);
    //scene.debugGraphics.lineBetween(sprite.x, sprite.y, sprite.x+radius, sprite.y);
    if(distance <= radius)
    {

        if(scene.player.weight > 0)
        {
            
            scene.tweens.add({
            targets: sprite,
            scale: 10.5,
            duration: 100,
            rotateSpeed: Math.PI*500,
            yoyo: true
            })
            sprite.value += scene.player.value;
            scene.player.weight = 0
            scene.player.value = 0
            console.log(sprite.ores)
            console.log(scene.player.weight)
            UpdateText(scene, scene.player, scene.radius);

        }
        
    }
}