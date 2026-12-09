export function CreateUIText(scene, player)
{
    scene.scoreText = scene.add.text(16, 17, "Quota: 0/10", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.scoreText.setScrollFactor(0);

    scene.heldText = scene.add.text(16, 38, "Held Value: 0", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.heldText.setScrollFactor(0);

    scene.timeText = scene.add.text(16, 59, "Time: 120", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.timeText.setScrollFactor(0);

    scene.weightText = scene.add.text(16, 80, "Weight: 0/300", {
        fontSize: '24px',
        color: '#ffffff'
    });

    scene.weightText.setScrollFactor(0);
}

export function UpdateText(scene, player, radius)
{
    scene.scoreText.setText(`Quota: ${radius.value}/${scene.quota}`)
    scene.heldText.setText(`Held Value: ${player.value}`)
    scene.timeText.setText(`Time: ${scene.timeLeft}`)
    scene.weightText.setText(`Weight: ${player.weight}/${player.playerSpeed}`)
}