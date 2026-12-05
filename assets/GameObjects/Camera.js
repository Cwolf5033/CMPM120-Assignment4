export function StartCamera(scene, toFollow)
{
    scene.cameras.main.startFollow(toFollow, false, 0.1, 0.1)
}