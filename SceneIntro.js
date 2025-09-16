export class SceneIntro extends Phaser.Scene {
    constructor() {
        super('SceneIntro');
    }

    preload() {
    this.load.image('bg2', 'aset/bg2.jpg');

    const organs = [
        'lambung', 'usus', 'ginjal', 'jantung', 'otak', 'paru_paru', 'tulang',
        'jari', 'tangan', 'kumis', 'rambut', 'lidah', 'gigi', 'kaki',
        'telinga', 'mata', 'saluran_tenggorokan', 'mulut', 'hidung'
    ];

    organs.forEach(org => {
        this.load.image(org, `aset/${org}.png`);
        this.load.audio(org, `aset/${org}.mp3`); // Preload audio sesuai nama organ
    });
}

    create() {
        // ===== Background Tetap (tidak ikut scroll) =====
        const bg = this.add.image(0, 0, 'bg2')
            .setOrigin(0)
            .setDisplaySize(1360, 600)
            .setScrollFactor(0); // Background tetap

        // ===== Container untuk semua yang discroll =====
        const organContainer = this.add.container(0, 0);

        // Judul ikut discroll
        const titleText = this.add.text(680, 70, 'Kenalan dengan Organ Tubuh Manusia', {
            fontSize: '40px',
            fill: '#000000ff',
            fontStyle: 'bold',
        }).setOrigin(0.5); // Hapus .setScrollFactor(0)
        organContainer.add(titleText);

        // ===== Grid Organ =====
        const spacingY = 140;
        const startY = 200;
        const spacingX = 280;
        const startX = 200;
        const columns = 4;

        const organList = [
            { key: 'lambung', name: 'Lambung' },
            { key: 'usus', name: 'Usus' },
            { key: 'ginjal', name: 'Ginjal' },
            { key: 'jantung', name: 'Jantung' },
            { key: 'otak', name: 'Otak' },
            { key: 'paru_paru', name: 'Paru-paru' },
            { key: 'tulang', name: 'Tulang' },
            { key: 'jari', name: 'Jari' },
            { key: 'tangan', name: 'Tangan' },
            { key: 'kumis', name: 'Kumis' },
            { key: 'rambut', name: 'Rambut' },
            { key: 'lidah', name: 'Lidah' },
            { key: 'gigi', name: 'Gigi' },
            { key: 'kaki', name: 'Kaki' },
            { key: 'telinga', name: 'Telinga' },
            { key: 'mata', name: 'Mata' },
            { key: 'saluran_tenggorokan', name: 'Tenggorokan' },
            { key: 'mulut', name: 'Mulut' },
            { key: 'hidung', name: 'Hidung' }
        ];

        for (let i = 0; i < organList.length; i++) {
            const col = i % columns;
            const row = Math.floor(i / columns);
            const x = startX + col * spacingX;
            const y = startY + row * spacingY;

            const organImage = this.add.image(x, y, organList[i].key)
                .setScale(0.4)
                .setInteractive({ useHandCursor: true });

            organImage.on('pointerdown', () => {
                this.sound.play(organList[i].key, { volume: 6 }); // Atur volume di sini
            });

            const organText = this.add.text(x, y + 60, organList[i].name, {
                fontSize: '18px',
                fill: '#000000'
            }).setOrigin(0.5);

            organContainer.add([organImage, organText]);
        }


        // Tombol kembali ikut discroll
        const backButton = this.add.text(680, 950, '← Kembali ke Menu', {
            fontSize: '28px',
            backgroundColor: '#ffcc00',
            padding: { x: 30, y: 10 },
            fill: '#000000'
        }).setOrigin(0.5).setInteractive(); // Hapus .setScrollFactor(0)
        organContainer.add(backButton);

        backButton.on('pointerdown', () => {
            this.sound.play('true');
            this.scene.start('SceneTutorial');
        });

        backButton.on('pointerover', () => backButton.setStyle({ fill: '#fff' }));
        backButton.on('pointerout', () => backButton.setStyle({ fill: '#000' }));

        // ===== Scroll logika untuk container =====
        let scrollY = 0;
        const maxScroll = Math.max(0, (Math.ceil(organList.length / columns) * spacingY + startY) - 450);

        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {
            scrollY += deltaY * 0.5;
            scrollY = Phaser.Math.Clamp(scrollY, 0, maxScroll);
            organContainer.y = -scrollY;
        });
    }
}
