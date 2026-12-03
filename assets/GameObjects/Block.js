export function createBlock(scene, x, y, textureKey, blockLevel)
{
    var block = scene.physics.add.sprite(x, y, textureKey)
    block.body.setAllowGravity(false);
    block.setImmovable(true)
    block.health = 5 + blockLevel * 3
    scene.blocks.add(block)
}

export function handleBlock()
{

}

export function damageBlock(scene, block, damage, player)
{
    block.health -= damage;
    if(block.health <= 0)
    {
        scene.tweens.add({
            targets: block,
            scale: 0,
            duration: 50,
            onComplete: () => {
                block.destroy();
                player.weight += blockLevel*2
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