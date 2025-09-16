export class SceneTutorial extends Phaser.Scene {
    constructor() {
        super('SceneTutorial');
    }

    preload() {
        this.load.image('background', 'aset/background.jpg');
        this.load.audio('soundMenu', 'aset/sound1.mp3');
        this.load.audio('true', 'aset/true.mp3');
        this.load.image('logo', 'aset/judul.png');
        this.load.image('play', 'aset/play.png');
        this.load.image('tutorial', 'aset/tutorial.png');
        this.load.image('crediticon', 'aset/crediticon.png'); // Tambahkan baris ini
    }

    create() {
        this.add.image(680, 300, 'background').setDisplaySize(1360, 600);

        this.sound.stopAll();
        this.sound.play('soundMenu', { loop: true, volume: 0.5 });

        this.add.image(680, 150, 'logo').setOrigin(0.5).setDisplaySize(420, 500);

        // Tombol Play Game (gambar)
        const playButton = this.add.image(680, 300, 'play').setOrigin(0.5).setInteractive();
        playButton.setScale(0.35);

        playButton.on('pointerdown', () => {
            this.sound.play('true');
            this.scene.start('SceneGame');
        });

        playButton.on('pointerover', () => {
            this.tweens.add({
                targets: playButton,
                scale: .4,
                duration: 150,
                ease: 'Power1'
            });
        });
        playButton.on('pointerout', () => {
            this.tweens.add({
                targets: playButton,
                scale: .35,
                duration: 150,
                ease: 'Power1'
            });
        });

        // Tombol Tutorial (gambar)
        const tutorialButton = this.add.image(680, 400, 'tutorial').setOrigin(0.5).setInteractive();
        tutorialButton.setScale(0.3);

        tutorialButton.on('pointerdown', () => {
            this.sound.play('true');
            this.scene.start('SceneIntro');
        });

        tutorialButton.on('pointerover', () => {
            this.tweens.add({
                targets: tutorialButton,
                scale: .33,
                duration: 150,
                ease: 'Power1'
            });
        });
        tutorialButton.on('pointerout', () => {
            this.tweens.add({
                targets: tutorialButton,
                scale: .3,
                duration: 150,
                ease: 'Power1'
            });
        });

        // Tombol Credit (gambar)
        const creditButton = this.add.image(680, 500, 'crediticon').setOrigin(0.5).setInteractive();
        creditButton.setScale(0.3);

        creditButton.on('pointerdown', () => {
            this.sound.play('true');
            this.scene.start('SceneCredit');
        });

        creditButton.on('pointerover', () => {
            this.tweens.add({
                targets: creditButton,
                scale: .33,
                duration: 150,
                ease: 'Power1'
            });
        });
        creditButton.on('pointerout', () => {
            this.tweens.add({
                targets: creditButton,
                scale: .3,
                duration: 150,
                ease: 'Power1'
            });
        });
    }
}
