export function CreateUIText(scene, player)
{
    scene.scoreText = scene.add.text(16, 16, "Total Value: 0", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.scoreText.setScrollFactor(0);

    scene.heldText = scene.add.text(16, 32, "Held Value: 0", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.heldText.setScrollFactor(0);

    scene.timeText = scene.add.text(16, 48, "Time: 0", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.timeText.setScrollFactor(0);

    scene.weightText = scene.add.text(16, 64, "Weight: 0/0", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.weightText.setScrollFactor(0);
}

export function UpdateText(scene, player, radius)
{
    scene.scoreText.setText(`Total Value: ${radius.value}`)
    scene.heldText.setText(`Held Value: ${player.value}`)
    scene.timeText.setText(`Time: ${scene.timeLeft}`)
    scene.weightText.setText(`Weight: ${player.weight}`)
}