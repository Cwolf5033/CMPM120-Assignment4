import { UpdateText } from "./Text.js";
export function createBlock(scene, x, y, textureKey, blockType, depth, arrayX, arrayY)
{
    //Initialize block
    let newBlock = scene.physics.add.sprite(x, y, textureKey)
    newBlock.body.setAllowGravity(false);
    newBlock.setImmovable(true)
    newBlock.health = 5 + blockType * 3
    newBlock.blockLevel = blockType
    newBlock.deep = depth

    switch(textureKey) //Higher type is higher rarity
    {
        case 'stone':
            newBlock.weight = 1; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 1; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 5;
            break;
        case 'bedrock':
            newBlock.weight = 500; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 0; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 999;
            break;
        case 'ore':
            newBlock.weight = 5; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 5; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 10;
            break;
        case 3:
            newBlock.weight = 0; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 0; //Replace 0 with some algorithm to increase further into mine
            break;
        case 4:
            newBlock.weight = 0; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 0; //Replace 0 with some algorithm to increase further into mine
            break;
        default: //Default block 
            newBlock.weight = 1;
            newBlock.value = 1; 
            break;
    }
    
    scene.blocks.add(newBlock)
    scene.caveObjs[arrayY][arrayX] = newBlock;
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
                scene.break(block.x / 16, block.y / 16) // stupid hardcoding, please fix
                UpdateText(scene, player, scene.radius);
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