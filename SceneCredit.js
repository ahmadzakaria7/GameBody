export class SceneCredit extends Phaser.Scene {
    constructor() {
        super('SceneCredit');
    }

    preload() {
        this.load.image('bg2', 'aset/bg2.jpg');
        this.load.image('logo', 'aset/judul.png');
        this.load.image('credit', 'aset/credit.png');
        this.load.audio('true', 'aset/true.mp3');
    }

    create() {
        this.add.image(680, 300, 'bg2').setDisplaySize(1360, 600);
        this.add.image(680, 120, 'logo').setOrigin(0.5).setDisplaySize(220, 250);

        // Gambar credit di tengah
        this.add.image(680, 360, 'credit').setOrigin(0.5).setDisplaySize(700, 790);

        // Tombol kembali ke menu utama
        const backButton = this.add.text(680, 550, '⬅ Kembali', {
            fontSize: '32px',
            backgroundColor: '#00ff7f',
            padding: { x: 30, y: 15 },
            fill: '#000',
        }).setOrigin(0.5).setInteractive();

        backButton.on('pointerover', () => {
            backButton.setStyle({ fill: '#fff' });
            this.tweens.add({
                targets: backButton,
                scale: 1.1,
                duration: 150,
                ease: 'Power1'
            });
        });
        backButton.on('pointerout', () => {
            backButton.setStyle({ fill: '#000' });
            this.tweens.add({
                targets: backButton,
                scale: 1,
                duration: 150,
                ease: 'Power1'
            });
        });
        backButton.on('pointerdown', () => {
            this.tweens.add({
                targets: backButton,
                scale: 0.95,
                yoyo: true,
                duration: 100,
                ease: 'Power1'
            });
            this.sound.play('true');
            this.scene.start('SceneTutorial');
        });
    }
}