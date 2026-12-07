export function createBlock(scene, x, y, textureKey, blockType, depth, arrayX, arrayY)
{
    //Initialize block
    var block = scene.physics.add.sprite(x, y, textureKey)
    block.body.setAllowGravity(false);
    block.setImmovable(true)
    block.health = 5 + blockType * 3
    block.blockLevel = blockType
    block.deep = depth

    switch(textureKey) //Higher type is higher rarity
    {
        case 'stone':
            block.weight = 1; //Replace 0 with some algorithm to increase further into mine
            block.value = 1; //Replace 0 with some algorithm to increase further into mine
            block.health = 5;
            break;
        case 'bedrock':
            block.weight = 500; //Replace 0 with some algorithm to increase further into mine
            block.value = 0; //Replace 0 with some algorithm to increase further into mine
            block.health = 999;
            break;
        case 'ore':
            block.weight = 5; //Replace 0 with some algorithm to increase further into mine
            block.value = 5; //Replace 0 with some algorithm to increase further into mine
            block.health = 10;
            break;
        case 3:
            block.weight = 0; //Replace 0 with some algorithm to increase further into mine
            block.value = 0; //Replace 0 with some algorithm to increase further into mine
            break;
        case 4:
            block.weight = 0; //Replace 0 with some algorithm to increase further into mine
            block.value = 0; //Replace 0 with some algorithm to increase further into mine
            break;
        default: //Default block 
            block.weight = 1;
            block.value = 1; 
            break;
    }
    
    scene.blocks.add(block)
    scene.caveObjs[arrayX][arrayY] = block;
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
                player.weight += block.weight
                player.value += block.value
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