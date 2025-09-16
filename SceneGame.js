export class SceneGame extends Phaser.Scene {
    constructor() {
        super('SceneGame');
        this.score = 0;
        this.scoreText = null;
        this.currentAssets = [];
    }

    create() {
        this.score = 0;
        const background = this.add.image(680, 300, 'newBackground').setDisplaySize(1360, 600);
        const gameStartImage = this.add.image(680, 300, 'start').setOrigin(0.5).setScale(1);

        this.scoreText = this.add.text(30, 30, `Score: ${this.score}`, {
            fontSize: '32px',
            fill: '#000',
        }).setDepth(10).setVisible(true);

        this.time.delayedCall(2000, () => {
            gameStartImage.setVisible(false);
            this.tampilkanSoal(0);
        });
    }

    tampilkanSoal(soalKe) {
    this.bersihkanAset();

    const organs = ['organ1', 'organ2', 'organ3', 'organ4', 'organ5', 'organ6', 'organ7', 'organ8', 'organ9', 'organ10', 'organ11', 'organ12', 'organ13', 'organ14', 'organ15', 'organ16', 'organ17', 'organ18', 'organ19'];
    const answers = [
        ['jawaban1', 'jawaban2'],
        ['jawaban2', 'jawaban3'],
        ['jawaban3', 'jawaban4'],
        ['jawaban4', 'jawaban1'],
        ['jawaban5', 'jawaban3'],
        ['jawaban6', 'jawaban2'],
        ['jawaban7', 'jawaban3'],
        ['jawaban8', 'jawaban2'],
        ['jawaban9', 'jawaban5'],
        ['jawaban10', 'jawaban3'],
        ['jawaban11', 'jawaban4'],
        ['jawaban12', 'jawaban5'],
        ['jawaban13', 'jawaban6'],
        ['jawaban14', 'jawaban7'],
        ['jawaban15', 'jawaban8'],
        ['jawaban16', 'jawaban9'],
        ['jawaban17', 'jawaban10'],
        ['jawaban18', 'jawaban11'],
        ['jawaban19', 'jawaban12'],
    ];
    const correctAnswer = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    const organ = this.add.image(680, 250, organs[soalKe]).setScale(1);
    this.currentAssets.push(organ);

    const allAnswers = answers[soalKe];
    const correctIndex = correctAnswer[soalKe]; // 0 atau 1

    // Acak posisi jawaban
    const shuffled = Phaser.Utils.Array.Shuffle([0, 1]); // hasil bisa [0,1] atau [1,0]
    const kiriIndex = shuffled[0];
    const kananIndex = shuffled[1];

    const jawaban1 = this.add.image(500, 510, allAnswers[kiriIndex]).setScale(0.5).setInteractive();
    const jawaban2 = this.add.image(860, 510, allAnswers[kananIndex]).setScale(0.5).setInteractive();
    this.currentAssets.push(jawaban1, jawaban2);

    const gambarBenar = this.add.image(680, 450, 'benar').setScale(0.4).setVisible(false).setDepth(10);
    this.currentAssets.push(gambarBenar);

    const gambarSalah = this.add.image(0, 0, 'salah').setScale(0.4).setVisible(false).setDepth(10);
    this.currentAssets.push(gambarSalah);

    const organNames = [
        'Apa nama organ di bawah ini?', // 1
        'Apa nama organ di bawah ini?', // 2
        'Apa nama organ di bawah ini?', // 3
        'Apa nama organ di bawah ini?', // 4
        'Apa nama organ di bawah ini?', // 5
        'Apa nama organ di bawah ini?', // 6
        'Apa nama organ di bawah ini?', // 7
        'Apa nama organ di bawah ini?', // 8
        'Apa nama organ di bawah ini?', // 9
        'Apa nama organ di bawah ini?', // 10
        'Apa nama organ di bawah ini?', // 11
        'Apa nama organ di bawah ini?', // 12
        'Apa nama organ di bawah ini?', // 13
        'Apa nama organ di bawah ini?', // 14
        'Apa nama organ di bawah ini?', // 15
        'Apa nama organ di bawah ini?', // 16
        'Apa nama organ di bawah ini?', // 17
        'Apa nama organ di bawah ini?', // 18
        'Apa nama organ di bawah ini?'  // 19
    ];
    const organText = this.add.text(680, 70, organNames[soalKe], {
        fontSize: '32px',
        fill: '#000',
        fontStyle: 'bold'
    }).setDepth(10).setOrigin(0.5);
    this.currentAssets.push(organText);

    let sudahDijawab = false;

    // Event handler jawaban kiri
    jawaban1.on('pointerdown', () => {
        if (sudahDijawab) return;
        sudahDijawab = true;

        if (kiriIndex === correctIndex) {
            this.sound.play('true');
            this.perbaruiSkor(10);
            gambarBenar.setPosition(jawaban1.x, jawaban1.y - 80).setVisible(true);
            this.time.delayedCall(1000, () => {
                gambarBenar.setVisible(false);
                if (soalKe + 1 < organs.length) this.tampilkanSoal(soalKe + 1);
                else this.tampilkanFinish();
            });
        } else {
            this.sound.play('false');
            gambarSalah.setPosition(jawaban1.x, jawaban1.y - 80).setVisible(true);
            this.tweens.add({
                targets: jawaban1,
                tint: 0xff0000,
                yoyo: true,
                duration: 100,
                repeat: 2,
                onComplete: () => {
                    gambarSalah.setVisible(false);
                    this.tampilkanGameOver();
                }
            });
        }
    });

    // Event handler jawaban kanan
    jawaban2.on('pointerdown', () => {
        if (sudahDijawab) return;
        sudahDijawab = true;

        if (kananIndex === correctIndex) {
            this.sound.play('true');
            this.perbaruiSkor(10);
            gambarBenar.setPosition(jawaban2.x, jawaban2.y - 80).setVisible(true);
            this.time.delayedCall(1000, () => {
                gambarBenar.setVisible(false);
                if (soalKe + 1 < organs.length) this.tampilkanSoal(soalKe + 1);
                else this.tampilkanFinish();
            });
        } else {
            this.sound.play('false');
            gambarSalah.setPosition(jawaban2.x, jawaban2.y - 80).setVisible(true);
            this.tweens.add({
                targets: jawaban2,
                tint: 0xff0000,
                yoyo: true,
                duration: 100,
                repeat: 2,
                onComplete: () => {
                    gambarSalah.setVisible(false);
                    this.tampilkanGameOver();
                }
            });
        }
    });
}


    perbaruiSkor(nilai) {
        this.score += nilai;
        this.scoreText.setText(`Score: ${this.score}`);
    }

    tampilkanGameOver() {
        this.bersihkanAset();
        this.add.image(680, 300, 'newBackground').setDisplaySize(1360, 600);
        this.add.image(680, 200, 'textgame_over').setScale(0.8);

        const restartButton = this.add.image(680, 400, 'restart').setScale(0.4).setInteractive();
        restartButton.on('pointerdown', () => location.reload());
    }

    tampilkanFinish() {
        this.bersihkanAset();
        this.add.image(680, 300, 'newBackground').setDisplaySize(1360, 600);
        this.add.image(680, 200, 'textfinish').setScale(0.8);

        const restartButton = this.add.image(680, 400, 'restart').setScale(0.8).setInteractive();
        restartButton.on('pointerdown', () => location.reload());
    }

    bersihkanAset() {
        this.currentAssets.forEach(asset => asset.destroy());
        this.currentAssets = [];
    }
}
