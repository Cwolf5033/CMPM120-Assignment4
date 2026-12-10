import { UpdateText } from "./Text.js";
export function createBlock(scene, x, y, textureKey, blockType, arrayX, arrayY)
{
    //Initialize block
    let newBlock = scene.physics.add.sprite(x, y, textureKey === "stone" ? textureKey + Math.floor(Math.random() * 5): textureKey)
    newBlock.body.setAllowGravity(false);
    newBlock.setImmovable(true)
    newBlock.health = 5 + blockType * 3
    newBlock.blockLevel = blockType
    

    switch(textureKey) //Higher type is higher rarity
    {
        case 'stone':
            newBlock.weight = 1; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 1; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 4;
            break;
        case 'bedrock':
            newBlock.weight = 500; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 0; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 999999999;
            break;
        case 'coal':
            newBlock.weight = 25; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 5; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 8;
            break;
        case 'iron':
            newBlock.weight = 40; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 10; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 12;
            break;
        case 'gold':
            newBlock.weight = 100; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 40; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 8;
            break;
        case 'dust':
            newBlock.weight = 1; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 5; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 6;
            break;
        case 'amethyst':
            newBlock.weight = 20; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 30; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 10;
            break;
        case 'amber':
            newBlock.weight = 300; //Replace 0 with some algorithm to increase further into mine
            newBlock.value = 150; //Replace 0 with some algorithm to increase further into mine
            newBlock.health = 100;
            break;
        default: //Default block 
            newBlock.weight = 1;
            newBlock.value = 1; 
            break;
    }
    
    newBlock.health *= 0.98 + arrayY * 0.02
    
    scene.blocks.add(newBlock)

    if (arrayX !== -1 && arrayY !== -1) {
        newBlock.arrayX = arrayX;
        newBlock.arrayY = arrayY;
        scene.caveObjs[arrayY][arrayX] = newBlock;
    }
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
                scene.break(block.arrayX, block.arrayY)
                UpdateText(scene, player, scene.radius);
            }
        })
        
    }
    else if (block.health < 99999999)
    {
        var shakeTween = scene.tweens.chain({
            targets: block,
            tweens:[
                {
                    x: '+=3',
                    y: '+=1',
                    duration: 10,
                    yoyo: true,
                },
                {
                    x: '-=3',
                    y: '-=1',
                    duration: 10,
                    yoyo: true,
                },
            ]
            
        })
    }
}