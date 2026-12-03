export function createBlock(scene, x, y, textureKey, blockLevel)
{
    //Initialize block
    var block = scene.physics.add.sprite(x, y, textureKey)
    block.body.setAllowGravity(false);
    block.setImmovable(true)
    block.health = 5 + blockLevel * 3
    block.blockLevel = blockLevel
    scene.blocks.add(block)
}


export function damageBlock(scene, block, damage, player)
{
    //Take damage and either shake or destroy the block
    block.health -= damage;
    if(block.health <= 0)
    {
        scene.tweens.add({
            targets: block,
            scale: 0,
            duration: 50,
            onComplete: () => {
                block.destroy();
                console.log(player.weight)
                player.weight += 1+block.blockLevel*2 //Increase the player's weight on destroy
                console.log(player.weight)
            }
        })
        
    }
    else
    {
        var shakeTween = scene.tweens.chain({
            targets: block,
            tweens:[
                {
                    x: '+=3',
                    y: '+=1',
                    duration: 25,
                    yoyo: true,
                },
                {
                    x: '-=3',
                    y: '-=1',
                    duration: 25,
                    yoyo: true,
                },
            ],
            repeat: 1
            
        })
    }
}