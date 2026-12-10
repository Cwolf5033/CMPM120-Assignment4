import { damageBlock } from "./Block.js";
export function playerSetup(scene,x, y, playerSprite, cursor)
{
    scene.cursor = scene.add.sprite(0,0, cursor);
    scene.cursor.scale = 3;
    scene.cursor.alpha = 0.5;
    scene.player = scene.physics.add.sprite(x, y, playerSprite);
    scene.player.body.setAllowGravity(false);

    //Player stats
    scene.player.playerSpeed = 300;
    scene.player.attackSpeed = 1000;
    scene.player.lastHit = 0;
    scene.player.attackWidth = .2;
    scene.player.attackHeight = 100;
    scene.player.damage = 1;
    scene.player.weight = 0;
    scene.player.value = 0;
   

    scene.physics.add.existing(scene.player);
    scene.physics.add.collider(scene.player, scene.blocks);

    
    
}

export function playerHandler(scene, player, dt, lastTime, time)
{
    //Snap Cursor to player, and rotate to face mouse
    scene.cursor.x = scene.player.x
    scene.cursor.y = scene.player.y

    const pointer = scene.input.activePointer;
    let target = Phaser.Math.Angle.Between(
        scene.cursor.x,
        scene.cursor.y,
        pointer.worldX,
        pointer.worldY
    ) + Math.PI/2;   
    
    scene.cursor.rotation = target;

    

    //These 5 lines composite a movement vector from the set 
    //moveKeys in the scene
    let moveDirection = new Phaser.Math.Vector2();
    
    if(scene.moveKeys.left.isDown) moveDirection.x -= 1; 
    if(scene.moveKeys.right.isDown) moveDirection.x += 1;
    if(scene.moveKeys.up.isDown) moveDirection.y -= 1;
    if(scene.moveKeys.down.isDown) moveDirection.y += 1;

    if(player.playerSpeed - player.weight > 20)
    {
        moveDirection.normalize().scale(Math.max(1000 * Math.tanh((player.playerSpeed - player.weight)/1000), 40));
    }
    else moveDirection.normalize().scale(20);
    player.setVelocity(moveDirection.x, moveDirection.y)


    
    //Draw line to cursor
    Phaser.Geom.Line.SetToAngle(
        scene.aimLine,
        player.x,
        player.y,
        target - Math.PI/2, //Cursor rotation angle from earlier
        player.attackHeight
    );

    
    //Check if the mouse is clicked
    if(scene.input.activePointer.isDown && ((lastTime - player.lastHit >= player.attackSpeed)))
    {
        //.log("Attacking")
        //set last attack time, so the blocks aren't constantly damaged
        player.lastHit = time;
        
        
        //Draw line to cursor for visualization
        scene.debugGraphics.clear();
        scene.debugGraphics.lineStyle(2, 0xff0000, 1);
        scene.debugGraphics.strokeLineShape(scene.aimLine);


        //Gets all block colliders overlapping line
        const blockCols = scene.blocks.getChildren().filter(child => {
            if(!child.active) return false;

            const bounds = child.getBounds();
            return Phaser.Geom.Intersects.LineToRectangle(scene.aimLine, bounds)
        });
        //console.log(blockCols)

        //Damages each found collider
        blockCols.forEach((element, index, array) => {{
            damageBlock(scene, element, player.damage, player)
        }})


        
    }
}