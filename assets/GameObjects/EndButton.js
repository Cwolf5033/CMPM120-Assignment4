export function CreateButton(scene, radius, sprite)
{
    button = scene.physics.add(radius.x, radius.y, sprite);
    button.body.setAllowGravity(false);
    button.type = "end";
    scene.buttons.add(button);
}