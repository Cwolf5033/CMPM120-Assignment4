export function playerSetup(scene, playerSprite)
{
    
    scene.player = scene.physics.add.sprite(0, 0, playerSprite)
    scene.player.body.setAllowGravity(false);
    scene.player.playerSpeed = 50
    
}

export function playerHandler(scene, player)
{
    //These 5 lines composite a movement vector from the set 
    //moveKeys in the scene
    let moveDirection = new Phaser.Math.Vector2();
    
    if(scene.moveKeys.left.isDown) moveDirection.x -= 1; 
    if(scene.moveKeys.right.isDown) moveDirection.x += 1;
    if(scene.moveKeys.up.isDown) moveDirection.y -= 1;
    if(scene.moveKeys.down.isDown) moveDirection.y += 1;

    moveDirection.normalize().scale(player.playerSpeed);
    player.setVelocity(moveDirection.x, moveDirection.y)
}