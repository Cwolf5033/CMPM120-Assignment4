export function createPointer(scene, texture)
{
    scene.input.setDefaultCursor('none')
    scene.pointer = scene.add.image(0, 0, texture).setScrollFactor(0).setDepth(1000);
    scene.pointer.alpha = 0.5;
}

export function updatePointer(scene, pointer)
{
    pointer.setPosition(scene.input.activePointer.x, scene.input.activePointer.y)
}